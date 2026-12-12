import { Suspense } from "react"
import { redirect } from "next/navigation"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import { generateApiToken } from "../actions/users"

const MeContent = async () => {
  const session = await auth()
  if (!session?.user) {
    redirect("/login")
  }

  const user = session.user.id
    ? await db.query.users.findFirst({
        where: eq(users.id, Number(session.user.id)),
      })
    : await db.query.users.findFirst({
        where: eq(users.username, session.user.email ?? session.user.name ?? ""),
      })

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-3">My Profile</h2>
          <p className="text-sm text-neutral-300">
            <span className="font-semibold text-neutral-100">Name:</span>{" "}
            {user.name}
          </p>
          <p className="text-sm text-neutral-300 mt-1">
            <span className="font-semibold text-neutral-100">Username:</span>{" "}
            {user.username}
          </p>
        </div>

        <div className="border-t border-neutral-800 pt-5 space-y-3">
          <h3 className="text-lg font-semibold">API Token</h3>

          {user.token ? (
            <div className="space-y-1">
              <p className="text-xs text-neutral-400">Current token:</p>
              <div className="rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 font-mono text-sm text-neutral-100 break-all">
                {user.token}
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-400">
              No API token has been generated yet.
            </p>
          )}

          <form action={generateApiToken} className="pt-1">
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Generate New Token
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function MePage() {
  return (
    <Suspense
      fallback={
        <p className="max-w-2xl mx-auto px-4 py-8 text-neutral-400">
          Loading profile...
        </p>
      }
    >
      <MeContent />
    </Suspense>
  )
}