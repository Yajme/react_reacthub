// src/types/blog.ts

export type Blog = {
  id: number;
  title: string;
  author: string;
  role: string;
  date: string;
  category: string;
  readTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced"; // union type — only these 3 values
  color: string;
  icon: string;
  excerpt: string;
  tags: string[];
  codeSnippet: string;
};
export type BlogFilter = {
  query?: string;
  category?: string;
  difficulty?: string;
  limit?: number; // ← add this
};
