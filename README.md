# Antigravity for Product Managers - Website

Bu proje, "Antigravity for Product Managers" kursunun web sitesidir. Next.js ve Nextra kullanılarak oluşturulmuştur.

## 🌟 Özellikler

- **Çift Modül Yapısı:** 
  - **Antigravity Kursu:** Ana site içeriği (Türkçe).
  - **Claude Code Arşivi:** Orijinal "Claude Code for Product Managers" kursunun arşivi (`/claude-course`).
- **Navigasyon Geçişi:** İki bölüm arasında sağ üst köşedeki düğme ile kolay geçiş.
- **Dinamik İçerik:** `course-materials` klasöründen otomatik menü oluşturma.
- **Tamamen Türkçe:** Arayüz, navigasyon ve içerikler Türkçeleştirildi.

## 🚀 Geliştirme

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# http://localhost:3000 adresini açın
```

## 🏗️ Derleme (Build)

Proje statik bir site olarak dışa aktarılır (`output: 'export'`):

```bash
# Statik siteyi derleyin
npm run build

# Çıktı `out/` dizininde oluşturulur
# Önizleme yapmak için:
npm run preview
# veya
npx serve out
```

## 📁 Proje Yapısı

```
antigravity-website/
├── pages/                  # Tüm içerik sayfaları (MDX)
│   ├── claude-course/      # Legacy Claude Code kurs içeriği
│   │   ├── getting-started # Modül 0
│   │   ├── fundamentals    # Modül 1
│   │   ├── advanced        # Modül 2
│   │   └── index.mdx       # Arşiv ana sayfası
│   ├── _app.jsx            # Next.js uygulama sarmalayıcısı
│   ├── _meta.ts            # Ana navigasyon yapılandırması
│   └── index.mdx           # Antigravity ana sayfası (Türkçe)
├── components/             # React bileşenleri
│   └── CourseSwitcher.tsx  # Kurs geçiş düğmesi
├── public/
│   └── images/             # Görseller
├── course-materials/       # Kurs yapı verisi (course-structure.json)
├── theme.config.tsx        # Nextra tema yapılandırması
└── next.config.mjs         # Next.js yapılandırması
```

## 🌍 Dağıtım (Deployment)

Bu proje statik bir site olduğu için Vercel, Netlify veya GitHub Pages üzerinde kolayca barındırılabilir.

### Vercel ile Dağıtım

1. GitHub reposunu Vercel'e bağlayın.
2. Root Directory olarak `antigravity-website` seçin.
3. Framework Preset: **Next.js**
4. Build Command: `npm run build`
5. Output Directory: `out` (Otomatik algılanır)

## 📝 Notlar

- **İçerik:** Orijinal `claude-code-pm-course` içeriği `/pages/claude-course` altına taşınmıştır.
- **Görseller:** Tüm görseller `public/images` altındadır.
- **Navigasyon:** `_meta.ts` dosyaları ile menü isimleri yönetilir.
