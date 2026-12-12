import { NextResponse } from "next/server"
import { db } from "@/db"
import { blogs, readingList, users } from "@/db/schema"

const forbiddenInProduction = () => {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    )
  }
  return null
}

export const DELETE = async () => {
  const blocked = forbiddenInProduction()
  if (blocked) {
    return blocked
  }

  try {
    await db.delete(readingList)
    await db.delete(blogs)
    await db.delete(users)

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Failed to reset database:", error)
    return NextResponse.json(
      { error: "Failed to reset database" },
      { status: 500 },
    )
  }
}