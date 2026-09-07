"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SignOutButton, useUser } from "@clerk/nextjs";

const EMPTY = { title: "", slug: "", excerpt: "", content: "", coverImage: "", tags: "", published: false };

function Toast({ message, type }) {
  if (!message) return null;
  const ok = type !== "error";
  return (
    <div className={"fixed right-6 top-6 z-50 flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-medium shadow-2xl " + (ok ? "border border-accent/30 bg-accent/10 text-accent" : "border border-red-500/30 bg-red-500/20 text-red-300")}>
      <span>{ok ? "\u2713" : "\u2717"}</span>
      {message}
    </div>
  );
}

function Field({ label, name, value, onChange, type, rows, required, placeholder }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">
        {label}{required && <span className="ml-1 text-red-400">*</span>}
      </label>
      {type === "textarea" ? (
        <textarea name={name} value={value} onChange={onChange} placeholder={placeholder} rows={rows || 4} required={required} className="admin-input resize-none" />
      ) : (
        <input name={name} value={value} onChange={onChange} placeholder={placeholder} type={type || "text"} required={required} className="admin-input" />
      )}
    </div>
  );
}

export default function AdminPage() {
  const { user } = useUser();
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);

  function showToast(message, type) {
    setToast({ message, type: type || "success" });
    setTimeout(() => setToast({ message: "", type: "" }), 3500);
  }

  async function loadPosts() {
    try {
      const res = await fetch("/api/admin/blogs");
      if (res.ok) setPosts(await res.json());
    } catch { }
  }

  useEffect(() => { loadPosts(); }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function startEdit(post) {
    setEditingId(post._id);
    setForm({ ...post, tags: (post.tags || []).join(", ") });
    setPreview(post.coverImage || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() { setEditingId(null); setForm(EMPTY); setPreview(""); }

  async function uploadImage(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const sigRes = await fetch("/api/upload-signature", { method: "POST" });
      const sig = await sigRes.json();
      const fd = new FormData();
      fd.append("file", file);
      fd.append("api_key", sig.apiKey);
      fd.append("timestamp", sig.timestamp);
      fd.append("signature", sig.signature);
      fd.append("folder", "aaditya-blogs");
      const upRes = await fetch("https://api.cloudinary.com/v1_1/" + sig.cloudName + "/image/upload", { method: "POST", body: fd });
      const up = await upRes.json();
      setForm((f) => ({ ...f, coverImage: up.secure_url }));
      setPreview(up.secure_url);
      showToast("Image uploaded!");
    } catch { showToast("Image upload failed.", "error"); }
    finally { setUploading(false); }
  }

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    const payload = { ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) };
    try {
      const url = editingId ? "/api/blogs/" + editingId : "/api/blogs";
      const method = editingId ? "PATCH" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await res.json();
      if (!res.ok) { showToast(result.error || "Could not save post.", "error"); return; }
      showToast(editingId ? "Post updated!" : "Post published!");
      cancelEdit();
      loadPosts();
    } catch { showToast("Network error.", "error"); }
    finally { setBusy(false); }
  }

  async function deletePost(id, title) {
    if (!window.confirm("Delete post \"" + title + "\"?")) return;
    try {
      await fetch("/api/blogs/" + id, { method: "DELETE" });
      showToast("Post deleted.");
      loadPosts();
    } catch { showToast("Could not delete post.", "error"); }
  }

  return (
    <>
      <Toast message={toast.message} type={toast.type} />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 text-white">
        <header className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.35em] text-accent"></p>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Blog Studio</h1>
            <p className="mt-1 text-sm text-gray-500">
              {user && user.primaryEmailAddress ? user.primaryEmailAddress.emailAddress : "Loading..."}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/blogs" className="text-gray-400 transition-colors hover:text-white">View live blog</Link>
            <SignOutButton>
              <button className="rounded-lg border border-white/15 px-4 py-2 text-gray-300 transition-colors hover:border-red-500/50 hover:text-red-400">
                Sign out
              </button>
            </SignOutButton>
          </div>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">{editingId ? "Edit post" : "New post"}</h2>
              {editingId && <button onClick={cancelEdit} className="text-sm text-gray-500 hover:text-white">Cancel</button>}
            </div>
            <form onSubmit={onSubmit} className="space-y-5">
              <Field label="Title" name="title" value={form.title} onChange={handleChange} required placeholder="Post title..." />
              <Field label="Slug" name="slug" value={form.slug} onChange={handleChange} placeholder="auto-generated-from-title" />
              <Field label="Excerpt" name="excerpt" value={form.excerpt} onChange={handleChange} type="textarea" rows={3} required placeholder="Short description..." />
              <Field label="Content" name="content" value={form.content} onChange={handleChange} type="textarea" rows={14} required placeholder="Write your full post here..." />
              <Field label="Tags (comma separated)" name="tags" value={form.tags} onChange={handleChange} placeholder="nextjs, mongodb, security" />

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">Cover image</label>
                <label className={"relative flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-all " + (uploading ? "border-accent/40 bg-accent/5" : "border-white/10 bg-white/[0.03] hover:border-accent/30 hover:bg-accent/5")}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    {uploading ? (
                      <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{uploading ? "Uploading..." : "Upload cover image"}</p>
                    <p className="text-xs text-gray-500">PNG, JPG, WebP up to 10 MB</p>
                  </div>
                  <input type="file" accept="image/*" onChange={uploadImage} className="hidden" disabled={uploading} />
                </label>
                {preview && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-white/10">
                    <img src={preview} alt="Preview" className="h-40 w-full object-cover" />
                  </div>
                )}
              </div>

              <label className="flex cursor-pointer items-center gap-3">
                <div className="relative h-6 w-11">
                  <input type="checkbox" name="published" checked={form.published} onChange={handleChange} className="sr-only" />
                  <div className={"absolute inset-0 rounded-full transition-colors " + (form.published ? "bg-accent" : "bg-white/10")} />
                  <div className={"absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform " + (form.published ? "translate-x-5" : "translate-x-0.5")} />
                </div>
                <span className="text-sm text-gray-300">Publish immediately</span>
              </label>

              <button type="submit" disabled={busy || uploading} className="w-full rounded-xl bg-accent py-3.5 text-sm font-bold text-darkbg transition-all hover:brightness-110 disabled:opacity-50">
                {busy ? "Saving..." : editingId ? "Update post" : "Publish post"}
              </button>
            </form>
          </section>

          <section>
            <h2 className="mb-5 text-xl font-bold">
              All posts <span className="ml-1 text-sm font-normal text-gray-500">({posts.length})</span>
            </h2>
            {posts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center text-gray-500">
                No posts yet. Create your first one!
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => (
                  <div key={post._id} className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 transition-colors hover:border-white/15">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold text-white">{post.title}</h3>
                        <p className="mt-1 truncate text-xs text-gray-500">/blogs/{post.slug}</p>
                        <span className={"mt-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider " + (post.published ? "bg-emerald-500/10 text-emerald-400" : "bg-yellow-500/10 text-yellow-400")}>
                          {post.published ? "Published" : "Draft"}
                        </span>
                      </div>
                      <div className="flex shrink-0 gap-2 text-sm">
                        <button onClick={() => startEdit(post)} className="rounded-lg px-3 py-1.5 text-accent transition-colors hover:bg-accent/10">Edit</button>
                        <button onClick={() => deletePost(post._id, post.title)} className="rounded-lg px-3 py-1.5 text-gray-500 transition-colors hover:bg-red-500/10 hover:text-red-400">Delete</button>
                      </div>
                    </div>
                    {post.coverImage && (
                      <img src={post.coverImage} alt="" className="mt-3 h-24 w-full rounded-lg object-cover opacity-60 transition-opacity group-hover:opacity-80" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
