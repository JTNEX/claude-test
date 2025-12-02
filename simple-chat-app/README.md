# Simple Chat App

リアルタイムチャットアプリケーション

## 技術スタック

### Backend
- Node.js 18+ with TypeScript
- Express.js - REST API
- Socket.IO Server - リアルタイム通信
- PostgreSQL 14+ - データベース
- Redis 7+ - キャッシュ、プレゼンス管理
- bcrypt - パスワードハッシュ化
- jsonwebtoken - JWT認証

### Frontend
- React 18+ with TypeScript
- Vite - ビルドツール
- Socket.IO Client - リアルタイム通信

## プロジェクト構造

```
simple-chat-app/
├── backend/           # バックエンドサーバー
│   ├── src/
│   │   ├── services/  # ビジネスロジック
│   │   ├── routes/    # REST APIルート
│   │   ├── handlers/  # Socket.IOイベントハンドラー
│   │   ├── middleware/# ミドルウェア
│   │   ├── types/     # TypeScript型定義
│   │   └── config/    # 設定ファイル
│   ├── package.json
│   └── tsconfig.json
└── frontend/          # フロントエンドアプリ
    ├── src/
    ├── package.json
    └── tsconfig.json
```

## セットアップ

### 必要な環境
- Node.js 18以上
- PostgreSQL 14以上
- Redis 7以上

### Backend

1. 環境変数の設定
```bash
cd backend
cp .env.example .env
# .envファイルを編集してデータベースとRedisの接続情報を設定
```

2. 依存関係のインストール
```bash
npm install
```

3. データベースのセットアップ
```bash
# PostgreSQLデータベースを作成
createdb simple_chat

# マイグレーション実行
npm run migrate
```

4. サーバー起動
```bash
npm run dev  # 開発モード
npm run build  # プロダクションビルド
npm start  # プロダクション実行
```

### Frontend

```bash
cd frontend
npm install
npm run dev  # 開発サーバー起動
npm run build  # プロダクションビルド
```

## 開発コマンド

### Backend
- `npm run dev` - 開発サーバー起動(ホットリロード)
- `npm run build` - TypeScriptビルド
- `npm run migrate` - データベースマイグレーション実行
- `npm run lint` - ESLint実行
- `npm run format` - Prettierでフォーマット
- `npm run type-check` - 型チェックのみ

### Frontend
- `npm run dev` - Vite開発サーバー
- `npm run build` - プロダクションビルド
- `npm run lint` - ESLint実行
- `npm run preview` - ビルド結果のプレビュー

## 機能

- ユーザー認証(登録/ログイン/ログアウト)
- チャットルーム作成・参加
- リアルタイムメッセージ送受信
- メッセージ履歴表示
- オンラインステータス表示
- レスポンシブデザイン

## ライセンス

ISC
