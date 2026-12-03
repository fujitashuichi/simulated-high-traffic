# .env

prisma7では、`prisma.config.ts`の方でdatasourceを設定します。

```ts
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  datasource: {
    url: env("DATABASE_URL"),
  },
});
```

> dotenvを使うには、インストールが必要になります。
>
> ```sh
> pnpm install dotenv
> ```
