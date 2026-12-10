import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { getUserByUsernameWithBlogs } from "../../services/users"

const UserDetails = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserByUsernameWithBlogs(username)

  if (!user) {
    notFound()
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">{user.name}</h2>
      <h3 className="text-lg font-semibold mb-2">Added blogs</h3>
      <ul className="space-y-2">
        {user.blogs.map((blog) => (
          <li
            key={blog.id}
            className="rounded border border-neutral-800 bg-neutral-900 px-4 py-2.5"
          >
            <Link
              href={`/blogs/${blog.id}`}
              className="text-blue-400 hover:underline"
            >
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

const UserPage = ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  return (
    <Suspense fallback={<p className="max-w-2xl mx-auto p-6 text-neutral-400">Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage