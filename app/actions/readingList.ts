"use server"

import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { addToReadingList, markReadingListItemAsRead } from "../services/readingList"

const resolveLoggedInUserId = async (): Promise<number | null> => {
  const session = await auth()
  const user = session?.user
  if (!user) {
    return null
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
  if (!candidateUsername) {
    return null
  }

  const byUsername = await db.query.users.findFirst({
    where: eq(users.username, candidateUsername),
  })

  return byUsername?.id ?? null
}

export const addBlogToReadingListAction = async (
  formData: FormData,
): Promise<void> => {
  const blogId = Number(formData.get("blogId"))
  if (Number.isNaN(blogId)) {
    return
  }

  const userId = await resolveLoggedInUserId()
  if (!userId) {
    return
  }

  await addToReadingList(userId, blogId)
  revalidatePath(`/blogs/${blogId}`)
  revalidatePath("/me")
}

export const markAsReadAction = async (formData: FormData): Promise<void> => {
  const itemId = Number(formData.get("itemId"))
  if (Number.isNaN(itemId)) {
    return
  }

  const userId = await resolveLoggedInUserId()
  if (!userId) {
    return
  }

  await markReadingListItemAsRead(itemId, userId)
  revalidatePath("/me")
}