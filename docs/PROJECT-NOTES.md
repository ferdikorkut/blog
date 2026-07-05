# Blog Projesi — Notlar ve İlerleyiş

Bu dosya, projeyi adım adım öğrenerek ilerletmek için tutulan çalışma günlüğüdür.
Yeni bir oturumda kaldığımız yerden devam etmek için önce bu dosyayı oku.

## Karar Verilen Tasarım (2026-07-05)

- **Routing:** `react-router-dom` — `/` Home, `/blog` Posts (liste), `/blog/:id` PostDetail
  (tekil yazı), `/about` About, `*` NotFound.
- **Sayfalar** (`src/pages/`): Home, Posts, PostDetail, About, NotFound — her biri kendi `.css` dosyasıyla.
- **Componentler** (`src/components/`): Navigation, Footer, PostCard — her biri kendi `.css` dosyasıyla.
- **Blog verisi:** `https://jsonplaceholder.typicode.com/posts` adresinden `fetch` ile çekilecek,
  `Posts.jsx` içinde `useEffect` + `state` ile yönetilecek, her post `PostCard`'a props olarak geçilecek.
- **İsimlendirme notu:** Liste sayfasının dosya adı sırasıyla `Blog.jsx` → `PostList.jsx` → `Posts.jsx`
  oldu (son karar: kısa ve sade). URL (`/blog`) ve nav'daki "Blog" yazısı değişmedi — sadece
  dosya/component ismi değişti.
- **Stil:** Sade `.css` dosyaları (proje zaten bu şekilde başlamış), CSS Modules yok.
- **Hata/yükleme:** Blog sayfasında basit `loading` / `error` state'leri; retry, cache yok (kapsam dışı).
- **Kapsam dışı (şimdilik):** Gerçek backend, markdown içerik, arama/filtreleme, pagination, testler.

## Çalışma Şekli (Kullanıcı Tercihi)

- Adım adım ilerliyoruz — proje bir öğrenme sürecinin parçası.
- Her adımdan önce ne/neden/nasıl yapılacağı açıklanır, kullanıcı okuyup onaylayınca uygulanır.
- Terminal komutlarını (npm install vb.) kullanıcı kendisi çalıştırmak istiyor.
- Bu dosya her adımdan sonra güncellenir ki ilerleyiş kolayca takip edilebilsin.

## İlerleyiş Günlüğü

- [x] Proje tasarımı konuşuldu ve onaylandı (routing: react-router-dom, veri: JSONPlaceholder, stil: sade CSS).
- [x] `src/pages/` altında boş Home.jsx, Blog.jsx, About.jsx, NotFound.jsx (+ .css) oluşturuldu.
- [x] `src/components/` altında boş Navigation.jsx, Footer.jsx, PostCard.jsx (+ .css) oluşturuldu.
- [x] `react-router-dom` paketinin kurulumu (kullanıcı terminalde çalıştırdı, `^7.18.1` kuruldu).
- [x] `main.jsx` içine `BrowserRouter` eklendi (`App`'i sarmalıyor, `StrictMode` içinde).
- [x] `App.jsx` içine `Routes` / `Route` tanımları eklendi (Navigation + Footer ile birlikte). Not: sayfalar hâlâ boş olduğu için tarayıcıda hata görünüyor, sonraki adımlarda düzelecek.
- [x] `Home.jsx`, `About.jsx`, `NotFound.jsx` içerikleri yazıldı (statik metinler, NotFound `Link` ile ana sayfaya döner).
- [x] `PostList.jsx` (eski adıyla `Blog.jsx`) içeriği yazıldı — fetch + loading/error state, veri şimdilik PostCard'sız
      doğrudan JSX içinde basılıyor (kullanıcının tercihi: önce çalıştır, sonra component'e böl).
- [x] Tekrar eden kart JSX'i `PostCard.jsx`'e çıkarıldı (props: title, body), `PostList.jsx` (eski adıyla `Blog.jsx`)
      artık `PostCard` kullanıyor.
- [x] `Navigation.jsx` içeriği yazıldı — Home/Blog/About için `NavLink` (`end` prop'u
      sadece `/` için tam eşleşme sağlıyor). Not: ilk yazımda `className={({isActive}) => ...}`
      fonksiyonu eklenmişti ama `react-router-dom` kaynak kodunda görüldüğü üzere `className`
      fonksiyon değilse `active` class'ını zaten otomatik ekliyor — fonksiyon gereksizdi,
      kaldırılıp sadeleştirildi.
- [x] `Footer.jsx` içeriği yazıldı — basit telif metni, `new Date().getFullYear()` ile
      yıl otomatik güncelleniyor. Bu, tüm sayfa/component iskeletinin tamamlandığı adım
      (daha önce Footer boş olduğu için "does not provide an export named 'default'"
      hatası alınmıştı, kök neden buydu — düzeldi).

- [x] `PostCard`'a `id` prop'u eklendi (`#{id}` gösteriliyor), `PostList.jsx` (eski adıyla `Blog.jsx`) `post.id`'yi geçiyor.
- [x] Blog sayfasına toplam yazı sayısını gösteren satır eklendi (`Toplam {posts.length} yazı`).
- [x] `PostCard`'a "Devamını oku" linki eklendi (`Link to={\`/blog/${id}\`}`).
- [x] Dinamik detay sayfası `src/pages/PostDetail.jsx` (+ .css) oluşturuldu — `useParams()` ile
      URL'den `id` okunuyor, `https://jsonplaceholder.typicode.com/posts/:id`'den tekil post
      çekiliyor. `App.jsx`'e `/blog/:id` route'u eklendi.

- [x] `useEffect`'in `[id]` bağımlılık dizisi, `useParams()`'ın çalışma prensibi (RouteContext
      üzerinden okuma) ve genel olarak React Context kavramı örneklerle açıklandı.

- [x] `PostDetail.jsx`'e yazar bilgisi (isim + email, `users/${postData.userId}`'den — post'un
      kendi `id`'si değil `userId`'si kullanılıyor, bu ayrım açıklandı) ve yorumlar
      (`posts/${id}/comments`'ten) eklendi. `Promise.all` ile post+comments paralel,
      yazar post geldikten sonra sırayla çekiliyor.

- [x] `Blog.jsx`/`Blog.css` → `PostList.jsx`/`PostList.css` olarak yeniden adlandırıldı
      (`git mv` ile), `App.jsx`'teki import/kullanım güncellendi, iç `className="blog"` →
      `className="post-list"` yapıldı. URL (`/blog`) değişmedi.
- [x] Fikir değiştirildi: `PostList.jsx`/`PostList.css` → `Posts.jsx`/`Posts.css` olarak
      tekrar adlandırıldı (daha kısa/sade), `App.jsx` ve içteki `className="posts"` güncellendi.
- [x] URL yolları da güncellendi: `/blog` → `/posts`, `/blog/:id` → `/posts/:id`
      (`App.jsx`, `Navigation.jsx`'teki `NavLink to`, `PostCard.jsx`'teki `Link to`,
      `PostDetail.jsx`'teki "Blog'a dön" linki). Kullanıcının gördüğü metinler ("Blog",
      "Blog'a dön", "Blog Yazıları" gibi) kasıtlı olarak değiştirilmedi — sadece teknik
      URL/route isimleri değişti. JSONPlaceholder API adresleri (`.../posts/...`) bu
      değişiklikten bağımsız, onlara dokunulmadı.

- [x] Yukarıdaki isim/URL değişiklikleri commit edilip push edildi.
- [x] `Home.jsx`'e "Blog yazılarını görmek için tıklayın" yazan, `/posts`'a giden bir
      `Link` eklendi (`className="home-cta"` — CSS/tasarımı bilerek sonraya bırakıldı).
      Commit edilip push edildi.

## Sıradaki Adım

Kullanıcı belirleyecek — muhtemel adaylar: CSS/görsel tasarım (Home, Navigation, Footer,
PostCard, PostDetail için hâlâ boş `.css` dosyaları var), ya da yeni bir özellik.
