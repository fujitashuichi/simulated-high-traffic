import path from "node:path";
import { defineConfig } from "prisma/config";

const envFile = path.resolve(import.meta.dirname, "../../../.env");
process.loadEnvFile(envFile);

const DB_URL = process.env.DB_URL;

if (!DB_URL) {
  throw new Error("DB_URL not fount.");
}

export default defineConfig({
  datasource: {
    url: DB_URL,
  },
  schema: "./schema.prisma"
});
