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
    <div>
      <h2>{user.name}</h2>
      <h3>Added blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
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
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage