# Görev Listesi - React TODO Uygulaması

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
## Netlify Yayını
https://react-to-do-59z9.netlify.app/
