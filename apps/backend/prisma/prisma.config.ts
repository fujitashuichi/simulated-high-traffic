import path from "node:path";
import { defineConfig } from "prisma/config";

const envFile = path.resolve(import.meta.dirname, "../../../.env");
process.loadEnvFile(envFile);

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
