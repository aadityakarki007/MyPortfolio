"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchBlogs = useCallback(async (pageNum, append) => {
    try {
      const params = new URLSearchParams({ page: String(pageNum), limit: "6" });
      const res = await fetch("/api/blogs?" + params.toString());
      if (!res.ok) throw new Error("Failed");
      const data = await res.json();
      setBlogs((prev) => (append ? [...prev, ...data.blogs] : data.blogs));
      setHasMore(data.hasMore);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => { fetchBlogs(1, false); }, [fetchBlogs]);

  function loadMore() {
    const next = page + 1;
    setPage(next);
    setLoadingMore(true);
    fetchBlogs(next, true);
  }

  return (
    <main className="min-h-screen bg-darkbg text-white">
      <section className="relative overflow-hidden px-6 pb-20 pt-36">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
          <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-blue-500/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <p className="mb-4 inline-block rounded-full border border-accent/20 bg-accent/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Notes from the build
          </p>
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            The{" "}
            <span className="bg-gradient-to-r from-accent to-blue-400 bg-clip-text text-transparent">Blog.</span>
          </h1>
          <p className="max-w-xl text-lg leading-8 text-gray-400">
            Writing about web development, security, the tools I use, and the lessons hiding inside shipped projects.
          </p>
        </div>
      </section>

      <section className="px-6 pb-32">
        <div className="mx-auto max-w-6xl">
          {loading && (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-white/5 bg-white/[0.02] p-6">
                  <div className="mb-4 h-48 rounded-lg bg-white/5" />
                  <div className="mb-3 h-4 w-2/3 rounded bg-white/5" />
                  <div className="mb-2 h-6 rounded bg-white/5" />
                  <div className="h-4 w-1/2 rounded bg-white/5" />
                </div>
              ))}
            </div>
          )}
          {!loading && blogs.length === 0 && (
            <div className="flex min-h-[30vh] flex-col items-center justify-center text-center">
              <p className="mb-4 text-5xl">&#128221;</p>
              <h2 className="mb-2 text-2xl font-bold">Nothing yet</h2>
              <p className="text-gray-500">Check back soon &mdash; posts are coming!</p>
            </div>
          )}
          {!loading && blogs.length > 0 && (
            <>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog, i) => (
                  <BlogCard key={blog._id.toString()} blog={blog} index={i} />
                ))}
              </div>
              {hasMore && (
                <div className="mt-16 flex justify-center">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="rounded-full border border-accent/30 bg-accent/5 px-10 py-4 text-sm font-semibold text-white transition-all hover:border-accent hover:bg-accent/10 disabled:opacity-50"
                  >
                    {loadingMore ? "Loading..." : "Load more posts"}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

function BlogCard({ blog, index }) {
  const date = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
    year: "numeric", month: "short", day: "numeric",
  });
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.03] transition-all duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_20px_60px_-15px_rgba(103,232,249,0.15)]"
      style={{ animationDelay: (index * 60) + "ms" }}
    >
      <div className="relative h-52 overflow-hidden">
        {blog.coverImage ? (
          <img src={blog.coverImage} alt={blog.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/10 via-blue-500/5 to-purple-500/10">
            <span className="text-4xl opacity-30">&#128221;</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-darkbg/80 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {blog.tags && blog.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {blog.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="rounded-full border border-accent/20 bg-accent/5 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                {tag}
              </span>
            ))}
          </div>
        )}
        <h2 className="mb-3 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-accent">
          {blog.title}
        </h2>
        <p className="mb-6 flex-1 line-clamp-3 text-sm leading-7 text-gray-400">{blog.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{date}</span>
          <Link href={"/blogs/" + blog.slug} className="font-semibold text-white transition-colors hover:text-accent">
            Read article &#8594;
          </Link>
        </div>
      </div>
    </article>
  );
}
