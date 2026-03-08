# GitHub Update Overview App ワークスペース設定

このプロジェクトはGitHub関連の更新情報を自動収集し、PowerPointスライドを生成するカスタムエージェントシステムです。

## プロジェクト構造

- `temp/` - 収集したRawデータの一時格納場所。JSONファイルが配置される
- `output/` - 生成されたPowerPointファイルの出力先
- `templates/` - dotnet-scriptテンプレート
- `update-info.md` - 整理された更新情報のマスターファイル

## 規約

- 日本語で応答する
- 日付形式は `YYYY-MM-DD` を使用する
- `update-info.md` のフォーマットは `update-info.template.md` に従う
- PowerPoint生成は必ず `templates/generate-pptx.csx` を使用して `dotnet script` で実行する
