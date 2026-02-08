# ToDoアプリ プロジェクト説明

## 概要

Next.js + React + TypeScript で構築されたタスク管理アプリケーション。
フロントエンドとバックエンド（APIルート）の両方を Next.js 上で実装している。

---

## 使用技術

| カテゴリ | 技術 | バージョン |
|----------|------|-----------|
| フレームワーク | Next.js | 16.1.6 |
| UIライブラリ | React | 19.2.3 |
| 言語 | TypeScript | 5 |
| スタイリング | Tailwind CSS | 4 |
| リンター | ESLint | 9 |

---

## ディレクトリ構成

```
todo-app/
├── app/                        # Next.js App Router
│   ├── api/                    # バックエンドAPIルート
│   │   └── todos/
│   │       ├── route.ts        # GET（一覧取得）/ POST（新規作成）
│   │       └── [id]/
│   │           └── route.ts    # DELETE（削除）/ PATCH（更新）
│   ├── layout.tsx              # ルートレイアウト
│   ├── page.tsx                # メインページ（クライアントコンポーネント）
│   └── globals.css             # グローバルCSS（Tailwind設定含む）
├── components/                 # Reactコンポーネント
│   ├── Header.tsx              # ヘッダーコンポーネント
│   ├── TodoItem.tsx            # ToDo個別アイテムコンポーネント
│   └── TodoList.tsx            # ToDoリストコンテナコンポーネント
├── types/                      # TypeScript型定義
│   └── todo.ts                 # todo型の定義
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

---

## 各ファイルの役割

### 型定義

- **types/todo.ts** — `id`, `title`, `completed` を持つ `todo` 型を定義

### フロントエンド（コンポーネント）

- **app/page.tsx** — メインページ。ToDo一覧の取得・追加・削除・完了切替・タイトル編集の状態管理を行う
- **components/Header.tsx** — アプリ名と説明文を表示するヘッダー
- **components/TodoList.tsx** — `todos` 配列を受け取り、各 `TodoItem` をレンダリング
- **components/TodoItem.tsx** — 個別のToDoを表示。チェックボックス・ダブルクリック編集・削除ボタンを持つ

### バックエンド（APIルート）

- **app/api/todos/route.ts** — `GET`でToDo一覧を返却、`POST`で新規ToDoを作成（UUIDを自動付与）
- **app/api/todos/[id]/route.ts** — `DELETE`で指定IDのToDoを削除、`PATCH`で指定IDのToDoを更新

### レイアウト・スタイル

- **app/layout.tsx** — 全ページ共通のルートレイアウト（フォント設定・メタデータ）
- **app/globals.css** — Tailwind CSSの読み込みとダークモード対応のCSS変数を定義

---

## アプリの動作フロー

1. **初回表示** — `page.tsx` の `useEffect` で `/api/todos` にGETリクエストし、ToDo一覧を取得
2. **ToDo追加** — フォーム送信時に `/api/todos` にPOSTリクエストし、新しいToDoを作成
3. **ToDo表示** — `TodoList` → `TodoItem` の順でコンポーネントに渡してレンダリング
4. **完了切替** — チェックボックスクリックで `completed` を反転
5. **タイトル編集** — ダブルクリックで編集モードに入り、Enter で確定、Escape でキャンセル
6. **ToDo削除** — 削除ボタンクリックで `filter` により該当ToDoを除外

---

## NPMスクリプト

| コマンド | 説明 |
|----------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm start` | プロダクションサーバー起動 |
| `npm run lint` | ESLintによるコード検証 |

---

## 現時点での特徴と改善ポイント

### できていること
- コンポーネントの分離（Header / TodoList / TodoItem）
- TypeScriptによる型定義
- Next.js APIルートでのバックエンド実装
- Tailwind CSSによるレスポンシブデザイン
- クライアントサイドの状態管理（useState / useEffect）

### 今後の改善余地
- データはインメモリ保存のため、サーバー再起動でリセットされる
- ToDo追加後にUI側の状態が更新されていない（APIレスポンスを `setTodos` に反映していない）
- 削除・編集・完了切替がフロントのみで、APIへの永続化が未実装
- エラーハンドリングやローディング表示がない
- データベース連携が未実装
