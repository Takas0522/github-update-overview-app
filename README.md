# GitHub Update Overview App

GitHub関連の更新情報を収集し、整理されたマークダウンとPowerPointスライドを自動生成するツールです。

## 構成

```
.github/
  agents/
    orchestrator.agent.md    # 全体のオーケストレーション
    researcher.agent.md      # 情報収集エージェント
    markdown-generator.agent.md  # マークダウン生成エージェント
    pptx-generator.agent.md  # PowerPointスライド生成エージェント
  prompts/
    update-overview.prompt.md  # ワンショット実行用プロンプト
templates/
  generate-pptx.csx          # PowerPoint生成用 dotnet-script
temp/                         # 収集したRawデータ（一時ファイル）
output/                       # 生成されたPPTXファイル
update-info.md                # 整理された更新情報（マスターデータ）
update-info.template.md       # フォーマットテンプレート
```

## 使い方

### VS Code Copilot Chat から実行

1. Chat で `/update-overview` プロンプトを実行
2. または `@orchestrator` エージェントに直接指示

### GitHub Copilot CLI から実行（ワンショット）

```bash
# 全体を一括実行
gh copilot -p "update-overview プロンプトを実行してください"

# 個別ステップの実行
gh copilot -p "@researcher 直近3か月のGitHub更新情報を収集してください"
gh copilot -p "@markdown-generator temp/のRawデータからupdate-info.mdを生成してください"
gh copilot -p "@pptx-generator update-info.mdからPowerPointを生成してください"
```

## 前提条件

- GitHub Copilot (VS Code拡張 or CLI)
- dotnet-script (`dotnet tool install -g dotnet-script`)
- .NET SDK 8.0+

## エージェント構成

| エージェント | 役割 | 使用ツール |
|-------------|------|-----------|
| orchestrator | 全体制御・エラーハンドリング | read, edit, search, execute, web, agent, todo |
| researcher | GitHub情報の収集 | web, read, edit, search |
| markdown-generator | update-info.md の生成・更新 | read, edit, search, web |
| pptx-generator | PowerPointスライドの生成 | read, edit, search, execute |

## スライドの仕様

- **レイアウト**: ワイド 16:9
- **テーマ**: ダークモード（背景: #1E1E1E）
- **影響度大**: 1エントリ1スライド（詳細表示）
- **影響度中・小**: 4エントリずつまとめスライド（短縮表示）
