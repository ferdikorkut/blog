import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import './Posts.css'

function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(() => setError('Yazılar yüklenirken bir hata oluştu.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Yükleniyor...</p>
  if (error) return <p>{error}</p>

  return (
    <div className="posts">
      <h1>Blog Yazıları</h1>
      <p className="post-count">Toplam {posts.length} yazı</p>
      <div className="post-grid">
        {posts.map((post) => (
          <PostCard key={post.id} id={post.id} title={post.title} body={post.body} />
        ))}
      </div>

    </div>
  )
}

export default Posts
