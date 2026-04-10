import { useState } from "react";
import { Search, SlidersHorizontal, Clock, ArrowUpRight } from "lucide-react";
import { getBlogs } from "../data/";
import { getIcon } from "../utils/iconMap";
import type { Blog } from "../types/";
import EmptyState from "../components/EmptyState";
import { NavLink } from "react-router-dom";
// --- Mini Card (closed state) ---
const MiniCard = ({ blog, onClick }: { blog: Blog; onClick: () => void }) => {
  const Icon = getIcon(blog.icon as string);
  return (
    <div
      onClick={onClick}
      className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-3 cursor-pointer hover:border-white/20 transition-all duration-300 group"
    >
      <div
        style={{
          background: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
        }}
        className={`w-10 h-10 rounded-xl bg-linear-to-br ${blog.color} flex items-center justify-center shrink-0`}
      >
        <Icon size={18} className="text-white" />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-white text-sm font-semibold group-hover:text-indigo-400 transition-colors duration-200 line-clamp-1">
          {blog.title}
        </p>
        <p className="text-zinc-500 text-xs">{blog.author}</p>
        <div className="flex gap-2 flex-wrap mt-1">
          {blog.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="text-xs text-zinc-400 border border-white/10 rounded-full px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Featured Card (open/expanded state) ---
const FeaturedCard = ({
  blog,
  onClick,
}: {
  blog: Blog;
  onClick: () => void;
}) => {
  const Icon = getIcon(blog.icon as string);
  return (
    <div
      className={`bg-linear-to-br ${blog.color} opacity-90 rounded-2xl p-6 flex flex-col gap-4 cursor-pointer hover:opacity-100 transition-all duration-300 group`}
      onClick={onClick}
    >
      {/* Top Row */}
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <Icon size={22} className="text-white" />
        </div>
        <span className="text-xs text-white/70 border border-white/20 rounded-full px-3 py-1">
          {blog.difficulty}
        </span>
      </div>

      {/* Title + Excerpt */}
      <div className="flex flex-col gap-2 flex-1">
        <h4 className="text-white font-bold leading-snug">{blog.title}</h4>
        <p className="text-white/70 text-sm leading-relaxed">{blog.excerpt}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-white text-xs font-bold">
              {blog.author.charAt(0)}
            </span>
          </div>
          <div>
            <p className="text-white text-xs font-semibold">{blog.author}</p>
            <p className="text-white/50 text-xs">{blog.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-white/60 text-xs">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {blog.readTime}
          </span>

          <NavLink to={`/article/${blog.id}`}>
            <ArrowUpRight
              size={16}
              className="group-hover:text-white transition-colors"
            />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

// --- Main Blogs Page ---
const Blogs = () => {
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [difficulty, setDifficulty] = useState("");
  const blogs = getBlogs({ query, difficulty });

  const handleToggle = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderCard = (blog: Blog) =>
    expandedId === blog.id ? (
      <FeaturedCard
        key={blog.id}
        blog={blog}
        onClick={() => handleToggle(blog.id)}
      />
    ) : (
      <MiniCard
        key={blog.id}
        blog={blog}
        onClick={() => handleToggle(blog.id)}
      />
    );
  const handleClear = () => {
    setQuery("");
    setDifficulty("");
  };

  return (
    <div className="container">
      <div className="min-h-screen text-white p-8 flex flex-col gap-6">
        {/* Header */}
        <h3 className="text-white font-bold">All Articles</h3>

        {/* Search + Filter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute top-1/2 -translate-y-1/2 left-4 text-zinc-500"
            />
            <input
              type="text"
              placeholder="Search articles, authors, or tags..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white/30 transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-zinc-400 hover:border-white/20 transition-colors">
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        {/* Result count */}
        <p className="text-zinc-500 text-sm">
          Showing{" "}
          <span className="text-white font-semibold">{blogs.length}</span> of{" "}
          <span className="text-white font-semibold">
            {getBlogs({}).length}
          </span>{" "}
          articles
        </p>

        {/* Masonry Grid */}

        {blogs.length === 0 ? (
          <EmptyState onClear={handleClear} />
        ) : (
          <div className="grid grid-cols-3 gap-4">{blogs.map(renderCard)}</div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
