import { sql } from "drizzle-orm"
import { db } from "@/db"
import { users } from "@/db/schema"

export const getUsers = async () => {
  return db.query.users.findMany()
}

export const getUserByUsernameWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: sql`btrim(${users.username}, ${" \t\n\r\f\v"}) = ${username.trim()}`,
    with: {
      blogs: true,
    },
  })
}