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

- [x] Görsel tasarım için brainstorming yapıldı (superpowers:brainstorming skill'i ile) —
      görsel companion'da renk paleti ve tipografi karşılaştırmalı gösterildi. Seçilen
      palet: `#213448` / `#547792` / `#94B4C1` / `#EAE0CF` (serin/mavi tonları), tipografi:
      sistem fontu. Tasarım dokümanı `docs/superpowers/specs/2026-07-06-visual-design-design.md`'ye
      yazıldı ve onaylandı.
- [x] Tüm `.css` dosyaları dolduruldu: `index.css` (renk değişkenleri + reset + temel
      typography), `App.css` (`.app-main` — max-width 720px, ortalanmış layout),
      `Navigation.css`, `Footer.css`, `PostCard.css`, `Home.css` (`.home-cta` buton stili),
      `Posts.css`, `PostDetail.css`, `About.css`, `NotFound.css`. `App.jsx`'e route içeriğini
      saran bir `<main className="app-main">` eklendi. Kullanıcının isteğiyle CSS için
      önceden anlatım yapılmadı, doğrudan uygulandı (bkz. [[feedback_learning_mode]]).
      `npm run build` hatasız geçti; tarayıcıda görsel doğrulama kullanıcıdan bekleniyor.

- [x] Layout genişliği 720px'ten 960px'e çıkarıldı (`app-main`, `header`, `.footer`).
- [x] `app-main`'in yatay padding'i 16px → 24px yapılarak `header`/`footer` ile hizalandı.
- [x] `header` ve `.footer`'ın yatay padding'i tamamen kaldırıldı (`16px 24px` → `16px 0`) —
      sebep: border-bottom/border-top, kutunun 960px kenarında duruyordu ama içerik
      (padding yüzünden) daha dar bir alanda kalıyordu, bu da çizginin içerikten "daha
      geniş/uzun" görünmesine yol açıyordu. Padding kaldırılınca çizgi ile içerik aynı
      noktada başlayıp bitiyor. Footer'da metin `text-align:center` olduğu için bu aslında
      zorunlu değildi (ortalı kısa metin + tam genişlik çizgi yaygın bir desendir) ama
      kullanıcı tutarlılık için orada da kaldırılmasını istedi.

- [x] Kullanıcı geri adım attı: "sadece soru sordum, yap demedim" uyarısı üzerine bir önceki
      medya sorgusu değişikliği geri alındı (bkz. [[feedback_learning_mode]] — soru ile talimatı
      ayırt etme konusunda önemli bir düzeltme).
- [x] Son karar: `app-main`, `header`, `.footer`'ın hepsine eşit yatay padding (24px) geri
      verildi. `header`'daki `border-bottom` ve `.footer`'daki `border-top` kaldırılıp yerine
      `::after`/`::before` pseudo-element ile, `left:24px; right:24px` şeklinde padding'e eşit
      miktarda içeriden başlayıp biten bir çizgi eklendi. Böylece çizgi artık kutunun tam
      kenarında değil, içeriğin gerçek görsel sınırında duruyor. `npm run build` hatasız geçti.

- [x] `header` ve `.footer`'daki çizgi (pseudo-element) kaldırıldı, yerine hafif bir arka
      plan rengi eklendi (`rgba(148, 180, 193, 0.15)` — `--color-accent`'in yarı saydam
      tonu) ve köşelere hafif yuvarlama (`border-radius`) verildi. `npm run build` hatasız
      geçti.

- [x] Aktif linkin altındaki çizgi (`border-bottom`) kaldırıldı — aktif sayfa artık sadece
      renk + kalın yazı ile belli oluyor.
- [x] `Footer`'daki `p`'nin `margin-bottom`'u sıfırlandı (global `p` stiline dokunulmadan,
      sadece `.footer p` için).
- [x] `Footer`'ın dikey padding'i 16px → 20px yapılarak `header` ile optik yükseklik farkı
      giderildi (sebep: footer metni 13px, header'daki logo 18px — küçük font daha kısa
      satır yüksekliği yaratıyordu, sabit `height` yerine padding artırılarak dengelendi).
- [x] `Home`, `About`, `PostDetail` sayfalarına `text-align: center` eklendi (`NotFound`'da
      zaten vardı); `Posts` (blog listesi) kasıtlı olarak sola dayalı bırakıldı.
- [x] Blog kartları yeniden tasarlandı: `Posts.jsx`'te kartları saran bir `.post-grid`
      (CSS Grid, `auto-fill, minmax(170px,1fr)`) eklendi, `PostCard.css`'te kart artık
      `aspect-ratio: 2.5/3.5` (iskambil kağıdı oranı) ile dikey/dar, `flex-direction:column`
      ve metin `-webkit-line-clamp:6` ile taşmayacak şekilde kırpılıyor, link `margin-top:auto`
      ile kartın altına sabitleniyor. `npm run build` her adımda hatasız geçti.

- [x] `PostCard`'a hover efekti eklendi — `transform: translateY(-6px)` + gölge belirginleşmesi,
      `transition` ile yumuşak geçiş.
- [x] `PostDetail`'de post içeriği (başlık/yazar/gövde) `.post-content` adında yeni bir `div`'e
      sarıldı; hem bu hem de `.comments` artık kendi kartı (arka plan, `border-radius`, hafif
      gölge, `padding:24px`) — aralarındaki `border-top` çizgisi kaldırıldı, ayrım artık iki
      ayrı kart + boşlukla sağlanıyor.
- [x] `PostDetail`'deki "Blog'a dön" linki birkaç iterasyondan geçti: önce `Home`'daki CTA
      gibi dolgu (solid) buton yapıldı → sonra dolgu kaldırılıp `.post-content`/`.comments`
      ile aynı hafif gölgeli beyaz kutu yapıldı → sonra hafif border eklendi → gölge kaldırıldı
      → son karar: buton görünümünden tamamen çıkarılıp `Navigation` linkleri gibi sade bir
      link yapıldı, başına `←` işareti eklendi (`Link`'in metni artık "← Blog'a dön").
- [x] Yorumlarda son yorumun altındaki ayraç çizgisi (`border-bottom`) `.comment:last-child`
      ile kaldırıldı; son yorumun içindeki `p`'nin `margin-bottom`'u da `.comment:last-child p`
      ile sıfırlandı (padding-bottom değişikliği denenip geri alındı, sadece margin kaldı).
      `npm run build` her adımda hatasız geçti.

- [x] Mobil hamburger menü eklendi — `Navigation.jsx`'e `useState` ile `isOpen` state'i
      eklendi, `"☰"` yazan bir `.menu-toggle` butonu ile açılıp kapanıyor. Bir linke
      tıklanınca menü otomatik kapanıyor (her `NavLink`'e `onClick={() => setIsOpen(false)}`).
      `Navigation.css`'te `@media (max-width: 640px)` içinde: buton görünür, `.navigation`
      varsayılan gizli, `.navigation.open` ile `display:flex; flex-direction:column` olup
      dikey açılıyor. Masaüstünde (640px üstü) davranış hiç değişmedi. `npm run build`
      hatasız geçti.

- [x] Hamburger menü açıldığında linkler ortalandı (`.navigation`'a mobil medya sorgusu
      içinde `align-items: center` eklendi).
- [x] Kullanıcıyla `className={isOpen ? 'navigation open' : ...}` + `.navigation.open`
      birleşik seçici konusu ayrıntılı konuşuldu: HTML `class` attribute'unun boşlukla
      ayrılmış bir liste olduğu, CSS'te class isimlerinin (CSS Modules kullanılmadığı için)
      global olduğu, bu yüzden genel isimlerde (`open` gibi) çakışma riski olduğu, ve
      `.navigation.open` (birleşik seçici) ile `nav-open` (tek ama özel isim) gibi
      alternatiflerin ikisinin de geçerli çözümler olduğu netleştirildi.

## Sıradaki Adım

Kullanıcı tarayıcıda (masaüstü + mobil/dar pencere, özellikle hamburger menü) genel görsel
sonucu kontrol edecek. 960px altında (ama 640px üstünde) yatay padding hâlâ potansiyel bir
konu, henüz çözülmedi. Sorun yoksa commit/push yapılacak.
