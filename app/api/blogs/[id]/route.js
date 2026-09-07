import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import Blog from '../../../../lib/models/Blog';
import { requireAdmin, slugify } from '../../../../lib/admin-auth';

export async function PATCH(request, { params }) {
  const { response } = await requireAdmin();
  if (response) return response;
  try {
    const body = await request.json();
    await connectToDatabase();
    const updates = { title: body.title?.trim(), slug: slugify(body.slug || body.title || ''), excerpt: body.excerpt?.trim(), content: body.content?.trim(), coverImage: body.coverImage || '', tags: Array.isArray(body.tags) ? body.tags : [], published: Boolean(body.published) };
    if (updates.published) updates.publishedAt = new Date();
    const blog = await Blog.findByIdAndUpdate(params.id, updates, { new: true, runValidators: true });
    if (!blog) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    return NextResponse.json(blog);
  } catch (error) {
    const status = error.code === 11000 ? 409 : 500;
    return NextResponse.json({ error: status === 409 ? 'That slug is already in use' : 'Unable to update blog' }, { status });
  }
}

export async function DELETE(request, { params }) {
  const { response } = await requireAdmin();
  if (response) return response;
  try {
    await connectToDatabase();
    const result = await Blog.findByIdAndDelete(params.id);
    if (!result) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to delete blog' }, { status: 500 });
  }
}