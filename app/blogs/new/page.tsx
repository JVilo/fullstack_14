"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createBlog, type BlogFormState } from "../../actions/blogs"
import { useNotification } from "../../components/NotificationContext"

const initialState: BlogFormState = {
  errors: {},
  values: { title: "", author: "", url: "" },
  success: false,
}

const inputClass =
  "mt-1.5 w-full rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 focus:border-blue-500 focus:outline-none"

export default function NewBlogPage() {
  const [state, formAction] = useActionState(createBlog, initialState)
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("blog created")
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="text-2xl font-bold tracking-tight mb-5">New Blog</h2>
        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-neutral-200">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={state.values?.title}
              className={inputClass}
            />
            {state.errors?.title && (
              <p className="mt-1.5 text-sm text-red-400">{state.errors.title}</p>
            )}
          </div>
          <div>
            <label htmlFor="author" className="block text-sm font-medium text-neutral-200">
              Author
            </label>
            <input
              id="author"
              name="author"
              type="text"
              defaultValue={state.values?.author}
              className={inputClass}
            />
            {state.errors?.author && (
              <p className="mt-1.5 text-sm text-red-400">{state.errors.author}</p>
            )}
          </div>
          <div>
            <label htmlFor="url" className="block text-sm font-medium text-neutral-200">
              URL
            </label>
            <input
              id="url"
              name="url"
              type="text"
              defaultValue={state.values?.url}
              className={inputClass}
            />
            {state.errors?.url && (
              <p className="mt-1.5 text-sm text-red-400">{state.errors.url}</p>
            )}
          </div>
          <button
            type="submit"
            data-testid="create-blog-button"
            className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition-colors cursor-pointer"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  )
}