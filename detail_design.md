Summary:
投資意思決定分析SPAアプリの実装のため、direction_for_planner.mdの計画に基づき、coderエージェントへの設計書を作成します。

Plan:
- direction_for_planner.mdの内容を基に、30_coder.mdへの実装指示を具体化する。
- 00_orchestrator.mdで指定された出力形式（Summary, Plan, Next Handoff, Local Commands）に従い、設計書を整形する。
- Next Handoffセクションには、30_coder.mdが期待する実装方針やルールを含める。

Next Handoff:
**Target Agent:** 30_coder.md

**Objective:**
`direction_for_planner.md`で計画された個人向け投資意思決定ログ＆検証SPAアプリケーションを、最小差分で実装し、ローカルで動作確認可能な状態にしてください。

**Context/Input:**
*   `direction.md`: 全体的なプロジェクトの方向性（現時点では内容が空ですが、将来的な拡張のための参照元です。）
*   `direction_for_planner.md`: アプリケーションのコンセプト、全体像、主要ユースケース、技術スタック、画面構成（SPAルーティング）を含む詳細な計画書です。

**Implementation Policy (実装方針):**
`direction_for_planner.md`の「Specific Requirements for Planner」と「rough_design.md」の内容に基づき、以下の点を考慮して実装を進めてください。

1.  **プロジェクト初期設定:**
    *   ViteとReact (TypeScript) を使用してプロジェクトを初期化してください。
    *   `package.json`に必要な依存関係（`react-router-dom`、`dayjs` (任意) など）を追加し、インストールしてください。
2.  **ルーティング実装:**
    *   `react-router-dom`を使用して、以下のSPAルーティングを実装してください。
        *   `/` (ルート: `/records`へリダイレクト)
        *   `/records` (記録一覧)
        *   `/records/new` (新規記録入力)
        *   `/records/:id` (記録詳細・比較)
3.  **主要コンポーネントの実装:**
    *   **記録入力コンポーネント:**
        *   売買記録（日付、銘柄名、数量、価格、判断理由など）を入力できるフォームを作成してください。
        *   入力データのバリデーションを含めてください。
    *   **記録一覧コンポーネント:**
        *   LocalStorageに保存された記録を銘柄単位で一覧表示する機能。
        *   各記録を選択できるUIを考慮してください。
    *   **記録詳細・比較コンポーネント:**
        *   選択された記録の詳細を表示する機能。
        *   任意の BUY / SELL レコードを選択し、損益を算出・表示できる機能。
        *   判断理由を読み返せる表示領域。
4.  **状態管理:**
    *   アプリケーションの状態管理には`useState`または`useReducer`を使用し、Reduxなどの外部ライブラリは使用しないでください。
    *   LocalStorageへのデータの保存、読み込み、更新、削除を管理するロジックを含めてください。
5.  **データ永続化:**
    *   すべてのアプリケーションデータはブラウザのLocalStorageにJSON形式で保存し、アプリケーション起動時にLocalStorageから読み込むように実装してください。
6.  **スタイリング:**
    *   素のCSSまたはCSS Modulesを使用して、シンプルなUIを実装してください。

**Rules (ルール):**
`30_coder.md`に記載されている以下のルールを厳守してください。
*   余計な整形・大規模リネーム禁止
*   入力検証・例外処理・ログ方針を明示
*   機密情報（トークン/PII）を出力・ログに含めない

Local Commands:
```bash
# プロジェクトのセットアップ
npm create vite@latest my-investment-app -- --template react-ts
cd my-investment-app
npm install

# 開発サーバーの起動
npm run dev
```