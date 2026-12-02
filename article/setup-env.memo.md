# 開発環境のセットアップ

```sh
pnpm init
pnpm create vite@latest apps/frontend -- --template react-ts
```

```sh
cd ./apps
mkdir backend
cd ./backend

pnpm init
pnpm install express
pnpm install -D typescript @types/node @types/express tsx
pnpm approve-builds # esbuildでビルド
pnpm tsc --init
```

```sh
pnpm install -D prisma 
# DB選定やスキーマ定義は後から考えていきます
```
