import fs from "node:fs"
import { defineConfig } from "drizzle-kit"
import * as dotenv from "dotenv"

const envFile =
  process.env.NODE_ENV === "test" || (!fs.existsSync(".env.local") && fs.existsSync(".env.test"))
    ? ".env.test"
    : ".env.local"

dotenv.config({ path: envFile, override: true })

export default defineConfig({
  schema: "./db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
})