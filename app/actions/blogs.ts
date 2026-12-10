"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, likeBlog } from "../services/blogs"

export const createBlog = async (
  prevState: { error: string },
  formData: FormData,
) => {
  const title = String(formData.get("title") ?? "").trim()
  if (!title || title.length < 5) {
    return { error: "Title must be at least 5 characters long" }
  }
  const author = String(formData.get("author") ?? "").trim()
  if (!author || author.length < 5) {
    return { error: "Author must be at least 5 characters long" }
  }
  const url = String(formData.get("url") ?? "").trim()
  if (!url || url.length < 5) {
    return { error: "URL must be at least 5 characters long" }
  }
  const rawLikes = formData.get("likes")
  const parsedLikes = rawLikes !== null ? Number.parseInt(String(rawLikes), 10) : 0
  const likes = Number.isNaN(parsedLikes) ? 0 : parsedLikes

  await addBlog(title, author, url, likes)
  revalidatePath("/blogs")
  redirect("/blogs")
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