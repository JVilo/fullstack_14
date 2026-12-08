import { getBlogs } from "../services/blogs"
import Link from "next/link"

const Blogs = () => {
  const blogs = getBlogs()
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {sortedBlogs.map((blog) => (
          <li key={blog.id} >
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
export default Blogs