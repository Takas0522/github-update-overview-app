---
description: "GitHub更新概要のスライド作成を一括実行するプロンプト。情報収集→マークダウン整理→PowerPoint生成を順次実行します"
agent: "orchestrator"
tools: [read, edit, search, execute, web, agent, todo]
---

GitHub更新情報の収集から PowerPoint スライド生成までの全工程を実行してください。

## 実行手順

1. **情報収集**: @researcher を呼び出し、GitHub関連の最新情報を収集する
2. **マークダウン生成**: @markdown-generator を呼び出し、`update-info.md` を作成・更新する
3. **スライド生成**: @pptx-generator を呼び出し、PowerPointスライドを作成する

各ステップの成功を確認してから次に進んでください。
失敗した場合は最大2回リトライし、それでも失敗する場合は報告して停止してください。
