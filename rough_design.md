# 個人向け「投資意思決定ログ × 検証」SPA  
React + Vite / LocalStorage / SPA

---

## 1. コンセプト（Why）

- 投資判断を「結果」ではなく「判断プロセス」で振り返るための個人向けSPA
- 売買を単発ではなく「BUY ⇔ SELL のペア」で検証できる
- 認証・DBなし、LocalStorage完結
- フロントエンド学習（状態管理・ルーティング・派生計算）を主目的とする

---

## 2. 全体像（What）

### アプリ概要
- 投資の売買記録を保存・閲覧・比較するSPA
- 個人利用前提（1ユーザー）
- PCブラウザ利用想定

### 主要ユースケース
1. 売買記録を入力・保存する
2. 銘柄単位で履歴を一覧表示する
3. 任意の BUY / SELL レコードを選択して損益を算出する
4. 判断理由を後から読み返す

---

## 3. 技術スタック（How）

### フロントエンド
- React 18
- Vite
- TypeScript（必須）

### ライブラリ
- react-router-dom（SPAルーティング）
- dayjs（任意：日付整形）

### 状態管理
- useState / useReducer（Redux等は使用しない）

### 永続化
- LocalStorage（JSON）

### スタイリング
- 素のCSS または CSS Modules

---

## 4. 画面構成（SPA ルーティング）

```txt
/
├─ /records        … 記録一覧
├─ /records/new    … 新規記録入力
└─ /records/:id    … 記録詳細・比較
