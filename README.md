# Görev Listesi — React TODO Uygulaması

Web Geliştirme; JavaScript proje yönergesi kapsamında hazırlanmış, **React + Vite** tabanlı TODO uygulamasıdır.
Veriler tarayıcının **LocalStorage** alanında saklanır.

## Özellikler (CRUD)
- **Ekle:** Yeni görev ekleme
- **Listele:** Tümü / Aktif / Biten filtreleriyle listeleme
- **Güncelle:** Görev metnini düzenleme (Düzenle butonu veya çift tıklama), tamamlandı işaretleme
- **Sil:** Tek görev silme ve biten görevleri toplu temizleme

## Kullanılan Teknolojiler
React 18 · Vite 5 · Pure CSS (açık/koyu tema uyumlu) · LocalStorage

## Klasör Yapısı
```
src/
├── components/   # TodoForm, TodoList, TodoItem
├── pages/        # Home
├── interfaces/   # Todo veri modeli (JSDoc typedef)
├── hooks/        # useLocalStorage
├── App.jsx
├── main.jsx
└── index.css
```

## Kurulum
```bash
npm install
npm run dev       # geliştirme: http://localhost:5173
npm run build     # üretim derlemesi -> dist/
```

## GitHub'a Yükleme
```bash
git init
git add .
git commit -m "İlk commit: React TODO uygulaması"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/js-todo-projesi.git
git push -u origin main
```
(Önce GitHub'da **public** bir repo oluştur.)

## Netlify ile Yayına Alma
1. [netlify.com](https://netlify.com) → **Add new site → Import from Git** ile repoyu seç.
2. Ayarlar `netlify.toml` içinde hazır (build: `npm run build`, publish: `dist`).
3. **Deploy** de; çıkan linki proje teslim formunda paylaş.

## Ekran Görüntüsü
`npm run dev` ile uygulamayı aç, ekran görüntüsünü al ve `screenshot.png` adıyla proje köküne ekle:

![Ekran görüntüsü](./screenshot.png)
