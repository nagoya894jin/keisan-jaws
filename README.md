# 計算JAWS（ケイサンジョーズ）

税金・転職手取り・法人DXの無料計算ツール集です（画面はReaddyで作成）。

- 公開URL: https://nagoya894jin.github.io/keisan-jaws/ （税金 `/tax/`、転職 `/salary/`、法人DX `/dx/`）
- **リンクや紹介文の差し替え: `config.js` だけを編集**
- 計算ロジック: `src/utils/tax.ts`（確認は `npm test`）
- 公開: `main` を更新すると自動で反映（Settings → Pages → Source は「GitHub Actions」）

注意: Readdyからもう一度このリポジトリへ書き出すと、計算ロジックや設定が古い内容に戻る可能性があります。
