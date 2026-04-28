import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";

function Home() {
  return (
    <div>
      <h2>My Blog</h2>
      {blogs.map(blog => (
        <BlogCard key={blog.id} blog={blog} />
      ))}
    </div>
  );
}

export default Home;
