import { Suspense } from "react"
import { connection } from "next/server"
import Link from "next/link"
import { redirect } from "next/navigation"
import { getCurrentUser } from "../services/session"
import { getReadingListForUser } from "../services/readingList"
import { generateApiToken } from "../actions/users"
import { markAsReadAction } from "../actions/readingList"

const MeContent = async () => {
  await connection()

  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }

  const readingListItems = await getReadingListForUser(user.id)
  const unreadItems = readingListItems.filter((item) => !item.read)
  const readItems = readingListItems.filter((item) => item.read)

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6 space-y-6">
        <div data-testid="user-profile">
          <h2 className="text-2xl font-bold tracking-tight mb-3">My Profile</h2>
          <p className="text-sm text-neutral-300" data-testid="user-name">
            <span className="font-semibold text-neutral-100">Name:</span>{" "}
            {user.name}
          </p>
          <p className="text-sm text-neutral-300 mt-1" data-testid="user-username">
            <span className="font-semibold text-neutral-100">Username:</span>{" "}
            {user.username}
          </p>
        </div>

        <div
          className="border-t border-neutral-800 pt-5 space-y-4"
          data-testid="reading-list-section"
        >
          <h3 className="text-lg font-semibold">Reading List</h3>

          {readingListItems.length === 0 && (
            <p className="text-sm text-neutral-400" data-testid="empty-reading-list">
              Your reading list is empty.
            </p>
          )}

          <div className="space-y-2" data-testid="unread-section">
            <h4 className="text-sm font-semibold text-neutral-200">
              Unread ({unreadItems.length})
            </h4>

            {unreadItems.length === 0 ? (
              <p className="text-sm text-neutral-400" data-testid="no-unread-blogs">
                No unread blogs.
              </p>
            ) : (
              <ul className="space-y-2">
                {unreadItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-md border border-neutral-800 bg-neutral-950 px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <Link
                        href={`/blogs/${item.blogId}`}
                        className="font-medium text-blue-400 hover:underline"
                      >
                        {item.title}
                      </Link>
                      <span className="text-neutral-400"> by {item.author}</span>
                    </div>

                    <form action={markAsReadAction} className="shrink-0">
                      <input type="hidden" name="itemId" value={item.id} />
                      <button
                        type="submit"
                        data-testid={`mark-read-${item.id}`}
                        className="rounded-md bg-green-600 px-3 py-1 text-xs font-medium text-white hover:bg-green-500 transition-colors cursor-pointer"
                      >
                        mark as read
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2 pt-2">
            <h4 className="text-sm font-semibold text-neutral-200">
              Read ({readItems.length})
            </h4>

            {readItems.length === 0 ? (
              <p className="text-sm text-neutral-400">No read blogs yet.</p>
            ) : (
              <ul className="space-y-2">
                {readItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-md border border-neutral-800 bg-neutral-950/70 px-3.5 py-2.5 text-sm"
                  >
                    <div>
                      <Link
                        href={`/blogs/${item.blogId}`}
                        className="font-medium text-blue-400 hover:underline"
                      >
                        {item.title}
                      </Link>
                      <span className="text-neutral-400"> by {item.author}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div
          className="border-t border-neutral-800 pt-5 space-y-3"
          data-testid="api-token-section"
        >
          <h3 className="text-lg font-semibold">API Token</h3>

          {user.token ? (
            <div className="space-y-1" data-testid="token-display">
              <p className="text-xs text-neutral-400">Current token:</p>
              <div className="rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2.5 font-mono text-sm text-neutral-100 break-all">
                <code data-testid="api-token">{user.token}</code>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-400" data-testid="no-token-message">
              No API token has been generated yet.
            </p>
          )}

          <form action={generateApiToken} className="pt-1">
            <button
              type="submit"
              data-testid="generate-token-button"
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