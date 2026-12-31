---
title: 内容日志
description: 按月份倒序整理知识库和指南中已经收录的内容
---

# 内容日志

这里是面向人和 AI 的内容总索引。每篇知识文章或指南只保留一条记录，按首次收录月份倒序排列；普通内容修改不会重复增加记录。

## 2026-12

- `2026-12-31` · 工程实践 · [OAuth 2.0、PKCE 与现代身份认证机制](/knowledge/engineering/oauth-pkce-webauthn-passkeys) — 详解授权码交换、PKCE 与客户端身份验证，比较 TOTP 和 Passkey，并追踪用户登录到 API 鉴权的完整流程。

- `2026-12-30` · 工程实践 · [Mermaid 图表示例集](/knowledge/engineering/mermaid-examples) — 按问题选择 26 种图表，从 36 个示例复制 Markdown，用账本分享场景比较 C4、需求图、泳道图和用例图。

- `2026-12-04` · AI 工程 · [AI 时代的代码 Diff 与审查工具调研](/knowledge/ai-engineering/ai-era-code-diff-review-research) — 比较社区方案的审查体验、能力边界与接入限制，保留下一轮实测计划。

- `2026-12-04` · 工程实践 · [只在 Mac 微信里屏蔽 Option，避免误触「按住说话」](/knowledge/engineering/wechat-macos-disable-option) — 用 Karabiner-Elements 拦截微信前台的左右 Option，附可直接粘贴的规则、验证方法和恢复入口。

## 2026-11

- `2026-11-16` · 工程实践 · [HMAC 请求签名：同一把密钥如何证明消息可信](/knowledge/engineering/hmac-request-authentication) — 从共享密钥的疑问出发，逐步理解请求认证、双方角色、防重放，以及公私钥签名和 HTTPS 的边界。

- `2026-11-03` · 工程实践 · [反向隧道里的两层 SSH：连接方向、转发通道与命令执行](/knowledge/engineering/ssh-over-reverse-tunnel) — 从开发机经反向隧道登录 Mac 的例子，理解两层 SSH 的角色、三段 TCP 与 channel 字节转发。

- `2026-11-01` · 工程实践 · [iCloud 照片瘦身：原片归档 NAS，小版本保留图库](/knowledge/engineering/icloud-photos-nas-slimming) — 按需取回完整原片、归档 NAS 并制作保留元信息的观看版本，分别核对文件、图库和云端状态。

- `2026-11-01` · 工程实践 · [MacBook 远程开发机：Codex 唤屏后直接操作桌面](/knowledge/engineering/macbook-remote-development-codex-desktop-access) — 复核屏保与密码策略，记录自然关屏后的 Computer Use 恢复实测，并提供唤醒 skill、输入验收和排障步骤。

## 2026-10

- `2026-10-26` · AI 工程 · [ego(lite)：Agent 浏览器定位与 Codex、Chrome 的选型边界](/knowledge/ai-engineering/ego-lite-agent-browser) — 区分 ego(lite) 的产品定位、登录态复用、Space 与性能宣称，判断相对 Codex 和 Chrome 的实际增量价值。

- `2026-10-26` · AI 工程 · [macOS 控制 Android 测试机：ADB、scrcpy 与 Mobile MCP 实践](/knowledge/ai-engineering/macos-android-testing-adb-scrcpy-mobile-mcp) — 记录 ADB、scrcpy 与 Mobile MCP 的实机和电商操作经验、双 Mac 复用，以及远程托管时黑屏保持唤醒、PIN 按需解锁的方案与验证边界。
- `2026-10-26` · AI 工程 · [Orca Agent 管理平台：社区场景与 Codex 用户的选型边界](/knowledge/ai-engineering/orca-agent-platform-use-cases) — 从五个功能追问和社区实际工作流出发，判断 Orca 相对 Codex、插件与并行子 Agent 的增量价值。
- `2026-10-23` · 工程实践 · [从 Node.js 到 NestJS：彻底理解控制反转、装饰器与依赖注入](/knowledge/engineering/nodejs-nestjs-ioc-decorators-di) — 从“Express 不也在调用回调吗”开始，沿着实参构造、装饰器编译和对象组装，逐步理解 NestJS 的运行机制。

- `2026-10-22` · 工程实践 · [HTTP 代理：请求解压与响应压缩](/knowledge/engineering/http-proxy-compression) — 区分请求内容解码与响应压缩，解释编码头、代理和应用的职责，以及如何验证实际链路。
- `2026-10-22` · 工程实践 · [Nest／Express 入站解压与 br 控制](/knowledge/engineering/nest-express-request-decompression) — 解释默认 body parser、Content-Encoding、版本差异与浏览器请求行为，并在解析之前限制入站压缩编码。

- `2026-10-22` · 工程实践 · [Node.js 运行时安全：Brotli、TLS 与证书信任边界](/knowledge/engineering/nodejs-runtime-security-brotli-tls) — 以安全更新为案例，解释外部数据解压、地址解析与证书信任的风险，梳理触发条件和升级边界。
- `2026-10-19` · AI 工程 · [Codex 使用 Modern Web Guidance：Skills 与浏览器工具的分工](/knowledge/ai-engineering/codex-modern-web-guidance-and-devtools) — 掌握 Modern Web Guidance 的接入方法，区分 Codex 现有浏览器能力与 Chrome DevTools MCP，按实际需求补充工具。
- `2026-10-15` · AI 工程 · [面向 AI 的网页采集器：从本地服务到文件目录与只读 MCP](/knowledge/ai-engineering/read-only-web-capture-for-ai) — 复盘网页采集器从 HTTP 原型、滚动截图和采集库管理，到扩展直写文件与 npx 只读 MCP 的演进、实现原理和验证边界。
- `2026-10-15` · AI 工程 · [Codex 浏览器站点安全检查：云端判定与本地权限边界](/knowledge/ai-engineering/codex-browser-site-safety-policy) — 区分网站登录态、本地授权、组织策略和 OpenAI 站点判定，理解浏览器工具为何会在访问页面前拒绝操作。
- `2026-10-14` · 工程实践 · [Tart：为什么在虚拟机中构建与测试 macOS 应用](/knowledge/engineering/tart-virtual-machines-for-macos-ci) — 理解 Tart 的职责、一次性构建环境的价值，以及 macOS 虚拟机在 CI、工具链隔离和故障复现中的适用边界。
- `2026-10-14` · 工程实践 · [无公网 IP 的远程组网：原理、移动端整合与云端混合架构](/knowledge/engineering/remote-networking-without-public-ip) — 从 NAT 穿透与加密边界出发，设计云端 HTTPS、家庭 Mac AI 服务和手机 P2P 访问的混合架构，并分析移动端代理整合与验收方法。
- `2026-10-13` · AI 工程 · [Agent 是随机的：一次成功说明不了什么](/knowledge/ai-engineering/agent-evaluation-with-repeated-trials) — 用重复 Trial、pass@k、pass^k、置信区间和完整运行对账，把一次偶然结果变成可解释的 Agent 可靠性证据。
- `2026-10-13` · AI 工程 · [如何公平比较两个 Agent](/knowledge/ai-engineering/fair-comparison-of-agent-variants) — 用配对 Case、受控变量、随机化执行和预声明分析，判断两个 Agent 的差异是否来自修改本身。
- `2026-10-13` · AI 工程 · [不要把所有维度压成一个总分](/knowledge/ai-engineering/multi-dimensional-agent-scorecards-and-release-gates) — 用多维 Scorecard、风险硬门槛、回归预算和分阶段 Release Gate，把 Agent 评测结果转化为可审计的发布决策。
- `2026-10-13` · AI 工程 · [如何把生产失败转化成 Regression Case](/knowledge/ai-engineering/production-failure-to-regression-case) — 从生产证据、人工归因、稳定复现到脱敏 Case Family，建立能够长期阻止 Agent 失败复发的闭环。
- `2026-10-13` · AI 工程 · [Agent Trace 的安全、隐私与数据治理](/knowledge/ai-engineering/agent-telemetry-safety-privacy-and-data-governance) — 用数据最小化、字段分级、分层存储、访问审计和删除血缘，让 Agent Trace 可用于评测而不成为新的安全风险。
- `2026-10-13` · AI 工程 · [什么时候才值得建设 Agent Eval 平台](/knowledge/ai-engineering/when-to-build-an-agent-eval-platform) — 从脚本、共享 Runner 到完整质量平台，判断 Agent Eval 何时应该平台化，以及哪些契约必须先于 UI 和基础设施。
- `2026-10-13` · 工程实践 · [pnpm 原生发布管理：定位、Changesets 差异与选型建议](/knowledge/engineering/pnpm-native-release-management-and-changesets) — 比较原生版本管理与 Changesets 的配置、预发布和自动化边界，给出接入、迁移与验证建议。
- `2026-10-11` · 工程实践 · [MacBook 远程开发机：供电、熄屏与锁屏](/knowledge/engineering/macbook-remote-development-power-and-sleep) — 通过 GUI 配置开盖接电、防止闲置睡眠、30 分钟熄屏与立即要求密码，并用系统字段和远程新连接验收。
- `2026-10-11` · 工程实践 · [MacBook 远程开发机：Tailscale 与 SSH](/knowledge/engineering/macbook-remote-development-network-and-ssh) — 明确服务端与客户端的分工，通过 Tailscale 连接指定 Mac 账户，并从客户端安装公钥、验证密钥认证。
- `2026-10-11` · 工程实践 · [MacBook 远程开发机：屏幕共享与 iPhone 接入](/knowledge/engineering/macbook-remote-development-screen-sharing) — 通过 GUI 限定屏幕共享账户，使用另一台 Mac 或 iPhone 的 Screens 客户端经 Tailscale 操作桌面，并分别验收认证与外网连接。
- `2026-10-11` · 工程实践 · [MacBook 远程开发机：开发工具、远程 IDE 与容器](/knowledge/engineering/macbook-remote-development-tools-and-services) — 按项目版本建立远端开发环境，通过 Remote SSH 和端口转发编辑与访问项目，并按需选择容器后端。
- `2026-10-11` · 工程实践 · [MacBook 远程开发机：验收、重启恢复与维护](/knowledge/engineering/macbook-remote-development-recovery-and-checks) — 分层验证配置、外网、熄屏和任务接续，按阶段检查重启恢复，并正确判断 APFS 可用空间与后续维护需求。
- `2026-10-11` · AI 工程 · [Codex 手机旧会话无法恢复：分层排查与绕行](/knowledge/ai-engineering/codex-mobile-session-reconnect-troubleshooting) — 以同条件的新旧任务对照区分主机在线、任务执行和历史加载，保留已验证现象、未确认原因及安全接续路径。

- `2026-10-11` · 工程实践 · [tmux 实用指南：常用命令、会话管理与远程开发](/knowledge/engineering/tmux-practical-guide) — 从日常速查到典型场景，掌握 tmux 会话、窗口、分屏、历史复制和跨设备接续，并理解离开与结束任务的区别。
- `2026-10-11` · 工程实践 · [在文档中使用 Mermaid 图表](/knowledge/engineering/mermaid-diagrams-in-vitepress) — 使用 Mermaid 代码块绘制流程图、时序图和关系图，并理解主题切换与渲染边界。
- `2026-10-10` · 工程实践 · [macOS 上让 Tailscale 与 Clash TUN 共存：配置实践与原理](/knowledge/engineering/macos-tailscale-clash-tun-coexistence) — 通过关闭 Tailscale DNS 接管与排除组网网段解决实际共存冲突，记录截图、机制分析与人工验证边界。
- `2026-10-09` · 工程实践 · [将 MacBook 配置为远程开发机：系列总览](/knowledge/engineering/macbook-remote-development-setup) — 按供电、网络与 SSH、屏幕共享、tmux、开发工具和恢复验收的顺序搭建远程开发机，并按症状查阅独立排障文章。
- `2026-10-09` · AI 工程 · [dot 对话记录](/knowledge/ai-engineering/dot-conversation-record) — 记录围绕 dot 定位、记忆和任务边界的 28 条对话，保留顺序与公共来源。
- `2026-10-09` · AI 工程 · [dot 定位与能力边界](/knowledge/ai-engineering/dot-positioning-and-capability-boundaries) — 从一次关于替代性、记忆和跨设备任务的讨论，理解 dot 的组织价值、执行环境与会话保存边界。
- `2026-10-09` · AI 工程 · [Codex SSH 图片粘贴：X11 剪贴板与 App Server 输入链路](/knowledge/ai-engineering/codex-ssh-image-clipboard-and-app-server) — 区分远程 CLI、本地客户端和 App Server 的图片输入链路，定位 X11 剪贴板超时并选择可验证的处理方式。
- `2026-10-09` · 工程实践 · [Ghostty SSH 退格异常：理解 TERM 与 terminfo](/knowledge/engineering/ghostty-ssh-backspace-terminfo) — 理解 xterm、TERM 与 terminfo 的关系，定位并修复 SSH 后的退格和光标显示异常。
- `2026-10-07` · 工程实践 · [终端配置同步：Git、符号链接与换机恢复](/knowledge/engineering/terminal-dotfiles-sync-and-restore) — 用私有 Git 仓库集中管理终端配置，通过符号链接、本机备份和 Brewfile 实现日常同步、换机恢复与回滚。
- `2026-10-07` · 工程实践 · [fd 与 ripgrep：Fish 文件查找与内容搜索实践](/knowledge/engineering/fd-ripgrep-search-with-fish) — 使用 Homebrew 安装 fd 和 ripgrep，练习文件查找、内容搜索、隐藏与忽略规则，并组合 fzf 和 bat 筛选预览。
- `2026-10-06` · 工程实践 · [bat：终端文件阅读与 fzf 预览实践](/knowledge/engineering/bat-file-reading-with-fish) — 使用 Homebrew 安装 bat，沿用终端配色，通过语法高亮、分页搜索、指定行读取和 fzf 预览阅读配置与代码。
- `2026-10-06` · 工程实践 · [eza：Fish 文件浏览与目录树实践](/knowledge/engineering/eza-file-browsing-with-fish) — 使用 Homebrew 安装 eza，为 Fish 配置 ll 和 lt，通过详细列表、目录树、排序与 Git 状态浏览项目文件。
- `2026-10-06` · AI 工程 · [Obsidian 原生 MCP 接入 Codex](/knowledge/ai-engineering/obsidian-native-mcp-codex) — 使用 Local REST API 内置 MCP 接入 Codex，配置笔记读取和写入工具，并区分配置登记、连接验证与实际写入验证。
- `2026-10-05` · 工程实践 · [zoxide 与 fzf：Fish 目录导航与交互搜索实践](/knowledge/engineering/zoxide-directory-navigation-with-fish) — 安装 zoxide 与 fzf 并接入 Fish，使用 z 和 zi 切换目录，通过快捷键选择文件、搜索历史，并用 bat 和 eza 预览候选。
- `2026-10-05` · 工程实践 · [用 Ghostty、Fish 和 Starship 创建终端工作流](/knowledge/engineering/ghostty-fish-starship-terminal-workflow) — 从工具分工到安装配置，创建具有原生补全、清晰提示符和统一配色的 macOS 终端工作流。

## 2026-09

- `2026-09-22` · AI 工程 · [Jev：把 AI 判断拆成可组合的结构化决策原语](/knowledge/ai-engineering/jev-structured-ai-decision-primitives) — 解释 Jev 的类型化决策接口、token 成本边界、置信度含义，以及如何通过原子问题和评测闭环迭代 bad case。
- `2026-09-22` · AI 工程 · [Codex 插件开发：从 MCP Server 到对话内 UI](/knowledge/ai-engineering/codex-plugin-development-and-ui-boundaries) — 梳理 Codex 插件、MCP Server 和 MCP Apps UI 的分工，并说明代码库检查插件与原生 Tab 的能力边界。
- `2026-09-22` · 工程实践 · [COS：对象存储的设计、权限与工程实践](/knowledge/engineering/cos-object-storage-design-and-practices) — 从 Bucket、Object 和地域模型出发，理解 COS 的权限体系、主要操作、成本边界与常见业务架构。
- `2026-09-17` · 工程实践 · [AKSK、STS 与 CAM 角色：三种临时凭证获取方式](/knowledge/engineering/aksk-sts-cam-oidc-saml) — 区分云身份、角色授权与请求签名，理解 AKSK、OIDC、SAML 获取临时凭证的流程和边界。
- `2026-09-16` · 工程实践 · [CDN 与 COS：CNAME、TLS、回源路径和权限](/knowledge/engineering/cdn-cos-cname-tls-origin-pull) — 串起 DNS、TLS、缓存、路径映射和高级回源，区分客户端鉴权与源站授权。
- `2026-09-16` · 工程实践 · [一：从 HTTP 到 RPC——请求上下文如何传递](/knowledge/engineering/http-rpc-context) — 区分作用域访问对象、进程内异步状态和跨进程元数据，理解请求隔离与调用路由的边界。
- `2026-09-16` · 工程实践 · [二：AsyncLocalStorage 的原理、机制与使用场景](/knowledge/engineering/node-async-local-storage) — 通过确定性实验理解异步链传播、共享对象和子 store，并划清 run、enterWith 与 AsyncResource 的边界。
- `2026-09-16` · 工程实践 · [三：上下文变化时的并发——锁与子上下文](/knowledge/engineering/rpc-context-lock-vs-child-scope) — 比较请求内互斥与分支状态隔离，明确锁范围、业务依赖、并发容量和失败处理的边界。
- `2026-09-16` · 工程实践 · [四：RPC 并发改造——把路由隔离放到正确边界](/knowledge/engineering/rpc-concurrency-isolation-boundaries) — 将路由隔离提前到业务操作入口，以通用实验验证上下文边界，并设计有限并发、初始化与性能验收规则。
- `2026-09-16` · 工程实践 · [五：动手实验——验证 RPC 上下文的并发与隔离](/knowledge/engineering/rpc-context-concurrency-lab) — 用可下载的标准库实验对照共享状态、请求内锁与子上下文，断言并发数、路由隔离、嵌套和失败恢复。
- `2026-09-10` · 工程实践 · [Node.js 原生交互全景：内置绑定、Node-API 与 FFI](/knowledge/engineering/nodejs-native-interop-node-api-ffi) — 理解 Node.js 调用原生代码的几条路径，以及线程、内存、性能和二进制分发的边界。
- `2026-09-08` · AI 工程 · [跨机器 Agent 上下文交接：任务状态、长期记忆与 Multica 实践](/knowledge/ai-engineering/cross-machine-agent-context-handoff) — 区分会话历史、任务状态、长期记忆和执行调度，解释跨机器 Agent 如何保存、检索并接续工作。
- `2026-09-04` · AI 工程 · [能用代码判断的，就不要交给 LLM](/knowledge/ai-engineering/deterministic-graders-for-agent-evaluation) — 用 Outcome、State、Invariant、Contract 和 Budget 构建隔离、可重放且能区分任务失败与评分错误的确定性 Grader。
- `2026-09-04` · AI 工程 · [LLM-as-Judge 如何避免成为另一种玄学](/knowledge/ai-engineering/reliable-llm-as-judge-for-agent-evaluation) — 把模型裁判作为需要专家金标、偏差测试、版本治理和分歧升级的测量仪器。
- `2026-09-04` · AI 工程 · [Agent Trajectory 应该评什么](/knowledge/ai-engineering/what-to-evaluate-in-agent-trajectories) — 用可观察事件、时序约束和失败分类检查高风险动作、错误恢复、Handoff、Guardrail 与终止策略。
- `2026-09-02` · AI 工程 · [为什么个人和团队需要自己的 Agent Eval Dataset](/knowledge/ai-engineering/why-build-your-own-agent-eval-dataset) — 用目标工作分布、Dataset Charter、覆盖矩阵和小样本边界，把通用 Benchmark 补充为面向真实价值的自有评测资产。
- `2026-09-02` · AI 工程 · [如何把真实工作转化成 Agent Eval Case](/knowledge/ai-engineering/turn-real-work-into-agent-eval-cases) — 将真实任务转换为版本化 Eval Case，明确可见输入、初始环境、成功契约、隐藏评分证据和可解性验证。
- `2026-09-02` · AI 工程 · [一个健康的 Agent 评测集如何分层](/knowledge/ai-engineering/healthy-agent-eval-dataset-layers) — 用测试目的、数据切分和数据来源三条正交轴组织评测集，并建立案例生命周期、版本与健康度治理。
- `2026-09-01` · AI 工程 · [Trace、Eval、Experiment 与 Monitoring：Agent 质量系统的四个层次](/knowledge/ai-engineering/agent-trace-eval-experiment-monitoring-boundaries) — 区分事实记录、质量判断、受控比较和生产反馈，建立 Agent 质量系统的证据链与数据边界。
- `2026-09-01` · AI 工程 · [如何设计 Agent Trace Tree：从模型调用到最终状态](/knowledge/ai-engineering/agent-trace-tree-design) — 设计覆盖模型、工具、Handoff、Guardrail、状态变化和产物证据的版本化 Trace Schema。
- `2026-09-01` · AI 工程 · [如何让 Agent 评测实验可复现](/knowledge/ai-engineering/reproducible-agent-evaluation-experiments) — 用 Run Manifest、环境快照、Trial 隔离和失败分类实现可重跑、可解释的 Agent 评测实验。

## 2026-08

- `2026-08-31` · AI 工程 · [从多角色协作到 Agent Runtime：工程化设计指南](/knowledge/ai-engineering/agent-runtime-engineering-guide) — 用控制面、执行面、能力面、证据面和治理横切层设计可调度、可验证、可渐进演进的多 Agent 系统。
- `2026-08-31` · AI 工程 · [Agent 评测工程知识体系：从可观测性到质量基础设施](/knowledge/ai-engineering/agent-evaluation-engineering-knowledge-roadmap) — 以质量定义、Trace、任务集、Grader、受控实验和生产反馈为主线，规划可渐进落地的 Agent 评测工程知识体系。
- `2026-08-31` · AI 工程 · [为什么 Agent 评测比搭建 Agent 更难](/knowledge/ai-engineering/why-agent-evaluation-is-hard) — 从非确定性、多步决策、环境状态和多种正确路径出发，解释 Agent 评测为何需要实验工程。
- `2026-08-31` · AI 工程 · [Agent 评测对象的四层边界：模型、Harness、系统与产品](/knowledge/ai-engineering/agent-evaluation-target-boundaries) — 区分四层评测对象，建立能够解释分数变化的 Evaluation Map、控制变量和运行清单。
- `2026-08-31` · AI 工程 · [没有标准答案，如何用 Evaluation Contract 定义 Agent 成功](/knowledge/ai-engineering/agent-evaluation-contract) — 用结果、约束、质量、预算、可靠性和风险定义允许多种正确路径的可执行成功契约。
- `2026-08-26` · AI 工程 · [Agent 时代的 API 管理工具：从请求编辑器到能力基础设施](/knowledge/ai-engineering/agent-native-api-management-from-client-to-infrastructure) — 分析 Agent 如何拆解传统 API 客户端的价值，并给出从请求编辑器演进为执行与治理基础设施的产品方向。
- `2026-08-26` · AI 工程 · [Agent 原生 API 测试：从临时探索到稳定回归](/knowledge/ai-engineering/agent-native-api-testing-exploration-to-regression) — 建立临时探索、可复用命令与自动化回归之间的晋升路径，让 Agent 生成的请求转化为稳定测试资产。
- `2026-08-26` · AI 工程 · [Agent 原生 API 测试架构：事实来源、Runner 与多入口](/knowledge/ai-engineering/agent-native-api-source-of-truth-and-execution-architecture) — 划分接口契约、测试场景、环境和执行结果的权威来源，并用共享 Runner 支撑 Agent、CLI、UI 与 CI。
- `2026-08-26` · AI 工程 · [Agent 原生 API Tool 设计：从任意 HTTP 到安全插件](/knowledge/ai-engineering/agent-native-api-tools-and-plugin-design) — 设计适合 Agent 的 API 插件、工具发现与执行契约，在灵活性、上下文成本和写操作安全之间取得平衡。
- `2026-08-26` · AI 工程 · [Agent 原生 API 工具的 Human UI：从操作台到审查控制面](/knowledge/ai-engineering/agent-native-api-human-control-surface) — 重新定义 API 工具中的人工界面，使其服务于发现、预览、审批、证据与历史，而不是成为第二份请求事实来源。
- `2026-08-25` · AI 工程 · [npx skills 的安装与更新原理：远端解析、目录替换与软链接](/knowledge/ai-engineering/npx-skills-installation-and-update-model) — 解释 Skills CLI 如何发现、复制和链接 Skill，以及为什么 update 本质上仍是目录替换式重新安装。
- `2026-08-24` · AI 工程 · [ChangeGraph 设计哲学：面向人类的 Agent 变更审查系统](/knowledge/ai-engineering/changegraph-human-centered-review-design-philosophy) — 定义 ChangeGraph 的服务对象、审查单位、事实边界、分层原则、非目标与产品决策准则。
- `2026-08-24` · AI 工程 · [ChangeGraph 的社区实践与竞品分析：从代码地图到变更保证系统](/knowledge/ai-engineering/changegraph-community-practices-and-competitive-landscape) — 对比 AI 代码审查、可视化代码地图与代码分析基础设施，提炼面向人的变更保证系统可以复用的能力与差异化方向。
- `2026-08-24` · AI 工程 · [Spec、ChangeGraph 与 EvidenceGraph：Agent 开发的意图—实现—证据闭环](/knowledge/ai-engineering/spec-changegraph-evidence-reconciliation) — 将 Spec 抽象为可演化的意图层，并以三图结构持续发现实现漂移、证据缺口和范围越界。
- `2026-08-24` · AI 工程 · [Agent 代码审查的哲学：从黑盒验证到渐进式保证](/knowledge/ai-engineering/agent-code-review-progressive-assurance) — 将黑盒验证、ChangeGraph 语义审查和源码审查统一为声明—证据驱动的风险自适应保证体系。
- `2026-08-24` · AI 工程 · [AI 代码知识图谱的价值边界：从 Agent 加速层到人类代码地图](/knowledge/ai-engineering/ai-code-knowledge-graph-and-human-first-code-map) — 分析代码图的正确性与同步边界，并设计包含语义变更图、渐进式审核和路径敏感度配置的 ChangeGraph Review 系统。
- `2026-08-20` · AI 工程 · [MoneyPrinterTurbo 架构拆解：从自动视频拼装到智能剪辑 Agent](/knowledge/ai-engineering/moneyprinterturbo-architecture-and-intelligent-video-editing) — 拆解自动视频流水线、LLM 成本与局限，并给出多模态智能剪辑的渐进式改造方案。
- `2026-08-19` · AI 工程 · [多 Agent 工程协作：角色之外的认知独立性](/knowledge/ai-engineering/multi-agent-cognitive-independence) — 从目标、上下文、工具与权限的差异出发，设计能相互制约并稳定收敛的多 Agent 工程流程。
- `2026-08-17` · 工程实践 · [macOS 上使用 Docker CLI 连接 Podman](/knowledge/engineering/docker-cli-with-podman-on-macos) — 理解 Docker CLI、context、Unix socket 与 Podman 兼容 API 的关系，并在 macOS 上安全切换容器后端。
- `2026-08-12` · AI 工程 · [个人开发者如何管理 Codex MCP：何时需要 ToolHive](/knowledge/ai-engineering/codex-mcp-management-for-individual-developers) — 从配置分组、会话隔离和运行安全三个维度判断是否需要 ToolHive，并给出 Codex Desktop 的轻量配置方案。
- `2026-08-12` · AI 工程 · [LLM 缓存机制：原理、流派与工程实践](/knowledge/ai-engineering/llm-caching-mechanisms-and-practices) — 从注意力中的 Q、K、V 出发，梳理单次生成、跨请求、推理服务和应用层缓存的原理、边界与实践。
- `2026-08-12` · AI 工程 · [主流 LLM 的 Prompt Cache 方案与机制对比](/knowledge/ai-engineering/llm-provider-prompt-caching-comparison) — 对比 DeepSeek、OpenAI、Claude、Gemini 与自托管框架的前缀缓存规则、控制方式和生命周期。
- `2026-08-12` · AI 工程 · [DeepSeek Agent Harness 与前缀缓存优化](/knowledge/ai-engineering/deepseek-agent-harness-prefix-cache-optimization) — 解释 Agent Harness 如何影响 DeepSeek 前缀缓存，并拆解 Pi、Reasonix、DeepPi 与 pi-deepseek-cache 的方案。
- `2026-08-05` · AI 工程 · [MCP 管理、Tool Broker 与领域 Agent 的业界实践](/knowledge/ai-engineering/mcp-management-broker-and-agent-industry-practices) — 对照主流 Gateway、延迟加载 Tool Search 和 Agent-as-Tool，提炼配置管理、运行时 Broker 与领域 Agent 的边界。
- `2026-08-05` · AI 工程 · [MCP 配置管理与同步：不引入运行时网关的控制面方案](/knowledge/ai-engineering/mcp-configuration-management-and-sync) — 在保持 Agent 直连 MCP 的前提下，用统一清单、Profile、Agent Adapter 和 SecretRef 管理并同步配置。
- `2026-08-05` · AI 工程 · [MCP 工具网关：基础架构与核心契约](/knowledge/ai-engineering/mcp-gateway-foundation) — 用一个路由 Skill 和一个 MCP 工具网关实现工具按需发现、Schema 延迟加载与统一执行。
- `2026-08-05` · AI 工程 · [Agent 型 MCP 网关：作为第二 Agent 代理规划与执行](/knowledge/ai-engineering/mcp-gateway-agent-proxy) — 分析第二 Agent 自主规划与多工具执行的收益、代价和安全边界。
- `2026-08-05` · AI 工程 · [Broker 型 MCP 网关：检索、校验与转发](/knowledge/ai-engineering/mcp-gateway-tool-broker) — 由主 Agent 保留规划权，Broker 负责按需检索工具、校验参数并代理执行。
- `2026-08-04` · AI 工程 · [Agent Skills 分发与生命周期管理](/knowledge/ai-engineering/agent-skills-distribution-and-lifecycle-management) — 从安装器走向 Registry、版本、作用域、审批和本地资产管理的通用方案。
- `2026-08-04` · AI 工程 · [Multica：Agent 管理层、控制面与适用边界](/knowledge/ai-engineering/multica-agent-control-plane) — 区分 Agent 控制面、任务内子 Agent 和 workspace Skills，判断什么时候值得引入 Multica。

## 2026-07

- `2026-07-23` · 工程实践 · [使用 VitePress 搭建个人知识站](/knowledge/engineering/building-a-vitepress-knowledge-site) — 使用 TypeScript、VitePress 和自动检查构建可维护的个人技术知识站。
