import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <h3>{blog.title}</h3>
      <p>{blog.description}</p>
      <Link to={`/blog/${blog.id}`}>Read More</Link>
    </div>
  );
}

export default BlogCard;
