"use server"

import { revalidatePath } from "next/cache"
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

  await addBlog(title.trim(), author.trim(), url.trim(), likes)
  revalidatePath("/blogs")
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