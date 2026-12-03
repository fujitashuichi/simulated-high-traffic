import { defineConfig } from "prisma/config";

process.loadEnvFile('../../.env');
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  throw new Error("DATABASE_URL not fount.");
}

export default defineConfig({
  datasource: {
    url: DATABASE_URL,
  },
  schema: "./schema.prisma"
});
