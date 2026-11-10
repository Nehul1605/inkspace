export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  avatar: string;
  bio: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Comment {
  id: string;
  blogId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: {
    id: string;
    name: string;
    avatar: string;
    bio?: string;
  };
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  isPublished: boolean;
  isFeatured?: boolean;
  bookmarkedBy: string[];
  likes: number;
  views?: number;
}

export interface Category {
  name: string;
  slug: string;
  icon: string;
  count: number;
  description?: string;
}
