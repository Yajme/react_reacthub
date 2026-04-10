import React from "react";
import { useParams } from "react-router-dom";
import { getBlogById } from "../data"; // Assuming getBlogById is exported from src/data/index.ts
import type { Blog } from "../types/"; // Assuming Blog type is exported from src/types/index.ts
import { getIcon } from "../utils/iconMap";
const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blogId = Number(id);
  const blog: Blog | undefined = getBlogById(blogId);
  const Icon = getIcon(blog.icon as string);
  if (!blog) {
    return (
      <div className="flex items-center justify-center h-full text-white text-2xl">
        Article not found.
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 md:p-10 text-white">
      <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <div
          className={`p-6 md:p-8 flex items-center justify-between \${blog.color} bg-gradient-to-br`}
        >
          <h1 className="text-3xl md:text-4xl font-bold">{blog.title}</h1>
          <Icon
            name={blog.icon}
            className="h-10 w-10 md:h-12 md:w-12 text-white"
          />
        </div>

        <div className="p-6 md:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
            <span>
              By {blog.author} ({blog.role})
            </span>
            <span>•</span>
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readTime} Read</span>
            <span>•</span>
            <span>{blog.difficulty}</span>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed">
            {blog.excerpt}
          </p>

          <div className="bg-gray-700 p-4 rounded-md font-mono text-sm overflow-x-auto">
            <pre className="whitespace-pre-wrap">{blog.codeSnippet}</pre>
          </div>

          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-600 text-gray-200 text-xs px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
