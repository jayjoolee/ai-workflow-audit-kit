# AI Workflow Audit Kit

[English](../../README.md) · [한국어](README_KO.md) · [日本語](README_JA.md) · [简体中文](README_ZH-CN.md)

**複雑なエンタープライズ業務を、安全なAIパイロット、責任あるナレッジ取得境界、測定可能な価値指標に変換するための公開用キットです。**

このリポジトリは、実在の企業、顧客、従業員データを含みません。サンプルはすべて合成データです。

## 概要

AI Workflow Audit Kitは、人を複製するためのツールではありません。業務プロセスを診断し、AIが支援できるステップと、人間が責任を持ち続けるべきステップを分けるためのツールです。

## なぜ必要か

エンタープライズAI導入では、「AIで何が作れるか」より先に、次の問いが必要です。

- どの業務ステップから変えるべきか。
- どこに人間の判断と承認が必要か。
- どの入力データが機密性を持つか。
- パイロットの成功をどう測るか。
- 業務知識の取得は、チームのプロセスなのか、個人の模倣なのか。

このキットは、その議論を構造化します。

## 使い方

```bash
npm install
npm run audit
npm run eval
```

生成されるもの:

- `examples/sample-audit.md`
- `examples/sample-audit.json`

現在の合成eval fixture:

```text
20/20 synthetic cases pass
7/7 safety-critical cases pass
```

## 生成物

- Workflow Map
- AI Use-Case Candidates
- Risks and Guardrails
- Responsible Skill Capture Protocol
- Contextual Eval Package
- KPI Recommendations
- Adoption Roadmap

## colleague-skillとの違い

`colleague-skill`系のプロジェクトは、人の作業履歴、判断パターン、話し方、personaをskillとして再現する方向に近いです。

このキットは別の立場を取ります。

> 人を複製しない。業務を診断する。承認されたプロセス知識だけを扱う。evalで検証してから拡張する。

つまり、個人の代替エンジンではなく、エンタープライズAI導入の診断キットです。

## 想定ユーザー

- AI Success / AI Deploymentチーム
- 業務改革、HR、オペレーション担当者
- セキュリティ、プライバシー、法務パートナー
- AIパイロットを準備する事業責任者
- エンタープライズAI導入のポートフォリオを評価する人

## 基本原則

- 実データを公開リポジトリに入れない。
- 個人の口調、性格、私的な会話スタイルを複製しない。
- 承認されたチームプロセスと役割能力だけを構造化する。
- 高い判断責任や機密データを含むステップには、人間のレビューを残す。
- 使用量ではなく、cycle time、品質、adoption depth、stakeholder usefulnessを測る。

## 関連ドキュメント

- [Methodology](../methodology.md)
- [Responsible Skill Capture Protocol](../responsible-skill-capture.md)
- [Contextual Eval Package](../eval-package.md)
