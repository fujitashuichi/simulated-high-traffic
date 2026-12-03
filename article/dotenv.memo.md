# .env

prisma7では、`prisma.config.ts`の方でdatasourceを設定します。
スキーマの場所も明記しておきます。

```ts
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  datasource: {
    url: env("DATABASE_URL"),
  },
  schema: "./schema.prisma"
});
```

> dotenvを使うには、インストールが必要になります。
>
> ```sh
> pnpm install dotenv
> ```
