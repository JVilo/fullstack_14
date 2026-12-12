import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { getCurrentUser } from "../../services/session"
import { isBlogInReadingList } from "../../services/readingList"
import { likeBlogAction } from "../../actions/blogs"
import { addBlogToReadingListAction } from "../../actions/readingList"

const BlogDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  const currentUser = await getCurrentUser()
  const canAddToReadingList =
    Boolean(currentUser) &&
    blog.userId !== currentUser?.id &&
    !(await isBlogInReadingList(currentUser!.id, blog.id))

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/blogs"
        className="inline-block text-sm text-neutral-400 hover:text-neutral-200 mb-4"
      >
        &larr; Back to blogs
      </Link>

      <div
        data-testid="blog-detail"
        className="rounded-lg border border-neutral-800 bg-neutral-900 p-6 space-y-4"
      >
        <h2 data-testid="blog-title" className="text-2xl font-bold tracking-tight">
          {blog.title}
        </h2>
        <div className="space-y-1 text-sm text-neutral-300">
          <p data-testid="blog-author">
            <span className="text-neutral-400">Author:</span> {blog.author}
          </p>
          <p className="break-all">
            <span className="text-neutral-400">URL:</span>{" "}
            <a
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              {blog.url}
            </a>
          </p>
          <p>
            <span className="text-neutral-400">Likes:</span>{" "}
            <span className="font-semibold text-neutral-100">{blog.likes}</span>
          </p>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <form action={likeBlogAction}>
            <input type="hidden" name="id" value={blog.id} />
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Like
            </button>
          </form>

          {canAddToReadingList && (
            <form action={addBlogToReadingListAction}>
              <input type="hidden" name="blogId" value={blog.id} />
              <button
                type="submit"
                data-testid="add-to-reading-list-button"
                className="rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-500 transition-colors cursor-pointer"
              >
                add to reading list
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense
      fallback={
        <p className="max-w-2xl mx-auto px-4 py-8 text-neutral-400">
          Loading blog...
        </p>
      }
    >
      <BlogDetails params={params} />
    </Suspense>
  )
}

export default BlogPage