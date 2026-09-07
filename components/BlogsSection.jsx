"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BlogsSection() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLatestBlogs() {
      try {
        const res = await fetch("/api/blogs?limit=3");
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();
        setBlogs(data.blogs || []);
      } catch (err) {
        console.error("Error fetching latest blogs:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLatestBlogs();
  }, []);

  return (
    <section id="blogs" className="max-w-6xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-12">
        <div>
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">
            Thoughts & Insights
          </p>
          <h2 className="text-3xl font-bold text-white">Latest Blog Posts</h2>
        </div>
        <Link
          href="/blogs"
          className="text-accent hover:underline text-sm font-medium flex items-center gap-1 group"
        >
          View All Posts <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-white/10 bg-white/[0.02] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="mb-4 h-44 rounded-xl bg-white/5" />
                <div className="mb-3 h-4 w-1/3 rounded bg-white/5" />
                <div className="mb-2 h-6 w-3/4 rounded bg-white/5" />
                <div className="h-4 w-full rounded bg-white/5" />
              </div>
              <div className="mt-6 h-4 w-1/2 rounded bg-white/5" />
            </div>
          ))}
        </div>
      )}

      {!loading && blogs.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
          <span className="text-4xl mb-3 block">✍️</span>
          <h3 className="text-lg font-bold text-white mb-1">No articles published yet</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            I'm currently drafting new content on full-stack development, cybersecurity, and engineering best practices.
          </p>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent border border-accent/30 bg-accent/5 px-5 py-2.5 rounded-full hover:bg-accent/10 transition-colors"
          >
            Visit Blog Page →
          </Link>
        </div>
      )}

      {!loading && blogs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog) => {
            const date = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });
            return (
              <article
                key={blog._id.toString()}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_15px_30px_-10px_rgba(103,232,249,0.15)]"
              >
                <div className="relative h-48 overflow-hidden bg-gray-900">
                  {blog.coverImage ? (
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 via-blue-500/5 to-purple-500/10">
                      <span className="text-3xl opacity-30">📝</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-darkbg/80 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {blog.tags && blog.tags.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {blog.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-accent/20 bg-accent/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-accent line-clamp-2">
                    <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                  </h3>

                  <p className="mb-6 flex-1 text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {blog.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-gray-500">
                    <span>{date}</span>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="font-medium text-accent hover:underline flex items-center gap-0.5"
                    >
                      Read Article →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
