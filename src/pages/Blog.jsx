import { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import './Blog.css'

function Blog() {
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
    <div className="blog">
      <h1>Blog Yazıları</h1>
      {posts.map((post) => (
        <PostCard key={post.id} title={post.title} body={post.body} />
      ))}
    </div>
  )
}

export default Blog
