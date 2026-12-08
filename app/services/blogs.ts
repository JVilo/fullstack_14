const blogs = [
  {
    id: 1,
    title: "next.js utilizes React Server Components",
    author: "Matti",
    url: "https://nextjs.org/docs/getting-random",
    likes: 5,
  },
  {
    id: 2,
    title: "next.js is built on top of React",
    author: "Minna",
    url: "https://nextjs.org/docs/getting-started",
    likes: 3,
  },
  {
    id: 3,
    title: "next.js supports both static and dynamic rendering",
    author: "Matti",
    url: "https://nextjs.org/docs/getting-started/react-essentials",
    likes: 2,
  },
]

let nextId = 4

export const getBlogs = () => {
  return blogs
}
export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}
export const likeBlog = (id: number) => {
  const blog = blogs.find((blog) => blog.id === id)
  if (blog) {
    blog.likes += 1
  }
}
export const addBlog = (
  title: string,
  author: string,
  url: string,
  likes: number = 0
) => {
  blogs.push({ id: nextId++, title, author, url, likes })
}

export const searchBlogs = (query: string) => {
  const normalized = query.trim().toLowerCase()
  return blogs.filter((blog) => blog.title.toLowerCase().includes(normalized))
}