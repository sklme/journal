---
title: 工程基础
description: 查阅包版本与发布、Node.js、RPC 并发、云服务与文档工程。
---

# 工程基础

查阅包版本与发布、Node.js、RPC 并发、云服务与文档工程。

## 推荐阅读路线

先沿 Node.js 到 NestJS 理解调用与对象组装；请求上下文系列从 HTTP 到 RPC 顺序阅读；包发布用于工具选型；云服务先理解身份与权限；文档工程用于维护知识站。

## 包版本与发布 {#package-releases}

理解变更记录、版本计算与分发的职责，选择可评审、可验证的发布流程。

<TopicArticles topic="engineering-foundations" section="package-releases" />

## Node.js 与框架原理 {#node-frameworks}

从“Express 不也在调用回调吗”开始，逐步拆解参数提取、装饰器与依赖注入。

<TopicArticles topic="engineering-foundations" section="node-frameworks" />

## Node.js 异步上下文与 RPC 并发 {#async-context-rpc}

从状态传播到共享对象竞争、锁与子上下文，通过实验理解并发隔离。

<TopicArticles topic="engineering-foundations" section="async-context-rpc" />

## HTTP 压缩与请求解析 {#http-compression}

先区分代理两侧的编码职责，再检查 Node 请求解析器的默认行为与控制位置。

<TopicArticles topic="engineering-foundations" section="http-compression" />

## Node.js 原生交互与运行时安全 {#native-interop}

理解 Node-API、FFI 与原生调用的线程、内存和分发边界，再通过安全更新案例分析自动解压、TLS 身份校验和证书信任。

<TopicArticles topic="engineering-foundations" section="native-interop" />

## 云身份、存储与 CDN {#cloud-services}

先从 HMAC 理解共享密钥与请求认证，再学习临时凭证、角色、对象存储和回源权限。

<TopicArticles topic="engineering-foundations" section="cloud-services" />

## 文档工程 {#documentation}

建设可维护的知识站，并用 Mermaid 表达流程、时序和关系。

<TopicArticles topic="engineering-foundations" section="documentation" />

[浏览全部主题](/knowledge/) · [按收录时间查找](/log/)
