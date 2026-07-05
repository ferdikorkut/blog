import './PostCard.css'

function PostCard({ title, body }) {
  return (
    <article className="post-card">
      <h2>{title}</h2>
      <p>{body}</p>
    </article>
  )
}

export default PostCard
