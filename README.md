# 心理頭脳最強決定戦（第1ゲーム『ウイルス』）

## 公開手順
1. GitHubで新しいリポジトリを作り、「uploading an existing file」からこのフォルダの中身をすべてドラッグして Commit。
2. Renderで New > Web Service を選び、そのリポジトリを接続。
3. Build Command: `npm install` / Start Command: `npm start` / Plan: Free → 作成。
4. 発行された https のURLを8人で開く（マイクを許可）。

## テスト
Renderの Environment に `MIN_PLAYERS=2`、`DAY_MS=60000` を追加すると、少人数・1日1分で試せます。試した後は削除してください。

## 注意
- 無料プランはしばらく使わないと停止し、最初の表示に時間がかかります。再起動すると部屋とメダルは消えます。
- 回線によっては声がつながりません（TURNサーバーが必要）。
