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
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Blogs</h2>
        <span className="text-sm text-neutral-400">
          {sortedBlogs.length} {sortedBlogs.length === 1 ? "post" : "posts"}
        </span>
      </div>

      <form method="GET" action="/blogs" className="flex gap-2 mb-6">
        <input
          type="text"
          name="filter"
          data-testid="filter-input"
          defaultValue={filter ?? ""}
          placeholder="Filter by title..."
          className="flex-1 rounded-md border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          data-testid="search-button"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>

      {sortedBlogs.length === 0 ? (
        <div
          data-testid="blogs-list"
          className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-8 text-center text-neutral-400"
        >
          No blogs match your filter.
        </div>
      ) : (
        <ul data-testid="blogs-list" className="space-y-3">
          {sortedBlogs.map((blog) => (
            <li
              key={blog.id}
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-4 hover:border-neutral-700 hover:bg-neutral-800/70 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold">
                    <Link
                      href={`/blogs/${blog.id}`}
                      className="text-blue-400 hover:text-blue-300 hover:underline"
                    >
                      {blog.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">
                    Author: <span className="text-neutral-200">{blog.author}</span>
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-neutral-700 bg-neutral-800 px-2.5 py-0.5 text-xs font-medium text-neutral-200">
                  {blog.likes} {blog.likes === 1 ? "like" : "likes"}
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-sm">
                <a
                  href={blog.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 hover:underline"
                >
                  Read more &rarr;
                </a>
                <Link
                  href={`/blogs/${blog.id}`}
                  className="text-neutral-400 hover:text-neutral-200"
                >
                  Details
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const Blogs = ({ searchParams }: BlogsPageProps) => {
  return (
    <Suspense
      fallback={
        <p className="max-w-3xl mx-auto px-4 py-8 text-neutral-400">
          Loading blogs...
        </p>
      }
    >
      <FilteredBlogs searchParams={searchParams} />
    </Suspense>
  )
}
export default Blogs