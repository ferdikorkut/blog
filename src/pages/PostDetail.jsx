import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './PostDetail.css'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [author, setAuthor] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) => res.json()),
      fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`).then((res) => res.json()),
    ])
      .then(([postData, commentsData]) => {
        setPost(postData)
        setComments(commentsData)
        return fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`).then((res) => res.json())
      })
      .then((userData) => setAuthor(userData))
      .catch(() => setError('Yazı yüklenirken bir hata oluştu.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Yükleniyor...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="post-detail">
      <Link to="/posts" className="back-link">← Blog'a dön</Link>

      <div className="post-content">
        <h1>{post.title}</h1>
        {author && (
          <p className="post-author">
            Yazar: {author.name} ({author.email})
          </p>
        )}
        <p>{post.body}</p>
      </div>

      <section className="comments">
        <h2>Yorumlar ({comments.length})</h2>
        {comments.map((comment) => (
          <div key={comment.id} className="comment">
            <h3>{comment.name}</h3>
            <p>{comment.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default PostDetail
