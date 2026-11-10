# InkSpace 🪶
> **Ideas worth sharing. Stories worth *reading*.**

A modern, responsive, and editorial community blogging platform built with **Next.js 16 (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed to match the warm, tactile aesthetic of modern independent publications.

---

## ✨ Features

### 🎨 Pixel-Accurate Editorial Design
- **Navbar**: Quill icon branding, search input, categories dropdown menu, user profile pill, and responsive slide-out mobile drawer.
- **Hero Section**: 
  - `"• A Community Blog Platform"` badge
  - Signature headline: *"Ideas worth sharing. Stories worth reading."*
  - CTAs: `Explore Blogs →` and `✏ Start Writing`
  - High-res cozy desk imagery with floating `"Join 10K+ readers in our community"` social proof pill and doodle accents.
- **Featured Stories**:
  - Replicates all 3 cards from the reference design:
    1. *Top 10 Breathtaking Places You Must Visit* (Travel)
    2. *10 Productivity Habits That Actually Work* (Productivity)
    3. *Modern Web Design Trends in 2026* (Design)
- **Explore Categories**: Filter by `Technology`, `Lifestyle`, `Travel`, `Business`, `Design`, `Education`, and `Health`.
- **Call-to-Action Banner**: *"Have a story to tell?"* with custom illustration of a writer at their laptop.
- **Dark Editorial Footer**: Newsletter subscription form with instant feedback, quick links, categories, and social channels.

---

### ✍️ User & Admin Blog Publishing (`/write`)
- Both regular readers/writers and administrators can publish articles.
- **Editor Features**:
  - Auto-generated URL slugs
  - Category assignment
  - Cover image selector with 1-click Unsplash presets or custom URLs
  - Summary / Excerpt field
  - Content editor with live **Write / Preview** tabs
  - Formatting toolbar (bold, italics, headings, quotes, bullet points)
  - Estimated reading time calculator
- Published blogs immediately update the live data store and appear on the homepage and `/explore` page.

---

### 📖 Immersive Article Reader (`/blog/[slug]`)
- Editorial typography with headings, blockquotes, and lists
- Author metadata bar with avatar, publication date, and read time
- **Interactive Actions**:
  - Live **Like** counter
  - Interactive **Bookmark** toggle
  - **Share** button (copies URL to clipboard)
- Author profile card
- Reader discussion & comments section
- Related stories from the same category
- Direct **Edit** and **Delete** actions for post authors and administrators

---

### 🛡️ Admin Dashboard (`/admin`)
- Accessible to administrators:
  - High-level platform statistics (total articles, authors, views, likes)
  - **All Blogs Management**: Filterable and searchable table with quick actions to **Toggle Featured Status** on the homepage, edit, or delete articles.
  - **User & Role Management**: Inspect community authors and toggle permissions between `user` and `admin`.

---

### 👤 Authentication & 1-Click Demo Testing
- `/auth/signin` & `/auth/signup`
- Includes quick demo buttons for testing:
  - **Admin User**: Full administrative privileges (manage all blogs, feature posts, oversee users).
  - **Alex Kumar**: Standard writer and reader profile.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Storage**: LocalStorage with cross-component reactive events

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or [http://localhost:3001](http://localhost:3001) if port 3000 is occupied).

### 3. Build for Production
```bash
npm run build
npm run start
```

### 4. Run Linting
```bash
npm run lint
```
*(Verified clean: 0 errors, 0 warnings)*

---

## 📁 Project Structure

```
inkspace/
├── src/
│   ├── app/
│   │   ├── page.tsx               # Homepage
│   │   ├── layout.tsx             # Root layout with AuthProvider & Navbar/Footer
│   │   ├── globals.css            # Custom CSS & Tailwind variables
│   │   ├── explore/page.tsx       # Browse all articles with search & filter
│   │   ├── blog/[slug]/page.tsx   # Article detail reading page
│   │   ├── blog/[slug]/edit/page.tsx # Edit existing article
│   │   ├── write/page.tsx         # Create new story (User & Admin)
│   │   ├── admin/page.tsx         # Admin Dashboard
│   │   ├── auth/signin/page.tsx   # Sign In with 1-click demo logins
│   │   ├── auth/signup/page.tsx   # Sign Up
│   │   ├── profile/page.tsx       # User profile, my blogs, bookmarks
│   │   ├── about/page.tsx         # About InkSpace
│   │   ├── contact/page.tsx       # Contact form & FAQs
│   │   ├── privacy/page.tsx       # Privacy policy
│   │   └── terms/page.tsx         # Terms of service
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         # Sticky header with mobile drawer
│   │   │   └── Footer.tsx         # Dark editorial footer with newsletter
│   │   └── home/
│   │       ├── HeroSection.tsx    # Exact hero matching reference UI
│   │       ├── FeaturedStories.tsx# 3 featured cards from reference
│   │       ├── CategoriesSection.tsx # Category pill selectors
│   │       └── CTASection.tsx     # "Have a story to tell?" banner
│   └── lib/
│       ├── types.ts               # Blog, User, Category, Comment interfaces
│       ├── data.ts                # Initial mock data & reactive store
│       └── auth.tsx               # AuthContext with demo role switching
├── next.config.ts
├── eslint.config.mjs
└── package.json
```

---

## 📄 License
MIT © 2026 InkSpace. All rights reserved.
