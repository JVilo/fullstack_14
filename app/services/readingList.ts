import { and, eq } from "drizzle-orm"
import { db } from "@/db"
import { blogs, readingList } from "@/db/schema"

export const addToReadingList = async (userId: number, blogId: number) => {
  const existing = await db.query.readingList.findFirst({
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  })

  if (existing) {
    return existing
  }

  const [created] = await db
    .insert(readingList)
    .values({
      userId,
      blogId,
      read: false,
    })
    .returning()

  return created
}

export const isBlogInReadingList = async (userId: number, blogId: number) => {
  const existing = await db.query.readingList.findFirst({
    where: and(eq(readingList.userId, userId), eq(readingList.blogId, blogId)),
  })

  return Boolean(existing)
}

export const getReadingListForUser = async (userId: number) => {
  const rows = await db
    .select({
      id: readingList.id,
      read: readingList.read,
      blogId: blogs.id,
      title: blogs.title,
      author: blogs.author,
      url: blogs.url,
    })
    .from(readingList)
    .innerJoin(blogs, eq(readingList.blogId, blogs.id))
    .where(eq(readingList.userId, userId))

  return rows
}

export const markReadingListItemAsRead = async (
  itemId: number,
  userId: number,
) => {
  await db
    .update(readingList)
    .set({ read: true })
    .where(and(eq(readingList.id, itemId), eq(readingList.userId, userId)))
}