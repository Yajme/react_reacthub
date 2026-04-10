import type { Blog, BlogFilter } from "../types/";
import blogs from "./reactBlogs.json";
export const getBlogs = ({
  query = "",
  category = "",
  difficulty = "",
  limit, // ← add this
}: BlogFilter): Blog[] => {
  const result = (blogs as Blog[]).filter((blog) => {
    const matchesQuery =
      query === "" ||
      blog.title.toLowerCase().includes(query.toLowerCase()) ||
      blog.author.toLowerCase().includes(query.toLowerCase()) ||
      blog.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));

    const matchesCategory =
      category === "" || blog.category.toLowerCase() === category.toLowerCase();

    const matchesDifficulty =
      difficulty === "" ||
      blog.difficulty.toLowerCase() === difficulty.toLowerCase();

    return matchesQuery && matchesCategory && matchesDifficulty;
  });

  // slice only if limit is provided
  return limit ? result.slice(0, limit) : result;
}; // Get a single blog by id
export const getBlogById = (id: number): Blog | undefined => {
  return (blogs as Blog[]).find((blog) => blog.id === id);
};

// Get all unique categories
export const getCategories = (): string[] => {
  return [...new Set((blogs as Blog[]).map((blog) => blog.category))];
};

// Get all unique difficulties
export const getDifficulties = (): string[] => {
  return [...new Set((blogs as Blog[]).map((blog) => blog.difficulty))];
};
