import Link from "next/link";
import { notFound } from "next/navigation";
import connectToDatabase from "../../../lib/mongodb";
import Blog from "../../../lib/models/Blog";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  try {
    await connectToDatabase();
    const blog = await Blog.findOne({ slug: params.slug, published: true }).lean();
    if (!blog) return {};
    return {
      title: blog.title + " | Aaditya Karki",
      description: blog.excerpt,
      openGraph: {
        title: blog.title,
        description: blog.excerpt,
        images: blog.coverImage ? [blog.coverImage] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function BlogArticle({ params }) {
  let blog;
  try {
    await connectToDatabase();
    blog = await Blog.findOne({ slug: params.slug, published: true }).lean();
  } catch (error) {
    console.error("Unable to load blog article", error);
  }
  if (!blog) notFound();

  const date = new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric",
  });

  return (
    <main className="min-h-screen bg-darkbg text-white">
      <section className="relative overflow-hidden px-6 pb-16 pt-36">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <Link href="/blogs" className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-accent">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </Link>
          {blog.tags && blog.tags.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-accent/20 bg-accent/5 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-6xl">{blog.title}</h1>
          <p className="mb-8 text-xl leading-8 text-gray-400">{blog.excerpt}</p>
          <p className="text-sm text-gray-600">{date}</p>
        </div>
      </section>
      {blog.coverImage && (
        <div className="mx-auto max-w-5xl overflow-hidden px-6 pb-16">
          <img src={blog.coverImage} alt={blog.title} className="h-auto w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      )}
      <article className="mx-auto max-w-3xl px-6 pb-32">
        <div className="whitespace-pre-wrap text-lg leading-9 text-gray-300">{blog.content}</div>
        <div className="mt-16 border-t border-white/10 pt-10">
          <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition-colors hover:text-accent">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </Link>
        </div>
      </article>
    </main>
  );
}
