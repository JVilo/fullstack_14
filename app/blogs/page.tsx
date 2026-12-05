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

const Blogs = () => {
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <h3>{blog.title}</h3>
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