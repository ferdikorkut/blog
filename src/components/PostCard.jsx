import { Link } from "react-router-dom";
import "./PostCard.css";

function PostCard({ id, title, body }) {
  return (
    <article className="post-card">
      <span className="post-id">#{id}</span>
      <h2>{title}</h2>
      <p>{body}</p>
      <Link to={`/posts/${id}`}>Devamını oku</Link>
    </article>
  );
}

export default PostCard;
