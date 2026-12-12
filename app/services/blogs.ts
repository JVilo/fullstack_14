import { eq, sql } from "drizzle-orm"
import { db } from "@/db"
import { blogs, users } from "@/db/schema"
import { addToReadingList } from "./readingList"

export const getBlogs = async () => {
  return db.query.blogs.findMany()
}

export const getBlogById = async (id: number) => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  })
}

export const likeBlog = async (id: number) => {
  const blog = await getBlogById(id)
  if (blog) {
    await db
      .update(blogs)
      .set({ likes: blog.likes + 1 })
      .where(eq(blogs.id, id))
  }
}

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  likes: number = 0,
  userId?: number,
) => {
  let resolvedUserId = userId

  if (!resolvedUserId) {
    const fallbackUser = await db.query.users.findFirst({
      orderBy: sql`RANDOM()`,
    })

    if (!fallbackUser) {
      throw new Error("No user found to associate with the new blog")
    }

    resolvedUserId = fallbackUser.id
  }

  const [created] = await db
    .insert(blogs)
    .values({
      title,
      author,
      url,
      likes,
      userId: resolvedUserId,
    })
    .returning()

  if (created) {
    await addToReadingList(resolvedUserId, created.id)
  }

  return created
}

export const searchBlogs = async (query: string) => {
  const normalized = query.trim().toLowerCase()
  const allBlogs = await getBlogs()
  if (!normalized) {
    return allBlogs
  }
  return allBlogs.filter((blog) =>
    blog.title.toLowerCase().includes(normalized)
  )
}