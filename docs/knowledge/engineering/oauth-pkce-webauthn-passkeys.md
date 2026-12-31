---
title: OAuth 2.0、PKCE 与现代身份认证机制
date: 2026-12-31
tags:
  - OAuth 2.0
  - OIDC
  - PKCE
  - MFA
  - TOTP
  - WebAuthn
  - Passkey
description: 详解授权码交换、PKCE 与客户端身份验证，比较 TOTP 和 Passkey，并追踪用户登录到 API 鉴权的完整流程。
---

# OAuth 2.0、PKCE 与现代身份认证机制

用户用指纹登录账号中心，允许桌面助手读取账本。助手能查询最近一条记录，尝试修改时却收到 `403 Forbidden`。这三个结果可以同时成立。账号中心验证了用户，用户授予了有限权限，账本服务在每次请求时检查操作是否获准。

本文以这个虚构的只读授权为例，沿两条线解释整个过程。应用如何取得并使用权限，见[授权码流程](#authorization-code)、[客户端认证](#client-auth)和 [PKCE](#pkce)。账号中心如何验证用户，见[多因素认证](#mfa)和 [WebAuthn](#webauthn)。最后的[完整时序图](#end-to-end)将两条线合并。

## 1. 认证与授权基础 {#foundations}

**认证（Authentication）** 验证主体的身份，**授权（Authorization）** 决定这个主体可以对哪些资源执行哪些操作。一次委托访问同时涉及用户和应用。即使用户本人可以修改账本，应用也可能只获准读取。

### OAuth 的四个角色

[OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749.html#section-1.1) 是授权框架。在用户委托场景中，应用可以在限定范围内访问受保护的资源，用户无需把账号密码交给应用。

| 协议角色 | 示例 | 职责 |
| --- | --- | --- |
| 资源所有者（Resource Owner） | 账本用户 | 决定是否允许应用读取账本 |
| 客户端（Client） | 桌面助手 | 发起授权请求，取得令牌，调用 API |
| 授权服务器（Authorization Server） | 账号中心 | 验证用户、处理授权决定、签发令牌 |
| 资源服务器（Resource Server） | 账本 API | 验证访问令牌，检查操作和目标资源的权限 |

浏览器负责展示账号中心的页面、传递授权请求和回调。它与桌面助手是两个独立的程序。下文的“客户端”始终指承担 OAuth 客户端职责的组件。

### OAuth、OIDC 与 SSO

同一个账号中心可以参与三种不同的流程。

- **委托访问（OAuth 2.0）**。助手申请 `ledger.read`，账本 API 根据访问令牌判断能否返回记录。这里的权限名称由示例服务定义。
- **身份登录（OpenID Connect，OIDC）**。账本网站需要识别登录用户时，网站自身成为客户端。它在授权请求的 `scope` 中加入 `openid`，成功换码后得到身份令牌（ID Token）。[OIDC](https://openid.net/specs/openid-connect-core-1_0.html#IDToken) 规定了客户端如何验证和使用这些身份信息。
- **单点登录（Single Sign-On，SSO）**。用户再访问云盘时，账号中心可以复用浏览器中已有的登录会话。云盘仍需处理自己的登录结果、建立自己的会话。助手也不会因此得到云盘的访问权。

## 2. OAuth 授权码流程 {#authorization-code}

授权码模式（Authorization Code Grant）将浏览器中的授权过程和客户端直接获取令牌的过程分开。先假设客户端已登记回调地址。图中 `C1` 表示一次性授权码，`A1` 表示访问令牌，均为教学代号。

```mermaid
sequenceDiagram
    participant App as 桌面助手
    participant Browser as 系统浏览器
    participant Auth as 账号中心
    participant API as 账本 API
    App->>Browser: 打开授权页，申请只读
    Browser->>Auth: 提交授权请求
    Note over Browser,Auth: 用户登录并同意只读访问
    Auth-->>Browser: 重定向到已登记的回调地址，附上 C1
    Browser->>App: 访问回调地址，交付授权码 C1
    Note over App,Auth: 客户端直接向令牌端点换码
    App->>Auth: 提交 C1 和本次换码所需的证明
    Auth-->>App: 返回访问令牌 A1
    App->>API: 携带 A1 查询最新记录
    API-->>App: 权限检查通过，返回一条记录
```

浏览器回调交付的是授权码 `C1`，不是访问令牌 `A1`。助手将 `C1` 提交给账号中心的令牌端点，拿到 `A1` 后才调用账本 API。把授权码直接发给账本 API 无法查询数据。

### 授权请求与回调

助手先准备一笔待完成的授权请求，再打开系统浏览器。下面按消息列出示例字段，省略地址编码和 HTTP 头。`S1` 是客户端生成的随机关联值，`H1` 是这次请求的 PKCE 摘要。

| 消息 | 主要字段 | 接收方的处理 |
| --- | --- | --- |
| 授权请求 | `response_type=code`、`client_id`、`redirect_uri`、`scope=ledger.read` | 账号中心查找客户端登记信息，核对回调地址与申请范围 |
| 同一请求的保护参数 | `state=S1`、`code_challenge=H1`、`code_challenge_method=S256` | 授权服务器保留本轮关联信息，供回调和换码使用 |
| 成功回调 | `code=C1`、`state=S1` | 助手核对本地待处理的请求，取出对应的换码材料 |
| 用户拒绝时的回调 | `error=access_denied`、`state=S1` | 助手核对请求，结束这一轮授权 |

示例中，助手为每一轮独立保存 `state`、回调地址和 PKCE 随机原值。授权服务器在回调时原样返回 `state`。如果它无法匹配当前会话中的待处理记录，助手就停止处理。这样即使两个授权窗口以相反顺序返回，也能找到各自的记录。

回调地址本身无效时，授权服务器应直接报错，避免把错误信息或授权码重定向到未经验证的目标。具体流程见 [RFC 6749 §4.1](https://www.rfc-editor.org/rfc/rfc6749.html#section-4.1)。

### 授权码交换

助手通过 HTTPS 向令牌端点发送 `POST` 请求。这个公共客户端提交 `grant_type=authorization_code`、`code=C1`、`client_id`、与授权请求一致的 `redirect_uri`，以及本轮保留的 `code_verifier`。需要认证的客户端还要按登记的方式证明自身身份。

授权服务器检查授权码是否有效、是否已使用、是否属于该客户端和回调地址，再核对 PKCE 和所要求的客户端认证。将令牌签发放在这一步，客户端就能沿直接连接提交证明，访问令牌也无需出现在浏览器回调地址中。

### 令牌与会话

| 凭据 | 使用方 | 生命周期与用途 |
| --- | --- | --- |
| 授权码 `code` | 令牌端点 | 短期、单次使用，成功兑换后不能重用 |
| 访问令牌 `access_token` | 资源服务器 | 在允许的时间、目标资源和权限范围内调用 API |
| 刷新令牌 `refresh_token` | 令牌端点 | 可选。委托仍有效时可申请新访问令牌，权限不得超出原授权 |
| 身份令牌 `id_token` | OIDC 客户端 | 供客户端验证登录结果。客户端可在验证成功后建立会话 |
| 网站会话 Cookie | 对应网站 | 浏览器后续访问时携带，网站按自己的会话策略处理 |

在 [OIDC 授权码流程](https://openid.net/specs/openid-connect-core-1_0.html#IDTokenValidation)中，客户端应按规范核验 ID Token 的签发者 `iss`、受众 `aud`、有效期 `exp` 和签名等。若请求携带了随机值 `nonce`，还要检查返回值是否匹配。通常用 `iss` 与用户标识 `sub` 组合定位用户，以免混淆不同签发者下的同名账号。

访问令牌过期时，有效的刷新令牌可以省去重新打开浏览器的步骤。对公共客户端，[RFC 9700 §2.2.2](https://www.rfc-editor.org/rfc/rfc9700.html#section-2.2.2) 要求轮换刷新令牌，或将其绑定到特定发送方。令牌刷新和应用密钥轮换有各自的周期。

## 3. 客户端身份认证 {#client-auth}

### 公共与机密客户端

分类依据是部署环境能否保护客户端凭据，或通过其他方式向授权服务器可靠地证明身份。[RFC 6749 §2.1](https://www.rfc-editor.org/rfc/rfc6749.html#section-2.1) 区分了两类客户端。

| 类型 | 常见部署 | 令牌端点能核验的证据 |
| --- | --- | --- |
| 公共客户端（Public Client） | 分发给用户的桌面程序、浏览器内运行的前端 | 通常没有可保密的应用级凭据。授权码流程使用 PKCE 绑定单次请求 |
| 机密客户端（Confidential Client） | 能保护密钥的服务端应用 | 可通过共享密钥或私钥签名等方式认证客户端，同时使用 PKCE |

`client_id` 是公开的应用标识。任何程序都可以填写一个已知值，授权服务器用它查找登记记录。**知道这个标识只能选中一条记录，无法证明请求者就是登记的应用。** `client_secret` 则是机密客户端可以使用的一种长期共享凭据，必须由能够保密的组件持有。

### 客户端注册方式

注册解决应用信息从哪里来，认证解决当前请求方能拿出什么证据，用户授权决定应用最终能访问什么。连接器的配置页有时把这些工作放在一起。

| 方式 | 客户端信息的来源 | 配置体验 |
| --- | --- | --- |
| 预注册 | 开发者或管理员事先登记应用、认证方法和回调地址 | 客户端可预置公开 ID，也可能要求管理员配置后端凭据 |
| 客户端 ID 元数据文档（CIMD） | 客户端以 HTTPS URL 作为 ID，授权服务器从该地址获取并验证应用元数据 | 双方支持时可免去手工登记 |
| 动态客户端注册（DCR） | 客户端调用注册端点，服务器按策略返回 ID 等信息 | 软件可以在首次连接时完成登记 |

以[模型上下文协议（MCP）的 HTTP 授权](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)为例，只填写服务地址也可能使用预注册的 ID。判断实际方式需要查看客户端配置或注册交互。即使通过 [DCR](https://www.rfc-editor.org/rfc/rfc7591.html) 取得 ID，也仍需处理用户授权。

## 4. PKCE 工作原理 {#pkce}

### 授权码拦截

假设公共客户端只需提交授权码和公开 ID 就能换取访问令牌。如果另一个程序先拿到尚未使用的授权码，它也可能先完成兑换。授权码的单次使用规则只能挡住第二次兑换。关键在于**第一次兑换时，服务器如何验证请求方持有发起授权时生成的材料**。

[PKCE（Proof Key for Code Exchange）](https://www.rfc-editor.org/rfc/rfc7636.html#section-4) 为每笔授权建立独立的校验条件。[RFC 9700 §2.1.1](https://www.rfc-editor.org/rfc/rfc9700.html#section-2.1.1) 要求公共客户端在授权码流程中使用 PKCE，也建议机密客户端使用。下面采用 `S256` 方法。

### 随机原值与摘要

1. **发起前**，客户端生成高强度随机字符串 `code_verifier`，记作 `V1`。规范要求 43 至 128 个允许的 ASCII 字符。一种做法是将 32 个安全随机字节编码为无填充的 Base64URL 字符串，正好得到 43 个字符。
2. **发起授权**，客户端计算 `H1 = BASE64URL(SHA256(ASCII(V1)))`。它在浏览器请求中发送 `code_challenge=H1` 和 `code_challenge_method=S256`，将 `V1` 留在本地。
3. **签发授权码**，服务器将 `C1` 与 `H1`、计算方法及这次授权关联。关联可以保存在服务端，也可以由受保护的授权码携带。
4. **兑换令牌**，客户端直接向令牌端点提交 `C1` 和 `V1`。服务器按 `C1` 找到预期摘要，对收到的原值做相同计算，再比较两者。

`SHA256` 的输入是原值字符串的 ASCII 字节，输出的 **32 个摘要字节**直接参与 Base64URL 编码，末尾不带 `=`。若先转成十六进制文本再编码，就会得到不同的结果。浏览器路径中只有摘要，观察到它的一方无法据此实际还原高强度随机原值。

### 换码校验

```mermaid
flowchart TD
    Code["提交的授权码 C1"] --> Lookup["查出发码时绑定的摘要 H1"]
    Verifier["提交的随机原值"] --> Compute["按 S256 计算摘要"]
    Lookup --> Match{"摘要相同吗？"}
    Compute --> Match
    Match -->|相同| Next["PKCE 通过，继续其他检查"]
    Match -->|不同| Reject["拒绝换码"]
```

图中左侧提供预期值，右侧提供本次实算值。不匹配时令牌端点返回 `invalid_grant`。匹配后仍需通过授权码有效期、使用状态和客户端等检查。`state` 由客户端在回调时核对，PKCE 则由授权服务器在换码时核对。

::: tip 公共客户端如何保管临时凭证？
两台电脑安装相同的软件，安装包中内置的共享密钥也会相同。任何拿到安装包的人都有机会读到它。`V1` 却在其中一台电脑发起授权时才生成，另一份安装包里没有这个值。客户端完成换码或放弃请求后就可删除本轮记录。若同一轮的授权码和随机原值都已泄露，PKCE 的这层保护也会失效。
:::

### 两轮授权对照实验

固定用户、`client_id`、回调地址和申请范围，发起两轮独立授权。第一轮从原值 `V1` 计算摘要 `H1`，与授权码 `C1` 绑定。第二轮重新生成原值 `V2`，计算摘要 `H2`，与授权码 `C2` 绑定。

下面的 Node.js 示例用 `first` 和 `second` 分别表示 `V1` 和 `V2`。它只模拟摘要的绑定和比较，全程在本地运行，省略网络、过期时间和授权码消费记录。

```js
import { createHash, randomBytes } from 'node:crypto'

function challenge(verifier) {
  return createHash('sha256').update(verifier, 'ascii').digest('base64url')
}

const first = randomBytes(32).toString('base64url')
const second = randomBytes(32).toString('base64url')
const expected = new Map([['C1', challenge(first)], ['C2', challenge(second)]])

function matches(code, verifier) {
  return expected.get(code) === challenge(verifier)
}

console.log(matches('C1', first), matches('C1', second), matches('C2', second))
```

将示例保存为 `pkce.mjs`，运行 `node pkce.mjs`。预期输出 `true false true`。前两次比较只改变原值，后两次只改变授权码。将这个局部实验放回完整协议，还需要考虑以下独立情形。

| 换码材料 | 服务器按码查到 | 重新计算得到 | 结果 |
| --- | --- | --- | --- |
| 只有 `C1` | `H1` | 缺少原值 | 拒绝 |
| `C1` 和 `V2` | `H1` | `H2` | 两轮混用，拒绝 |
| `C1` 和 `V1` | `H1` | `H1` | 通过 PKCE 校验 |
| 已兑换的 `C1` 和 `V1` | 码已使用 | 即使摘要一致 | 授权码检查拒绝 |
| `C2` 和 `V2` | `H2` | `H2` | 也能通过 PKCE 校验 |

### PKCE 的安全边界

如果另一个程序填写相同的 `client_id`，独立发起第二轮授权，它确实知道自己的 `V2`。能否取得令牌，取决于它持有哪一轮的授权码，以及授权和回调能否完成。

```mermaid
flowchart TD
    Start{"程序手里的码来自哪一轮？"}
    Start -->|别人发起的第一轮| Old["拿到 C1，自己只有 V2"]
    Old --> Fail["摘要不匹配，不能兑换 C1"]
    Start -->|自己发起的第二轮| New["知道 V2，等待授权结果"]
    New --> Gate{"授权获准，且能收到 C2 吗？"}
    Gate -->|不能| Missing["缺少授权码，不能兑换"]
    Gate -->|能| Pass["C2 和 V2 匹配"]
    Pass --> More["若其他检查也通过，可能获得令牌"]
```

左侧是**拦截已有授权码**，右侧是**冒用公开标识发起新授权**。第二种情况即使校验成功，也只说明提交方持有与该码匹配的原值。PKCE 无法证明软件由谁发布，也不保护换码后已经签发的访问令牌。

## 5. 原生应用的身份验证 {#native-apps}

### 回调地址与接收方

授权服务器能检查回调地址是否登记过。究竟由哪个程序接收结果，还取决于网络和操作系统如何处理这个地址。

| 回调方式 | 授权码交给谁 | 必要条件或限制 |
| --- | --- | --- |
| 网站的 HTTPS 地址 | 控制该域名和端点的网站 | 其他程序即使发起请求，通常也收不到送往原站的码。网站仍应验证授权会话 |
| 本机回环地址 | 本机相应端口的监听进程 | 原生应用可动态选择回环端口，其他登记部分仍需严格匹配。端口不能识别软件发行方 |
| 应用关联的 HTTPS 地址 | 经操作系统验证与域名关联的应用 | 平台和应用都要支持域名关联，授权服务器仍需检查回调地址 |

回调地址校验能限制授权码的去向。对于无法确认身份的原生客户端，[RFC 8252 §8.6](https://www.rfc-editor.org/rfc/rfc8252.html#section-8.6) 建议，即使同一个 ID 以前获批过，也不要仅凭这条记录静默批准新请求。复用用户的登录状态和同意应用访问数据是两个不同的决定。

### 应用实例与来源证明

要判断桌面程序是否为官方发行版本，先区分三种证据。

1. **安装包共用密钥**。所有副本都能使用它。按 [RFC 8252 §8.5](https://www.rfc-editor.org/rfc/rfc8252.html#section-8.5)，不能把静态内置的共享密钥当作原生客户端身份的可靠证据。
2. **实例独立密钥**。每次安装生成密钥对，服务器登记公钥，后续验证签名。这可以证明请求者能使用已登记实例的私钥。如果首次登记时仅凭自报的名称就接受公钥，服务器仍不清楚软件的来源。
3. **可信来源的实例证明**。受信任的平台或发行方核实应用信息后，为实例密钥签发可验证的证明。服务器核对签发者、应用标识、有效期等，再要求实例证明它能使用相应私钥。仅复制一份证明文件不够。此方案需要平台、客户端和服务端共同支持，可参考 [IETF 客户端证明方案](https://datatracker.ietf.org/doc/draft-ietf-oauth-attestation-based-client-auth/)。

### 本地适配器的信任边界

有些桌面程序通过标准输入输出（stdio）调用本地适配器，由适配器连接远程 MCP 服务。识别 OAuth 客户端时，应沿着令牌请求追踪实际换码者。

```mermaid
flowchart LR
    Desktop["桌面助手"] -->|stdio| Adapter["本地适配器"]
    Adapter -->|换码或刷新| Auth["账号中心"]
    Adapter -->|访问令牌| API["远程账本服务"]
```

图中向账号中心换码的是**适配器**。账号中心即使认证了适配器，也不能据此判断发起 stdio 调用的上游程序。若服务只允许指定桌面程序访问，还需要本机的调用方控制或可验证的上游证明。给适配器登记一个官方应用名称不会增加这层验证。

## 6. 多因素认证与 TOTP {#mfa}

### 认证因素分类

账号中心验证登录用户时，多因素认证（Multi-Factor Authentication，MFA）要求组合不同类别的证据。双因素认证（2FA）是使用两类因素的情况。[NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) 区分了以下类别。

| 类别 | 例子 | 说明 |
| --- | --- | --- |
| 知识因素 | 账号密码、用于激活认证器的 PIN | 用户知道的秘密 |
| 持有因素 | 已绑定的验证器、安全密钥 | 用户能控制相应认证凭据 |
| 生物因素 | 指纹、人脸 | 通常在设备上与持有因素结合使用 |

密码加手机验证器生成的动态码，通常分别验证知识与持有两个因素。连续输入两个密码仍然只有知识因素。反过来，一次指纹操作也可能同时涉及本地用户验证和私钥持有证明，不能按弹窗数量计算因素。

### HOTP 与 TOTP

一次性密码（One-Time Password，OTP）描述的是密码的使用方式。常见的两种生成算法都让验证器和服务器持有同一个随机秘密，区别在于每轮计算的输入。

- [HOTP](https://www.rfc-editor.org/rfc/rfc4226.html#section-5.3) 以事件计数器为输入。生成新码时计数器前进，服务器需跟踪已接受的计数位置。
- [TOTP](https://www.rfc-editor.org/rfc/rfc6238.html#section-4.2) 用时间步替代事件计数器。默认从 Unix 时间起点开始，每 30 秒进入下一个时间步。

### 动态码生成与验证

以六位 TOTP 为例，验证器先计算 `时间步 = floor(Unix 秒数 / 30)`，再用共享秘密对时间步计算带密钥的消息认证码（HMAC），按算法截取整数并对 `1,000,000` 取余，不足六位时在左侧补零。网络不参与这次计算，因此验证器离线也能显示动态码。

```mermaid
flowchart TD
    Setup["首次绑定，共享随机秘密"] --> Phone["手机验证器"]
    Setup --> Server["账号中心"]
    Phone --> Local["按当前时间步生成验证码"]
    Server --> Remote["按允许的时间步计算候选值"]
    Local -->|用户输入| Check{"匹配且未被使用？"}
    Remote --> Check
    Check -->|是| Accept["本次验证码校验通过"]
    Check -->|否| Deny["拒绝"]
```

图中的两条计算路径只在核对时汇合。例如手机在某个时间步的最后一秒显示验证码，用户提交时服务器已经进入下一步。服务器可按策略额外核对前一个时间步，同时限制失败次数，并拒绝再次接受已经成功使用的同一轮验证码。详见 [RFC 6238 §5.2](https://www.rfc-editor.org/rfc/rfc6238.html#section-5.2)。

**初次绑定的二维码通常包含长期共享秘密。** 一个短时验证码只能在有限的时间窗口内使用，绑定秘密却可能让其他设备持续生成验证码。两者都需要保护。关于双方如何独立计算相同的值，参见 [HMAC 请求签名](./hmac-request-authentication.md)。

## 7. WebAuthn 与 Passkey {#webauthn}

### 标准与凭据

**WebAuthn 是网站创建和使用公钥凭据的标准接口，Passkey（通行密钥）是一类可发现的公钥凭据。** 两者关系类似“接口”和“通过接口使用的对象”。网站把入口标成“WebAuthn 凭据”，仅凭这个名称无法确定每一项都是 Passkey。

[FIDO2](https://fidoalliance.org/fido2/) 包含两个互补的规范。[WebAuthn](https://www.w3.org/TR/webauthn-3/) 规定网站如何通过浏览器请求创建或使用凭据；CTAP（Client to Authenticator Protocol）规定客户端如何与外部认证器通信，例如通过 USB 连接的安全密钥。笔记本也可以使用系统内置的认证器。

### 可发现凭据

网站在 WebAuthn 中称为依赖方（Relying Party，RP）。RP ID 通常是域名，用来限定凭据的作用范围。“可发现”指网站尚不知道账号、没有预先提供凭据 ID 列表时，认证器也能根据 RP ID 找出可用凭据。

| 凭据 | 网站发起认证时 | 常见体验 |
| --- | --- | --- |
| 可发现凭据（Passkey） | 可省略 `allowCredentials` 列表 | 系统列出账号，用户选择并验证 |
| 不可发现的 WebAuthn 凭据 | 需要在 `allowCredentials` 中给出相应凭据 ID | 网站先识别账号，再请求使用相应凭据 |

网站仍可以先要求填写用户名，再使用 Passkey。可发现性和跨设备同步也是两个不同属性。Passkey 可以由凭据提供方安全同步，也可以只保存在单个设备上。

### 注册与登录时序

注册时，认证器为账号和网站建立公私钥对。服务器保存凭据 ID、公钥与用户账号的关联。之后每次登录，服务器都要求对新的随机挑战作出响应。两个阶段的分界点是**服务器第一次取得并保存公钥**。

```mermaid
sequenceDiagram
    participant Site as 账号中心
    participant Browser as 浏览器
    participant Device as 认证器
    Note over Site,Device: 首次注册
    Site->>Browser: 下发注册选项和一次性挑战
    Browser->>Device: 请求为本站建立凭据
    Device-->>Browser: 返回新凭据的注册结果
    Browser->>Site: 提交注册结果
    Site->>Site: 验证后关联账号、凭据 ID 和公钥
    Note over Site,Device: 下次登录
    Site->>Browser: 下发全新的登录挑战
    Browser->>Device: 请求使用本站凭据
    Device->>Device: 按策略核验指纹或 PIN，使用私钥签名
    Device-->>Browser: 返回认证结果
    Browser->>Site: 提交签名和本次认证数据
    Site->>Site: 核对挑战、网站来源、RP ID、标志和签名
```

**注册阶段**，网站通过 `navigator.credentials.create()` 请求创建凭据。认证器按策略确认用户在场或执行本地验证。服务器核对注册结果中的操作类型、挑战、网页来源和 RP ID 等，按策略检查认证器证明，再把公钥登记到当前账号。网站无需接收私钥或指纹数据。

**登录阶段**，网站通过 `navigator.credentials.get()` 请求认证。认证器使用私钥签名，浏览器提交凭据 ID、认证器数据、客户端数据和签名。服务器根据凭据 ID 找到已登记的公钥，核实凭据与账号的关联并验签。指纹或 PIN 的作用是让认证器在本地核验用户，网站验证的是签名和相关数据。

### 签名与网站绑定

登录时，认证器签名的数据由两部分拼接而成：`authenticatorData` 和 `SHA256(clientDataJSON)`。前者记录认证器为哪个网站、在什么条件下使用了凭据，后者关联浏览器看到的请求上下文。[WebAuthn 认证校验](https://www.w3.org/TR/webauthn-3/#sctn-verifying-assertion)要求服务器同时检查这些信息。

| 返回数据 | 关键内容 | 服务器的检查 |
| --- | --- | --- |
| `clientDataJSON` | 操作类型、挑战、网页来源 `origin` | 是否对应本次待处理的登录请求，来源是否在允许范围内 |
| `authenticatorData` | RP ID 的哈希、UP 和 UV 等标志 | 是否对应预期网站，是否满足用户在场和用户验证策略 |
| `signature` | 对上述数据组合的签名 | 能否用登记的公钥验证，数据是否被篡改 |

例如，账号中心发出新的随机挑战后，上一次登录的签名即使仍能通过公钥验证，里面的旧挑战也与这次请求不符。服务器应拒绝这份响应。若把旧挑战换成新值，客户端数据的摘要也会改变，原签名就无法通过验证。

浏览器还限制当前网站可以请求的 RP ID，服务器则核对实际来源与 RP ID 哈希。即使另一个无关域名复制了原站界面，也不能直接调用原站凭据。手工输入的 TOTP 缺少这种网站绑定。

**用户在场（UP）** 可能只需触碰安全密钥。**用户验证（UV）** 表示认证器已执行 PIN、指纹等本地验证。一个要求并核验 UV 的服务可以按策略将私钥持有证明和本地用户验证组合为多因素认证。仅有触碰动作，不能推断满足 MFA。

### 凭据证明与备份状态

注册时的认证器证明（Attestation）用于说明凭据及认证器的来源等属性。登录时的认证断言（Assertion）用于验证本次登录。两者使用场景不同，界面上的证明格式容易引起误解。

以 Authelia 为例，[凭据列表](https://github.com/authelia/authelia/blob/51c79502c06ac8f2cba9ef0bd503d7ecc458d437/web/src/views/Settings/TwoFactorAuthentication/WebAuthnCredentialItem.tsx#L39)在名称之后显示大写的 `attestation_format`。[凭据详情](https://github.com/authelia/authelia/blob/51c79502c06ac8f2cba9ef0bd503d7ecc458d437/web/src/views/Settings/TwoFactorAuthentication/WebAuthnCredentialInformationDialog.tsx)把下面三个属性分开列出。

| 字段 | 含义 | 解读示例 |
| --- | --- | --- |
| `Attestation Format` | 注册时收到的认证器证明格式 | `NONE` 表示注册结果[不包含证明声明](https://www.w3.org/TR/webauthn-3/#sctn-none-attestation)，网站可能没有要求 |
| `Discoverable` | 认证器能否在网站未提供凭据 ID 时发现凭据 | `Yes` 表示可以，网站仍可要求先填用户名 |
| `Backup State` | 凭据的备份资格与当前备份状态 | 区分不支持备份、可备份但尚未备份和已备份 |

因此 `NONE` 和 `Discoverable = Yes` 可以同时成立。**仅凭名称旁的 `NONE` 无法判断凭据是否为 Passkey，也不能推断凭据未启用。** 登录时服务器仍需使用登记的公钥验签。

## 8. 端到端授权与鉴权 {#end-to-end}

桌面助手申请只读权限，账号中心使用 Passkey 验证用户。图中把浏览器和认证器合并为一列。客户端留存随机原值 `V1`，计算 PKCE 摘要 `H1`；账号中心另行生成 WebAuthn 挑战。二者虽都叫 `challenge`，却分别对应换码和登录。

```mermaid
sequenceDiagram
    participant Client as 助手
    participant Web as 浏览器和认证器
    participant Auth as 账号中心
    participant API as 账本
    Client->>Client: 留存 V1，计算 H1
    Client->>Web: 打开授权页
    Web->>Auth: 携带 PKCE 摘要 H1，申请只读
    Auth->>Web: 下发 WebAuthn 随机挑战
    Web-->>Auth: 用户确认，返回含挑战上下文的签名
    Auth->>Auth: 验证登录结果
    Note over Web,Auth: 用户同意只读
    Auth-->>Web: 重定向，授权码 C1 关联 H1
    Web->>Client: 回调交付 C1
    Client->>Auth: 提交 C1 和 V1
    Auth-->>Client: 核对 H1 等条件后签发只读令牌
    Client->>API: 使用只读令牌查询记录
    API-->>Client: 200，返回记录
    Client->>API: 使用同一枚令牌修改记录
    API-->>Client: 403，缺少写权限
```

### 验证机制对照

| 机制 | 核验方与时机 | 通过后可以确认 | 仍需单独检查 |
| --- | --- | --- | --- |
| `state` | 客户端收到回调时 | 回调关联到本地待处理的会话 | 授权码能否兑换 |
| PKCE | 授权服务器处理换码时 | 提交方持有与授权码匹配的随机原值 | 应用来源、用户身份 |
| WebAuthn | 账号中心处理登录时 | 本次登录使用了已登记的用户凭据 | 哪个应用可以获得哪些权限 |
| 客户端认证 | 授权服务器核验客户端凭据时 | 请求方能使用已登记的客户端凭据 | 用户授权与具体操作权限 |
| 访问令牌 | 资源服务器收到 API 请求时 | 令牌有效且适用于目标服务，具有相应的授权范围 | 目标数据、操作要求和业务策略 |

WebAuthn 的挑战由账号中心生成，用于验证本次登录；PKCE 的挑战由客户端计算，用于绑定授权码和随机原值。即使两者都验证成功，也不能证明桌面应用来自哪家发行商，更不能直接授予写权限。

### API 权限判断

示例中的助手通过 HTTPS 在请求头中提交 Bearer 访问令牌。两次请求使用同一枚令牌、访问同一条记录，只改变操作。账本 API 先验证令牌是否有效、是否面向本服务，再把请求方法和目标资源映射到需要的权限。

| 请求 | 所需权限 | 令牌范围 | 示例响应 |
| --- | --- | --- | --- |
| `GET /entries/42` | `ledger.read` | `ledger.read` | `200 OK`，返回记录 |
| `PATCH /entries/42` | `ledger.write` | `ledger.read` | `403 Forbidden`，`insufficient_scope` |

**权限不足和令牌过期的处理不同。** 对于过期令牌，资源服务器通常返回 `401 Unauthorized` 和 `invalid_token`。如果刷新令牌仍然有效，客户端可以换一枚新的访问令牌恢复读取。对于表中的 `403`，刷新原有只读授权仍然不能写入；确实需要修改时，应按应用策略申请写权限并重新取得相应授权。错误响应的定义见 [RFC 6750 §3.1](https://www.rfc-editor.org/rfc/rfc6750.html#section-3.1)。

即使取得写权限，账本 API 仍需检查用户对目标记录的权限、客户端限制以及业务是否要求预览和逐笔确认。提高应用可申请的权限上限，也不会自动改写已经签发的只读令牌。

### 会话与授权撤销

| 用户操作 | 直接影响 | 不应默认发生的效果 |
| --- | --- | --- |
| 退出账本网站 | 结束账本网站的当前登录会话 | 桌面助手的访问令牌随之失效 |
| 撤销助手的授权 | 撤回授予该应用的访问权限 | 删除用户的登录凭据 |
| 从账号中心删除 Passkey | 该凭据不能再用于后续登录 | 所有既有会话和令牌立即失效 |

如果目标是停止桌面助手读取数据，应检查应用的授权记录和令牌撤销策略，包括刷新令牌能否继续使用、关联访问令牌何时失效，以及资源服务器何时感知撤销。相关令牌如何联动、撤销状态是否存在传播延迟，见 [RFC 7009 §2.1](https://www.rfc-editor.org/rfc/rfc7009.html#section-2.1)。

## 9. 规范与参考资料 {#references}

- **授权与登录**：[OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749.html)、[OAuth 安全最佳实践](https://www.rfc-editor.org/rfc/rfc9700.html)、[OpenID Connect Core](https://openid.net/specs/openid-connect-core-1_0.html)。
- **原生客户端**：[PKCE 计算示例](https://www.rfc-editor.org/rfc/rfc7636.html#appendix-B)、[原生应用回调方式](https://www.rfc-editor.org/rfc/rfc8252.html#section-7)。
- **用户认证**：[TOTP 测试向量](https://www.rfc-editor.org/rfc/rfc6238.html#appendix-B)、[WebAuthn 注册和认证校验](https://www.w3.org/TR/webauthn-3/#sctn-rp-operations)、[NIST 认证器与认证管理](https://pages.nist.gov/800-63-4/sp800-63b.html)。
