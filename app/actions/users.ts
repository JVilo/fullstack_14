"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { db } from "@/db"
import { users } from "@/db/schema"
import {auth} from "@/auth";
import {randomUUID} from "node:crypto";
import {revalidatePath} from "next/cache";

export type RegisterFormState = {
  errors: {
    username?: string
    name?: string
    password?: string
    passwordConfirm?: string
  }
  values?: {
    username: string
    name: string
  }
}

export const registerUser = async (
  prevState: RegisterFormState,
  formData: FormData,
): Promise<RegisterFormState> => {
  const username = String(formData.get("username") ?? "").trim()
  const name = String(formData.get("name") ?? "").trim()
  const password = String(formData.get("password") ?? "")
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "")

  const errors: RegisterFormState["errors"] = {}

  if (!username || username.length < 4) {
    errors.username = "Username must be at least 4 characters long"
  }

  if (!name) {
    errors.name = "Name is required"
  }

  if (!password || password.length < 4) {
    errors.password = "Password must be at least 4 characters long"
  }

  if (password !== passwordConfirm) {
    errors.passwordConfirm = "Passwords do not match"
  }

  if (Object.keys(errors).length === 0) {
    const existingUser = await db.query.users.findFirst({
      where: eq(users.username, username),
    })

    if (existingUser) {
      errors.username = "Username is already taken"
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, values: { username, name } }
  }

  const passwordHash = await bcrypt.hash(password, 10)

  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}

export const generateApiToken = async (): Promise<void> => {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  const newToken = randomUUID()

  if (session.user.id) {
    await db
      .update(users)
      .set({ token: newToken })
      .where(eq(users.id, Number(session.user.id)))
  } else if (session.user.name || session.user.email) {
    const identifier = session.user.email ?? session.user.name!
    await db
      .update(users)
      .set({ token: newToken })
      .where(eq(users.username, identifier))
  }

  revalidatePath("/me")
}