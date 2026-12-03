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

prismaは、安定感のあるv7にします。

```sh
pnpm install -D prisma@7 @prisma/prisma7@7
```

DBスキーマはAIに投げ、後から手を入れていきます。
学習テーマに合わせて、あえて悪い書き方になるようにしています。

```prisma
// ※ Before（ボトルネック再現）用にあえてインデックスや一意制約を絞った状態から始め、
//    対策フェーズで @@index / @@unique を追加して比較する想定です。

datasource db {
  provider = "postgresql"
}


model Item {
  id        Int           @id @default(autoincrement())
  title     String
  category  String        // 絞り込み検証用（後から @@index([category, createdAt]) を追加して比較）
  status    String        @default("ACTIVE")
  score     Int           @default(0) // ソート・CPU側での集計負荷検証用
  body      String        // ペイロードサイズ増・JSONシリアライズ負荷用
  createdAt DateTime      @default(now())
  comments  ItemComment[]
}

model ItemComment {
  id         Int      @id @default(autoincrement())
  itemId     Int
  authorName String
  content    String
  createdAt  DateTime @default(now())
  item       Item     @relation(fields: [itemId], references: [id], onDelete: Cascade)

  @@index([itemId])
}

model TicketEvent {
  id             Int           @id @default(autoincrement())
  title          String
  totalStock     Int           // 初期枠数（整合性チェック・リセット用）
  remainingStock Int           // 残り枠数
  version        Int           @default(0) // 楽観ロック検証用
  updatedAt      DateTime      @updatedAt
  claims         TicketClaim[]
}

model TicketClaim {
  id          Int         @id @default(autoincrement())
  eventId     Int
  claimantKey String      // ダミー識別子（k6のVU番号など）
  createdAt   DateTime    @default(now())
  event       TicketEvent @relation(fields: [eventId], references: [id], onDelete: Cascade)

  @@index([eventId])
  // 重複発券防止の実験時に追加: @@unique([eventId, claimantKey])
}

model EventLog {
  id        Int      @id @default(autoincrement())
  eventType String
  path      String
  payload   String   // SQLite / PostgreSQL どちらでも扱いやすいよう String（JSON文字列等）
  createdAt DateTime @default(now())
}
```

## DATABASE_URL

`prisma/config`の`env()`が効かないという問題があり、汚くなりますが直接パス解決する形にしました。

```ts
import path from "node:path";
import { defineConfig } from "prisma/config";

const envFile = path.resolve(import.meta.dirname, "../../../.env");
process.loadEnvFile(envFile);

const DB_URL = process.env.DB_URL;

if (!DB_URL) {
  throw new Error("DATABASE_URL not fount.");
}

export default defineConfig({
  datasource: {
    url: DB_URL,
  },
  schema: "./schema.prisma"
});
```
