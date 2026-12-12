import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { db } from "@/db"
import { users } from "@/db/schema"

const forbiddenInProduction = () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }
  return null
}

export const POST = async (request: Request) => {
  const blocked = forbiddenInProduction()
  if (blocked) {
    return blocked
  }

  try {
    const body = await request.json()
    const username =
      typeof body?.username === "string" ? body.username.trim() : ""
    const name = typeof body?.name === "string" ? body.name.trim() : ""
    const password = typeof body?.password === "string" ? body.password : ""

    if (!username || !name || !password) {
      return NextResponse.json(
        { error: "username, name, and password are required" },
        { status: 400 },
      )
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const [created] = await db
      .insert(users)
      .values({
        username,
        name,
        passwordHash,
      })
      .returning({
        id: users.id,
        username: users.username,
        name: users.name,
      })

    return NextResponse.json(created, { status: 201 })
  } catch (error) {
    console.error("Failed to create test user:", error)
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 },
    )
  }
}