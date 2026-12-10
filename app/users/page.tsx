import Link from "next/link"
import { Suspense } from "react"
import { getUsers } from "../services/users"

const UsersList = async () => {
  const users = await getUsers()

  return (
    <ul className="space-y-2">
      {users.map((user) => (
        <li
          key={user.id}
          className="rounded border border-neutral-800 bg-neutral-900 px-4 py-2.5"
        >
          <Link
            href={`/users/${user.username}`}
            className="text-blue-400 hover:underline"
          >
            {user.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

const Users = () => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <Suspense fallback={<p className="text-neutral-400">Loading users...</p>}>
        <UsersList />
      </Suspense>
    </div>
  )
}

export default Users