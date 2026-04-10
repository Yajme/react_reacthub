import { Zap } from "lucide-react";
import { MetricCard } from "../components/card";
import { iconMap } from "../utils/iconMap.ts";
import {
  FileText,
  User,
  Tag,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Copy,
  Star,
  Play,
} from "lucide-react";
import { getBlogs } from "../data";
import { NavLink } from "react-router-dom";
const metricData = [
  { id: 1, label: "articles", value: 50, Icon: FileText },
  { id: 2, label: "Authors", value: 12, Icon: User },
  { id: 3, label: "Topics", value: 8, Icon: Tag },
];
export const getFromColor = (color: string): string => {
  return color.split(" ")[0].replace("from-", "bg-");
};
const Dashboard = () => {
  const featured = getBlogs({ limit: 2, difficulty: "advanced" });
  const recent = getBlogs({ limit: 3 });
  const spotlight = featured[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(spotlight?.codeSnippet ?? "");
  };
  return (
    <section>
      <div className="container">
        <div
          id="hero"
          className="rounded-2xl my-6 py-12 bg-indigo-950 
bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] 
            from-purple-900/40 via-transparent to-transparent 
            border border-slate-800 text-zinc-300"
        >
          <small className="flex items-center gap-3 font-bold mb-2 ml-8">
            <span className="text-amber-400">
              <Zap />
            </span>
            New: React 19 Compiler
          </small>
          <h2 className="mb-4 text-white ml-8">Master Modern React</h2>
          <p className="text-2xl max-w-3xl mb-4 text-slate-500 ml-8">
            Deep dives into React internals, hooks, patterns, and the ecosystem.
            Written by core team members and industry experts.
          </p>
          <div className="flex gap-8 items-center ml-8">
            <NavLink to="/article" className="btn btn--primary">
              Explore Articles &rarr;
            </NavLink>
            <NavLink to="/playground" className="btn btn--secondary">
              Try Playground
            </NavLink>
          </div>
        </div>
      </div>
      <div className="container my-12">
        <div className="grid grid-cols-3 gap-3">
          {metricData.map((metric) => (
            <MetricCard
              label={metric.label}
              Icon={metric.Icon}
              value={metric.value}
            />
          ))}
        </div>
      </div>
      <div className="container">
        <div className="min-h-screen  text-white p-8 flex flex-col gap-10">
          {/* Featured Deep Dives */}
          <section className="flex flex-col gap-4">
            <h6 className="text-white font-bold flex items-center gap-2">
              <Star size={16} className="text-yellow-400" />
              Featured Deep Dives
            </h6>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featured.map((blog) => {
                const Icon = iconMap[blog.icon as string] ?? iconMap["Zap"];
                return (
                  <div
                    key={blog.id}
                    className={`${getFromColor(blog.color)}  border border-white/10 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/20 transition-all duration-300 cursor-pointer group`}
                  >
                    {/* Top Row */}
                    <div className="flex items-start justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl bg-linear-to-br ${blog.color} flex items-center justify-center shrink-0`}
                      >
                        <Icon size={18} className="text-white" />
                      </div>
                      <span className="text-xs text-zinc-400 border border-white/10 rounded-full px-3 py-1">
                        {blog.difficulty}
                      </span>
                    </div>

                    {/* Title + Excerpt */}
                    <div className="flex flex-col gap-2">
                      <h5 className="text-white font-bold leading-snug group-hover:text-indigo-400 transition-colors duration-200">
                        {blog.title}
                      </h5>
                      <p className="text-zinc-400 text-sm leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-linear-to-br from-orange-400 to-red-500 flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {blog.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="text-white text-xs font-semibold">
                            {blog.author}
                          </p>
                          <p className="text-zinc-500 text-xs">{blog.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-zinc-400 text-xs">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {blog.readTime}
                        </span>
                        <NavLink to={`/article/${blog.id}`}>
                          <ArrowUpRight
                            size={16}
                            className="group-hover:text-indigo-400 transition-colors duration-200"
                          />
                        </NavLink>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recently Published */}
            <section className="flex flex-col gap-4">
              <h6 className="text-white font-bold flex items-center gap-2">
                <TrendingUp size={16} className="text-green-400" />
                Recently Published
              </h6>

              <div className="flex flex-col gap-3">
                {recent.map((blog) => {
                  const Icon = iconMap[blog.icon as string] ?? iconMap["Zap"];
                  return (
                    <NavLink
                      to={`/article/${blog.id}`}
                      key={blog.id}
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-start gap-4 hover:border-white/20 transition-all duration-300 cursor-pointer group"
                    >
                      {/* Icon */}
                      <div
                        className={`w-9 h-9 rounded-xl bg-linear-to-br ${blog.color} flex items-center justify-center shrink-0`}
                      >
                        <Icon size={16} className="text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-1.5">
                        <p className="text-white text-sm font-semibold group-hover:text-indigo-400 transition-colors duration-200">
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
                    </NavLink>
                  );
                })}
              </div>
            </section>

            {/* Code Spotlight */}
            <section className="flex flex-col gap-4">
              <h6 className="text-white font-bold">Code Spotlight</h6>

              <div className="bg-[#111827] border border-white/10 rounded-2xl overflow-hidden flex flex-col flex-1">
                {/* Code Editor Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-zinc-500 text-xs ml-2">jsx</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-zinc-400 hover:text-white transition-colors">
                      <Play size={14} />
                    </button>
                    <button
                      onClick={handleCopy}
                      className="text-zinc-400 hover:text-white transition-colors"
                    >
                      <Copy size={14} />
                    </button>
                  </div>
                </div>

                {/* Code Content */}
                <pre className="p-4 text-xs text-zinc-300 leading-relaxed overflow-x-auto flex-1">
                  <code>{spotlight?.codeSnippet}</code>
                </pre>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
