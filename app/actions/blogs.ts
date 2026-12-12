"use server"

import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { addBlog, likeBlog } from "../services/blogs"

export type BlogFormState = {
  errors: {
    title?: string
    author?: string
    url?: string
  }
  values?: {
    title: string
    author: string
    url: string
  }
  success?: boolean
}

const resolveLoggedInUserId = async (): Promise<number | undefined> => {
  const session = await auth()
  const user = session?.user
  if (!user) {
    return undefined
  }

  if (user.id) {
    const parsedId = Number(user.id)
    if (!Number.isNaN(parsedId)) {
      const byId = await db.query.users.findFirst({
        where: eq(users.id, parsedId),
      })
      if (byId) {
        return byId.id
      }
    }
  }

  const candidateUsername = user.email ?? user.name
  if (candidateUsername) {
    const byUsername = await db.query.users.findFirst({
      where: eq(users.username, candidateUsername),
    })
    if (byUsername) {
      return byUsername.id
    }
  }

  return undefined
}

export const createBlog = async (
  prevState: BlogFormState,
  formData: FormData,
): Promise<BlogFormState> => {
  const title = (formData.get("title") as string) ?? ""
  const author = (formData.get("author") as string) ?? ""
  const url = (formData.get("url") as string) ?? ""

  const errors: BlogFormState["errors"] = {}

  if (!title.trim() || title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters"
  }
  if (!author.trim() || author.trim().length < 5) {
    errors.author = "Author must be at least 5 characters"
  }
  if (!url.trim() || url.trim().length < 5) {
    errors.url = "URL must be at least 5 characters"
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { title, author, url }, success: false }
  }

  const rawLikes = formData.get("likes")
  const parsedLikes = rawLikes !== null ? Number.parseInt(String(rawLikes), 10) : 0
  const likes = Number.isNaN(parsedLikes) ? 0 : parsedLikes

  const userId = await resolveLoggedInUserId()
  await addBlog(title.trim(), author.trim(), url.trim(), likes, userId)

  revalidatePath("/blogs")
  revalidatePath("/users")
  return { errors: {}, success: true }
}

export const likeBlogAction = async (formData: FormData): Promise<void> => {
  const blogId = Number(formData.get("id"))
  if (Number.isNaN(blogId)) {
    return
  }

  await likeBlog(blogId)
  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/blogs")
}