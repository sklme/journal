---
title: Mermaid 图表示例集
date: 2026-12-30
tags:
  - Mermaid
  - VitePress
  - 文档工程
description: 按场景选择 26 种 Mermaid 图表，从 36 个示例复制 Markdown，用同一个账本案例比较 C4、需求图、泳道图和用例图
---

# Mermaid 图表示例集

同一篇文章从草稿到上线，可以画出好几张完全不同的图。想看**谁先调用谁**，看[时序图](#sequence)。想看**检查失败后往哪走**，看[流程图](#flow)。想看**草稿什么时候变成已发布**，看[状态图](#_13-·-状态图)。

这里有 **26 种图、36 个示例**。展开图下的 **查看并复制 Markdown**，点击代码块右上角的复制按钮，就能拿到含首尾围栏的完整写法。可以先试试 [授权时序](#sequence-auth)、[三路分支与配色](#flow-colors)，或对照[同一个账本的四种画法](#ledger)。调整主题后，用[回看清单](#checks)检查效果。

## 按场景选图 {#choose}

**流程、角色与权限**

| 想回答的问题 | 对应示例 |
| --- | --- |
| 登录后，谁先给谁发消息？ | [01–06 时序图](#sequence) |
| 校验失败，重试还是结束？ | [07–12 流程图](#flow) |
| 一篇文章在哪些状态下可以撤回？ | [13 状态图](#_13-·-状态图) |
| 谁执行每一步，工作在哪里交接？ | [35 泳道图](#swimlane) |
| 主人和访客各自能用哪些功能？ | [36 用例图](#usecase) |
| 谁实现只读限制，如何验证？ | [34 需求图](#requirement) |

**系统、代码与数据结构**

| 想回答的问题 | 对应示例 |
| --- | --- |
| 谁使用系统，它依赖哪些外部服务？ | [33 C4 上下文图](#c4) |
| 浏览器、接口服务和数据库怎样连接？ | [16 架构图](#_16-·-架构图) |
| 哪些类实现同一个接口？ | [14 类图](#_14-·-类图) |
| 一篇文章能有多少条修订记录？ | [15 实体关系图](#_15-·-实体关系图) |
| 页面各区域如何排列，哪些要跨列？ | [17 块图](#_17-·-块图) |
| 消息头里每个字段占哪几位？ | [18 报文位图](#_18-·-报文位图) |

**协作、规划与分析**

| 想回答的问题 | 对应示例 |
| --- | --- |
| 提交从哪里分叉，又在哪里合并？ | [19 Git 分支图](#_19-·-git-分支图) |
| 初稿晚两天，会推迟哪些后续任务？ | [20 甘特图](#_20-·-甘特图) |
| 每个版本先后上线了哪些功能？ | [21 时间线](#_21-·-时间线) |
| 哪些任务正在校对，哪些已经完成？ | [22 看板](#_22-·-看板) |
| 一个主题可以拆成哪些子问题？ | [23 思维导图](#_23-·-思维导图) |
| 从搜索到阅读，用户在哪一步最费力？ | [24 用户旅程图](#_24-·-用户旅程) |
| 按成本和收益比较，哪些改进值得先做？ | [25 象限图](#_25-·-象限图) |
| 图表消失，可能从哪几类原因查起？ | [26 鱼骨图](#_26-·-鱼骨图) |
| 哪些文章既有配图又有代码？ | [27 韦恩图](#_27-·-韦恩图) |

**数量、趋势与分布**

| 想回答的问题 | 对应示例 |
| --- | --- |
| 全部文章中，教程占多少？ | [28 饼图](#_28-·-饼图) |
| 每天阅读量如何变化，哪几天达标？ | [29 柱状图与折线图](#_29-·-柱状图和折线图) |
| 访问来自哪里，又有多少人继续阅读？ | [30 桑基图](#_30-·-桑基图) |
| 各类文章占多少，每类中哪个主题最多？ | [31 矩形树图](#_31-·-矩形树图) |
| 教程和手册在多个维度上各有什么侧重？ | [32 雷达图](#_32-·-雷达图) |

## 时序图 {#sequence}

### 01 · 一次请求和返回

每列代表一个参与者，从上往下读就是时间顺序。这里用实线 `->>` 表示发起请求，虚线 `-->>` 表示返回。试着把 `participant S as 文档站` 改成 `participant S as 博客`，后面的箭头仍然引用 `S`，不用跟着改。

```mermaid example
sequenceDiagram
    participant U as 读者
    participant S as 文档站
    U->>S: 打开文章
    S-->>U: 返回页面
    S-->>U: 显示图表
```

### 02 · 回调和后台换码 {#sequence-auth}

以 PKCE 授权流程为例。客户端保留随机值 `V1`，先发送它的摘要 `H1`。拿到授权码 `C1` 后，客户端直接把 `C1` 和 `V1` 交给授权服务换取令牌。图中省略了其他参数和校验。

用 `rect` 为准备、签发和校验三个阶段加上半透明底色。`Note over App` 标注一方的操作，`Note over Web,Auth` 则横跨两列。

```mermaid example
sequenceDiagram
    participant App as 客户端
    participant Web as 浏览器
    participant Auth as 授权服务
    participant API as 资源服务
    rect rgba(46, 172, 103, 0.12)
        Note over App: 保存临时值 V1
        Note over App: 计算 H1 = S256(V1)
    end
    App->>Web: 打开授权页，携带 H1
    Web->>Auth: 申请授权，携带 H1
    Note over Web,Auth: 用户登录并同意
    rect rgba(82, 138, 245, 0.13)
        Note over Auth: 将授权码 C1 关联到 H1
    end
    Auth-->>Web: 重定向
    Web->>App: 回调，携带 C1
    rect rgba(236, 165, 49, 0.14)
        App->>Auth: 提交 C1 和 V1
        Note over Auth: 核对 S256(V1) 与 H1
        Auth-->>App: 校验通过，签发令牌
    end
    App->>API: 携带访问令牌查询
    API-->>App: 返回数据
```

### 03 · 编号、激活和自调用

`autonumber` 方便在正文里引用某一步。`+` 和 `-` 标出处理区间。第 2 步的箭头折回预览器，表示它在本地完成解析。

```mermaid example
sequenceDiagram
    autonumber
    actor Author as 作者
    participant Preview as 预览器
    participant Store as 草稿库
    Author->>+Preview: 打开预览
    Preview->>Preview: 解析 Markdown
    Preview->>+Store: 读取关联图片
    Store-->>-Preview: 返回图片
    Preview-->>-Author: 显示预览
```

### 04 · 成功、失败和可选步骤

`alt` 的两条路径只走一条。`opt` 内的通知只有在作者订阅后才发送。对照第 08 图，看看同一个判断换成流程图后更容易回答哪些问题。

```mermaid example
sequenceDiagram
    participant A as 作者
    participant C as 检查服务
    participant S as 文档站
    A->>C: 提交文章
    alt 链接全部有效
        C->>S: 发布文章
        S-->>C: 返回文章地址
        opt 作者订阅了通知
            C-->>A: 发送文章地址
        end
    else 发现失效链接
        C-->>A: 返回文件名和行号
    end
```

### 05 · 并行检查和合并结果

`par` 与 `and` 把并行任务分开。最后一条消息放在 `end` 外面，让读者看出汇总需要等两项检查都完成。

```mermaid example
sequenceDiagram
    participant Build as 构建器
    participant Link as 链接检查
    participant Spell as 拼写检查
    par 核对引用
        Build->>Link: 扫描页面
        Link-->>Build: 链接报告
    and 核对文字
        Build->>Spell: 扫描正文
        Spell-->>Build: 拼写报告
    end
    Build->>Build: 合并两份报告
```

### 06 · 异步任务、轮询和提前结束

提交后立刻拿到任务号，页面还需要查询结果。`loop` 给出重试上限，`break` 标明提前退出条件，`-)` 表示异步消息。

```mermaid example
sequenceDiagram
    participant UI as 发布页
    participant API as 发布服务
    participant Job as 后台任务
    UI->>API: 开始构建
    API-)Job: 投递任务
    API-->>UI: 202 和任务号
    loop 最多查询三次
        UI->>API: 查询任务状态
        API-->>UI: 返回当前状态
        break 已结束
            UI->>UI: 显示最终结果
        end
    end
    Note over UI: 仍在运行时可稍后查看
```

## 流程图 {#flow}

### 07 · 横向主线

`LR` 从左向右读，适合三四个短步骤。把第一行改为 `flowchart TD`，就可以比较同一条路径在手机上的纵向排版。

```mermaid example
flowchart LR
    Draft[编写草稿] --> Review[预览校对] --> Publish[发布文章]
```

### 08 · 判断和回路

用 `{}` 表示决策，把条件写在边上。沿着“否”回到检查节点，读者就能知道修改完还要重新检查。

```mermaid example
flowchart TD
    Submit([提交文章]) --> Check{链接全部有效？}
    Check -->|是| Publish[发布文章]
    Check -->|否| Fix[修复失效链接]
    Fix --> Check
    Publish --> Notify{已订阅通知？}
    Notify -->|是| Send[发送文章地址]
    Notify -->|否| Finish([结束])
    Send --> Finish
```

### 09 · 一对多、换行和统一配色 {#flow-colors}

这个例子中的应用有后端，可以安全保管 `Client Secret`。橙色标出三次授权共用的配置，绿色标出每次新生成的值。`style` 只改一个节点，`classDef` 与 `class` 让一组节点共用样式。手动配色时把文字、边框和底色一起指定。

```mermaid example
flowchart TD
    App["注册应用<br/>获得 Client Secret"]
    App --> First[第一次授权]
    App --> Second[第二次授权]
    App --> Third[第三次授权]
    First --> V1["沿用 Client Secret<br/>生成 PKCE 随机值 V1"]
    Second --> V2["沿用 Client Secret<br/>生成 PKCE 随机值 V2"]
    Third --> V3["沿用 Client Secret<br/>生成 PKCE 随机值 V3"]
    style App fill:#fff0d9,stroke:#d99b35,color:#88520c
    classDef fresh fill:#e3f4e7,stroke:#37a369,color:#165932
    class V1,V2,V3 fresh
```

### 10 · 服务边界与跨组连线

用 `subgraph` 包住同属一个环境的组件。这里发布器负责上传，浏览器只访问公开站点。子图跨组连线较多时，优先检查箭头是否连到了正确的节点。

```mermaid example
flowchart TB
    subgraph build[构建环境]
        Source[Markdown] --> Renderer[渲染器]
        Renderer --> Publisher[发布器]
    end
    subgraph site[公开站点]
        CDN[边缘缓存] -->|未命中| Store[(静态文件)]
    end
    Publisher -->|上传| Store
    Reader[读者浏览器] -->|请求页面| CDN
```

### 11 · 不同形状、虚线与双向同步

让形状也承担含义。圆柱表示存储，双边框表示子流程，虚线表示旁路通知。即使去掉颜色，仍然能读出主线。

```mermaid example
flowchart LR
    Author((作者)) --> Editor[编辑器]
    Editor <-->|同步| Store[(草稿库)]
    Editor ==> Build[[构建预览]]
    Build -.-> Notice[通知]
```

### 12 · 宽图、中文长标签与特殊字符 {#flow-wide}

带括号、斜线或问号的标签用双引号包起来。把 `GET /articles` 换成自己的接口名即可复用。

这张图很宽，可以先看缩略全图，再点 **放大查看**，左右滚动追踪每条路径。点 **适应页宽** 回到全图。

```mermaid example
flowchart LR
    A["读者（移动端）"] -->|"GET /articles"| B["网关 Gateway"]
    B -->|"读取索引"| C{"缓存命中？"}
    C -->|命中| D["返回文章列表"]
    C -->|未命中| E["查询内容服务<br/>按发布时间排序"]
    E --> D
```

## 系统与数据 {#model}

### 13 · 状态图

节点写“当前是什么状态”，箭头写“什么事件让它改变”。例如审核未通过时回到草稿，发布后仍能撤回。`[*]` 表示起点或终点。

```mermaid example
stateDiagram-v2
    state "草稿" as Draft
    state "审核中" as Review
    state "已发布" as Live
    state "已归档" as Archived
    [*] --> Draft
    Draft --> Review : 送审
    Review --> Draft : 要求修改
    Review --> Live : 通过
    Live --> Draft : 撤回
    Live --> Archived : 归档
    Archived --> [*]
```

### 14 · 类图

从 `Publisher` 沿虚线读，它依赖 `Renderer` 接口。两种渲染器都实现同一个接口。类框里的 `+`、`-` 分别表示公开与私有。

```mermaid example
classDiagram
    class Renderer {
        <<interface>>
        +render(source) String
    }
    class Publisher {
        -Renderer renderer
        +publish(article) void
    }
    Publisher ..> Renderer : uses
    Renderer <|.. HtmlRenderer
    Renderer <|.. PdfRenderer
```

### 15 · 实体关系图

看连线两端的基数。一个作者可以没有文章，也可以有多篇文章，每篇文章对应一名作者。`PK` 是主键，`FK` 是外键。

```mermaid example
erDiagram
    AUTHOR ||--o{ ARTICLE : writes
    ARTICLE ||--o{ REVISION : has
    AUTHOR {
        int id PK
        string name
    }
    ARTICLE {
        int id PK
        int author_id FK
        string title
    }
    REVISION {
        int id PK
        int article_id FK
        string body
    }
```

### 16 · 架构图

接口服务访问数据库和文件存储。`L`、`R`、`T`、`B` 分别指定连接在图标的左、右、上、下侧。把右侧的数据库换到下方，试着同时改连接两端。

```mermaid example
architecture-beta
    group site(cloud)[Site]
    service api(server)[API] in site
    service db(database)[Database] in site
    service files(disk)[Files] in site
    service web(internet)[Browser]
    web:R --> L:api
    api:R --> L:db
    api:B --> T:files
```

### 17 · 块图

布局本身是信息时，直接指定列数和跨度。这里顶栏和页脚各跨三列，中间一行保留正文与两侧导航。

```mermaid example
block-beta
    columns 3
    header["站点导航"]:3
    left["文章列表"] main["文章正文"] right["页内目录"]
    footer["上一篇 · 下一篇"]:3
```

### 18 · 报文位图

这是一段虚构的 32 位消息头。字段两端的位编号都算在长度里，`4-7` 占 4 位，`16-31` 占 16 位。

```mermaid example
packet-beta
    0-3: "版本"
    4-7: "类型"
    8-15: "标志"
    16-31: "正文长度"
```

## 协作与计划 {#planning}

### 19 · Git 分支图

两条分支从同一个提交分开，在合并点汇合。修改 `id` 就能把示例替换成自己的提交说明。

```mermaid example
gitGraph
    commit id: "初稿"
    branch diagrams
    checkout diagrams
    commit id: "补图"
    checkout main
    commit id: "校对"
    merge diagrams id: "合并" tag: "v1"
```

### 20 · 甘特图

用 `after` 绑定前置任务。改动初稿所需的天数后，校对和上线日期会跟着移动。这里使用固定的示例日期，便于比较不同版本的布局。

```mermaid example
gantt
    dateFormat YYYY-MM-DD
    axisFormat %m/%d
    tickInterval 1day
    todayMarker off
    section 内容
    写初稿 :done, draft, 2026-04-06, 3d
    绘图   :active, draw, after draft, 2d
    section 发布
    校对   :crit, review, after draw, 2d
    上线   :milestone, ship, after review, 0d
```

### 21 · 时间线

只关心阶段顺序时，可以把日期换成版本号。同一版本紧跟的第二行事件会排在它下方。

```mermaid example
timeline
    v1.0 : 文章可以阅读
    v1.1 : 加入站内搜索
         : 增加键盘导航
    v1.2 : 支持图表
```

### 22 · 看板

每列代表当前进度。移动一行缩进的任务，就能表现它从“待写”进入“校对中”。

```mermaid example
kanban
    todo[待写]
        task1[补充术语表]
        task2[整理参考资料]
    review[校对中]
        task3[核对外部链接]
    done[已完成]
        task4[绘制流程图]
```

## 整理思路 {#thinking}

### 23 · 思维导图

缩进决定父子关系。先换掉中心主题，再改一级分支，就能得到一份文章提纲。

```mermaid example
mindmap
    root((技术文章))
        读者
            已有知识
            阅读目标
        示例
            最小场景
            失败分支
        验证
            可复现步骤
            适用边界
```

### 24 · 用户旅程

将同一位读者的操作分成查找和阅读两个阶段。分值越高表示体验越好，这里的分数仅用于展示写法。

```mermaid example
journey
    section 查找
        输入关键词: 4: 读者
        筛选结果: 2: 读者
    section 阅读
        浏览配图: 5: 读者
        复制示例: 5: 读者
```

### 25 · 象限图

横轴从低成本到高成本，纵轴从低收益到高收益。左上角代表可以优先尝试的任务。每个点依次填写横、纵坐标，取值在 0 到 1 之间。

```mermaid example
quadrantChart
    x-axis 成本低 --> 成本高
    y-axis 收益低 --> 收益高
    quadrant-1 制定计划
    quadrant-2 优先尝试
    quadrant-3 顺手完成
    quadrant-4 暂缓
    修复链接: [0.24, 0.77]
    重建索引: [0.73, 0.69]
    调整间距: [0.28, 0.28]
    更换框架: [0.78, 0.20]
```

### 26 · 鱼骨图

把待排查的现象放在第一行，下面按层级列出可能原因。比如只有一张图消失时，可以先查那段源码。整页的图都消失时，优先检查脚本是否加载成功。图上的原因仍需逐项验证。

```mermaid example
ishikawa-beta
    图表未显示
        文档源码
            围栏拼写错误
            标签缺少引号
        浏览器
            脚本加载失败
            禁用了脚本
        版本
            缺少该图种
```

### 27 · 韦恩图

校对时，一篇文章可能有配图，也可能带代码示例。用 `set` 定义两组文章，`union` 标注两者重叠的区域。这张图只表达分类关系，圆的大小不表示文章数量。

```mermaid example
venn-beta
    set Pics["有配图"]
    set Code["有代码"]
    union Pics,Code["两者都有"]
```

## 数据图 {#charts}

以下使用虚构的文章数量、浏览次数和评分。图例、单位和标签与图形一样重要。

### 28 · 饼图

用 `showData` 显示各分类的实际篇数。各项加起来是 20 篇，其中一半是教程。

```mermaid example
pie showData
    title 文章类型
    "教程" : 10
    "案例" : 6
    "速查" : 4
```

### 29 · 柱状图和折线图

柱子表示每天的实际阅读次数，折线表示每天 30 次的目标。横轴标签和两组数值按位置一一对应。

```mermaid example
xychart-beta
    x-axis ["周一", "周二", "周三", "周四", "周五"]
    y-axis "阅读次数" 0 --> 50
    bar [18, 25, 42, 31, 38]
    line [30, 30, 30, 30, 30]
```

### 30 · 桑基图

带子越宽，表示经过这条路径的访问越多。来自搜索和首页的 100 次访问汇入文章页，其中 65 次继续阅读，35 次退出。每行按“来源、去向、数量”填写。本站当前使用的 Mermaid 版本无法解析桑基图中的中文节点名，这里用英文短名。

```mermaid example
sankey-beta

Search,Article,60
Home,Article,40
Article,Read more,65
Article,Exit,35
```

### 31 · 矩形树图

沿用饼图中的 20 篇文章，再把每类文章细分到主题。缩进决定归属，最末级的数字决定面积。比如 10 篇教程中有 6 篇网络教程、4 篇数据库教程。

```mermaid example
treemap-beta
"教程"
    "网络": 6
    "数据库": 4
"案例"
    "排障": 4
    "性能": 2
"速查"
    "命令": 3
    "配置": 1
```

### 32 · 雷达图

对比两篇文章的写作侧重。`axis` 定义维度，`curve` 按相同顺序填入分数。这里每项满分都是 5 分。复用时先统一量纲，再比较同一条轴上的两个点。

```mermaid example
radar-beta
    axis intro["入门"], depth["原理"], demo["示例"]
    axis debug["排障"], lookup["速查"]
    curve guide["教程"]{5, 4, 5, 2, 2}
    curve manual["手册"]{2, 3, 3, 4, 5}
    graticule polygon
    min 0
    max 5
```

## 同一个账本的四种画法 {#ledger}

旅行结束后，账本主人邀请同行的朋友查看开支。朋友可以看账单，只有主人能改。假设朋友问：“我已经登录了，为什么还是改不了账单？”下面四张图分别解释身份、规则、执行过程和角色能做的事。

### 33 · C4 架构图 · 系统上下文 {#c4}

**谁负责确认身份，谁决定能不能改账？** 从中间的个人账本向两边看。左边是使用账本的人，右边是账本依赖的外部登录服务。登录服务确认来访者是谁，账本再根据这个人对当前账本的权限决定是否允许操作。

```mermaid example
---
config:
  c4:
    diagramMarginX: 8
    c4ShapeMargin: 36
    c4ShapePadding: 10
    width: 154
    messageFontSize: 14
---
C4Context
    Person(reader, "同行朋友", "接受了只读邀请")
    System(ledger, "个人账本", "管理账单和权限")
    System_Ext(identity, "统一登录服务", "确认访问者的身份")
    Rel(reader, ledger, "查账")
    Rel(ledger, identity, "登录")
    UpdateRelStyle(reader, ledger, $textColor="currentColor", $lineColor="currentColor", $offsetX="-10", $offsetY="-22")
    UpdateRelStyle(ledger, identity, $textColor="currentColor", $lineColor="currentColor", $offsetX="-10", $offsetY="-18")
    UpdateElementStyle(reader, $fontColor="#0d497a", $bgColor="#ddecff", $borderColor="#5096ff")
    UpdateElementStyle(ledger, $fontColor="#ffffff", $bgColor="#1466b3", $borderColor="#1466b3")
    UpdateElementStyle(identity, $fontColor="#27513f", $bgColor="#e3f4e7", $borderColor="#4bab83")
```

给新同事介绍系统边界时，用 `C4Context`。先写 `Person`、`System` 和 `System_Ext`，再用 `Rel` 标明关系。换了文字后，调整 `UpdateRelStyle` 的偏移量可以让标签避开箭头。要继续讲账本内部的接口服务和数据库如何连接，可以接着画[第 16 图](#_16-·-架构图)。

### 34 · 需求图 · 从只读规则到测试 {#requirement}

**怎样证明朋友真的改不了账？** 隐藏编辑按钮后，朋友仍可能直接向服务端发送修改请求。验收时，用同一位朋友的账号读取一笔账单，再尝试修改它。预期读取成功、修改被拒绝，重新读取时金额保持不变。

```mermaid example
requirementDiagram
    direction LR
    requirement "只读权限" {
        id: "R-01"
        text: "朋友可以查账，不能修改账单"
        risk: high
        verifymethod: test
    }
    element "账本权限检查" {
        type: "服务端模块"
    }
    element "只读账号读写测试" {
        type: "接口测试"
    }
    "账本权限检查" - satisfies -> "只读权限"
    "只读账号读写测试" - verifies -> "只读权限"
    style "只读权限" fill:#e4f0ff,stroke:#5294e2,color:#184c88
    style "账本权限检查" fill:#e3f4e7,stroke:#4bab83,color:#135d41
    style "只读账号读写测试" fill:#fff0d9,stroke:#e6a33d,color:#864800
```

评审需求时，从右侧的 `R-01` 反向追踪两条线。`satisfies` 指出哪个模块负责实现这条规则，`verifies` 指出哪项测试负责验证它。图中记录的是验证计划，测试结果要看实际执行记录。复用时，给中文名称加双引号，声明、连线和样式里的名称保持一致。

### 35 · 泳道图 · 从发出邀请到查账 {#swimlane}

**朋友打开邀请时，谁来检查权限？** 每一列代表一方。沿着箭头从主人读到朋友，再回到账本这一列。主人发出邀请后可能撤销分享，所以账本在朋友访问时还要检查当前权限。

```mermaid example
---
config:
  themeCSS: '.edgeLabel text { paint-order: stroke; stroke: var(--vp-c-bg-soft, #f6f8fb) !important; stroke-width: 6px !important; stroke-linejoin: round; }'
---
swimlane-beta TB
    subgraph owner [账本主人]
        invite[选择只读分享]
    end
    subgraph app [个人账本]
        save[保存权限并发出邀请]
        check{允许查看吗？}
        reject[拒绝访问]
        show[返回账单]
    end
    subgraph visitor [同行朋友]
        open[登录并打开账本]
        view[查看旅行开支]
    end
    invite --> save
    save --> open
    open --> check
    check -->|是| show
    check -->|否| reject
    show --> view
    style view fill:#e3f4e7,stroke:#42aa78,color:#145a3b
    style reject fill:#ffebe5,stroke:#dd816a,color:#983a28
    style check fill:#fff0d9,stroke:#dfa64b,color:#864800
```

用 `subgraph` 给每一方分配泳道，再把操作放进负责方的泳道里。跨列的箭头就是交接点。只想检查“是”和“否”分别通往哪里，可以简化成[流程图](#flow)。要看登录过程中每次请求携带了什么，可以改画[时序图](#sequence-auth)。

### 36 · UML 用例图 · 主人和朋友各能做什么 {#usecase}

**有哪些功能需要区分角色？** 沿着两个小人的连线看，双方都能查看账单。只有主人连到“邀请朋友”和“修改账单”。这张图适合在设计功能入口、讨论角色分工时使用。

```mermaid example
usecase-beta
    direction LR
    actor Owner("账本主人")
    actor Reader("同行朋友")
    systemBoundary "个人账本"
        Invite("邀请朋友")
        Edit("修改账单")
        Read("查看账单")
    end
    Owner --- Invite
    Owner --- Edit
    Owner --- Read
    Reader --- Read
    style Read fill:#e3f4e7,stroke:#42aa78,color:#145a3b
```

`actor` 声明角色，`systemBoundary` 框住系统提供的功能。连线表示角色参与某个用例，读图时不用按从上到下的顺序执行。

**试着改一处需求。** 如果朋友可以添加自己的开支，但仍不能改别人的账单，可以在用例图里增加“添加开支”，再回到[需求图](#requirement)修改只读规则，补上“新增成功”和“修改他人账单被拒绝”两项测试。这样就能分清功能入口和数据权限。

## 回看清单 {#checks}

调整主题时，先用这几张图检查最容易出现的问题，再对照旧文章里的图表。

| 回看位置 | 观察什么 |
| --- | --- |
| [02 授权时序](#sequence-auth) | 消息与箭头是否分开，色带上的文字在深色模式下能否辨认 |
| [09 一对多](#flow-colors) | 默认节点与手动配色能否共存，换行后文字是否仍居中 |
| [12 宽图](#flow-wide) | 手机能否看到最后一个节点，正文是否仍保持原宽度 |
| [系统与数据](#model) | 表格分隔线、关系端点、类成员和箭头是否完整 |
| [数据图](#charts) | 轴标签是否被裁掉，图例与颜色能否一一对应 |
| [33–36 账本分享](#ledger) | 深色模式下关系标签是否清晰，泳道分支有没有压住文字，角色连线能否分辨 |

本站在示例代码块开头写 `mermaid example`，从同一段内容生成图和可折叠的源码。文章正文只需要图时，写普通的 `mermaid` 即可。`example` 是本站的展示选项，复制出来的 Markdown 已经去掉它。

这些示例按 Mermaid 12.1.0 编写。其他 Markdown 工具内置的 Mermaid 版本可能不同，尤其要留意带 `-beta` 的图种。遇到异常，先用 [最小示例](./mermaid-diagrams-in-vitepress.md) 验证环境，再逐个加回分组、标签和样式。

## 语法参考

- [Mermaid 12 官方语法索引](https://mermaid.js.org/v12/intro/syntax-reference.html)
- [时序图的消息、分组与注释](https://mermaid.js.org/v12/syntax/sequenceDiagram.html)
- [流程图的节点、边与样式](https://mermaid.js.org/v12/syntax/flowchart.html)
- [C4 的系统边界与关系](https://mermaid.js.org/v12/syntax/c4.html)
- [需求图的元素与验证关系](https://mermaid.js.org/v12/syntax/requirementDiagram.html)
- [泳道图的职责划分](https://mermaid.js.org/v12/syntax/swimlanes.html)
- [用例图的角色与系统边界](https://mermaid.js.org/v12/syntax/usecase.html)
- [主题变量与配色](https://mermaid.js.org/v12/config/theming.html)
- [授权示例的协议背景 · RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636#section-4)
