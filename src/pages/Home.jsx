import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <h1>React Blog Sayfamıza Hoş Geldiniz!</h1>
      <p>Bu blog, öğrenme sürecimizi paylaşmak için adım adım geliştirilmektedir. Güncel yazılarımızı ve projelerimizi burada bulabilirsiniz. React ve JavaScript konularında bilgi edinmek isteyenler için faydalı bir kaynak olmayı hedefliyoruz.</p>
      <Link to="/posts" className="home-cta">Blog yazılarını görmek için tıklayın</Link>
    </div>
  )
}

export default Home
