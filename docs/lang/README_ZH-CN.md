# AI Workflow Audit Kit

[English](../../README.md) · [한국어](README_KO.md) · [日本語](README_JA.md) · [简体中文](README_ZH-CN.md)

**把复杂的企业工作流转化为安全的 AI 试点、负责任的知识捕获边界，以及可衡量的业务价值证据。**

本仓库不包含真实公司、客户或员工数据。所有示例均为合成数据。

## 一句话说明

AI Workflow Audit Kit 不是用来复制某个员工的工具。它用于诊断工作流，区分哪些步骤适合 AI 辅助，哪些步骤必须保留人的判断、审批和责任。

## 为什么需要它

企业导入 AI 时，真正困难的问题通常不是“模型能不能做”，而是：

- 应该先改变哪个工作步骤？
- 哪些环节必须保留人类判断？
- 哪些数据具有敏感性？
- 试点成功应该如何衡量？
- 工作知识捕获的边界在哪里，什么时候会变成对个人的复制？

这个工具把这些问题变成可讨论、可审查、可评估的结构。

## 快速开始

```bash
npm install
npm run audit
npm run eval
```

输出：

- `examples/sample-audit.md`
- `examples/sample-audit.json`

当前合成 eval fixture：

```text
20/20 synthetic cases pass
7/7 safety-critical cases pass
```

## 生成内容

- Workflow Map
- AI Use-Case Candidates
- Risks and Guardrails
- Responsible Skill Capture Protocol
- Contextual Eval Package
- KPI Recommendations
- Adoption Roadmap

## 与 colleague-skill 的区别

`colleague-skill` 类项目更接近于把一个人的工作痕迹、判断方式、表达风格或 persona 转化为 skill。

本项目选择另一条路线：

> 不复制人。先诊断工作流。只捕获经过批准的流程知识。通过 eval 验证后再扩展。

因此，它不是员工替代引擎，而是企业 AI 导入前的工作流诊断与治理工具。

## 适合谁使用

- AI Success / AI Deployment 团队
- 企业 AI 转型负责人
- HR、运营、流程改进团队
- 安全、隐私、法务合作方
- 正在准备 AI 试点的业务负责人
- 评估 enterprise AI / workflow transformation 作品集的人

## 基本原则

- 不在公开仓库中放入真实企业数据。
- 不复制个人语气、性格或私人沟通风格。
- 只结构化经过批准的团队流程和角色能力。
- 对高判断责任或敏感数据步骤保留人工审核。
- 衡量业务价值，而不仅仅是使用次数。

## 相关文档

- [Methodology](../methodology.md)
- [Responsible Skill Capture Protocol](../responsible-skill-capture.md)
- [Contextual Eval Package](../eval-package.md)
