# 計算JAWS（ケイサンジョーズ）

税金・転職手取り・法人DXの無料計算ツール集です（画面はReaddyで作成）。

- 公開URL: https://nagoya894jin.github.io/keisan-jaws/ （税金 `/tax/`、転職 `/salary/`、法人DX `/dx/`、ふるさと納税 `/furusato/`、医療費控除 `/medical/`）
- **リンクや紹介文の差し替え: `config.js` だけを編集**
- 計算ロジック: `src/utils/tax.ts`、ふるさと納税と医療費控除は `src/utils/deduction.ts`（確認は `npm test`）
- 公開: `main` を更新すると自動で反映（Settings → Pages → Source は「GitHub Actions」）

注意: Readdyからもう一度このリポジトリへ書き出すと、計算ロジックや設定が古い内容に戻る可能性があります。

## お問い合わせフォーム
`config.js` の `contactFormId` に、FormSubmit から届く文字列を入れるとメールで届きます（空の間は Readdy の受付に送信）。
文字列は、公開サイトの `/form-setup.html` で受け取るアドレスを入力し、届いた確認メールを承認すると発行されます。
