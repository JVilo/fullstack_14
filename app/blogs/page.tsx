import { Suspense } from "react"
import Link from "next/link"
import { getBlogs, searchBlogs } from "../services/blogs"

type BlogsPageProps = {
  searchParams: Promise<{ filter?: string }>
}

const FilteredBlogs = async ({ searchParams }: BlogsPageProps) => {
  const { filter } = await searchParams
  const trimmedFilter = filter?.trim() ?? ""

  const filteredBlogs = trimmedFilter
    ? await searchBlogs(trimmedFilter)
    : await getBlogs()
  const sortedBlogs = [...filteredBlogs].sort((a, b) => b.likes - a.likes)

  return (
    <div>
      <h2>Blogs</h2>

      <form method="GET" action="/blogs">
        <input
          type="text"
          name="filter"
          defaultValue={filter ?? ""}
          placeholder="Filter by title..."
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {sortedBlogs.map((blog) => (
          <li key={blog.id}>
            <h3>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            </h3>
            <p>Author: {blog.author}</p>
            <p>Likes: {blog.likes}</p>
            <a href={blog.url} target="_blank" rel="noopener noreferrer">
              Read more
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Blogs = ({ searchParams }: BlogsPageProps) => {
  return (
    <Suspense fallback={<p>Loading blogs...</p>}>
      <FilteredBlogs searchParams={searchParams} />
    </Suspense>
  )
}

export default Blogs