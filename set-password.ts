import { config } from "dotenv"
config({ path: ".env.local", override: true })
import bcrypt from "bcryptjs"
import {eq, sql} from "drizzle-orm"

async function setPassword(username: string, password: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set after loading .env.local")
  }

  console.log("DB host:", new URL(process.env.DATABASE_URL).host)

  const { db } = await import("./db")
  const { users } = await import("./db/schema")

  const existingUsers = await db
    .select({ id: users.id, username: users.username })
    .from(users)
  console.log("Users in DB:", existingUsers)

  const cleanUsername = username.trim()
  const hash = await bcrypt.hash(password, 10)

  const updated = await db
    .update(users)
    .set({ username: cleanUsername, passwordHash: hash })
    .where(sql`trim(${users.username}) = ${cleanUsername}`)
    .returning({ id: users.id, username: users.username })

  if (updated.length > 0) {
    console.log(`Password set for user: ${username}`)
  } else {
    console.log(`No user found with username: ${username}`)
  }
}

const username = process.argv[2]
const password = process.argv[3]

if (!username || !password) {
  console.log("Usage: npx tsx set-password.ts <username> <password>")
  process.exit(1)
}

setPassword(username, password).then(() => process.exit(0))