d# 🔗 LinkVault — Personal Content Library

A modern, clean, and minimal **content management library** built with **React + Vite + Tailwind CSS + Supabase**.

LinkVault lets you save, organize, and filter:

* 🌐 Websites
* 🎥 YouTube videos

All in a **fast, beautiful, and responsive UI**.

---

## 🚀 Features

* 📌 Save links with descriptions
* 🏷️ Category-based filtering
* 🎯 Clean tab system (YouTube / Websites)
* ⚡ Real-time updates via Supabase
* 🧊 Modern glassmorphism UI
* 📱 Fully responsive layout
* 🧩 Reusable component-based architecture

---

## 🛠️ Tech Stack

* **Frontend:** React + Vite
* **Styling:** Tailwind CSS
* **Backend / DB:** Supabase
* **Icons:** Lucide React

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── AddForm.jsx
│   ├── Modal.jsx
│   ├── EmptyState.jsx
│   ├── WebsiteCard.jsx
│   └── YoutubeCard.jsx
│
├── lib/
│   ├── supabase.js
│   └── categories.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd linkvault
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup environment variables

Create a `.env.local` file:

```
VITE_SUPABASE_URL=your_url
VITE_SUPABASE_ANON_KEY=your_key
```

---

### 4. Run the development server

```bash
npm run dev
```

---

## 🗄️ Supabase Setup

Create two tables:

### `youtube_links`

* id (uuid)
* url (text)
* description (text)
* category (text)
* created_at (timestamp)

### `websites`

* id (uuid)
* url (text)
* description (text)
* category (text)
* created_at (timestamp)

---

## 🎨 UI Philosophy

This project focuses on:

* Clean spacing
* Minimal design
* Smooth interactions
* Consistent component styling

No clutter. No overdesign. Just usable UI.

---

## 🔥 Future Improvements

* 🔍 Search functionality
* 📊 Analytics dashboard
* ⭐ Favorites / Pin system
* 🌗 Dark / Light mode toggle
* 🎞️ Advanced animations (Framer Motion)
* 🤖 AI auto-tagging

---

## 📸 Preview

> A modern content dashboard with cards, filters, and modal-based input.

---

## 🤝 Contribution

Feel free to fork and improve:

* UI enhancements
* Performance optimizations
* New features

---

## 📄 License

This project is open-source and free to use.

---

## 💡 Author Note

Built as a **clean, practical content management UI**, focusing more on:

> structure + usability + visual clarity

---

**Enjoy building 🚀**
