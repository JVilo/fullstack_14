"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useNotification } from "../components/NotificationContext"

const inputClass =
  "mt-1.5 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:outline-none"

export default function LoginPage() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("Logged in successfully")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="text-2xl font-bold tracking-tight mb-5">Login</h2>
        {error && (
          <p
            data-testid="error-message"
            className="mb-4 rounded-md border border-red-500/50 bg-red-950/60 px-3 py-2 text-sm text-red-300"
          >
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-200">
              Username
              <input type="text" name="username" required className={inputClass} />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-200">
              Password
              <input type="password" name="password" required className={inputClass} />
            </label>
          </div>
          <button
            type="submit"
            data-testid="login-button"
            className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}