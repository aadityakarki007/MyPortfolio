import { NextResponse } from 'next/server';
import connectToDatabase from '../../../lib/mongodb';
import Blog from '../../../lib/models/Blog';
import { requireAdmin, slugify } from '../../../lib/admin-auth';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '9', 10)));
    const skip = (page - 1) * limit;

    await connectToDatabase();
    const [blogs, total] = await Promise.all([
      Blog.find({ published: true })
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Blog.countDocuments({ published: true }),
    ]);
    return NextResponse.json({ blogs, total, page, limit, hasMore: skip + blogs.length < total });
  } catch (error) {
    console.error('Unable to load blogs', error);
    return NextResponse.json({ error: 'Unable to load blogs' }, { status: 500 });
  }
}

export async function POST(request) {
  const { user, response } = await requireAdmin();
  if (response) return response;

  try {
    const body = await request.json();
    const title = body.title?.trim();
    const slug = slugify(body.slug || title || '');
    if (!title || !body.excerpt?.trim() || !body.content?.trim() || !slug) {
      return NextResponse.json({ error: 'Title, excerpt, and content are required' }, { status: 400 });
    }
    await connectToDatabase();
    const blog = await Blog.create({ title, slug, excerpt: body.excerpt.trim(), content: body.content.trim(), coverImage: body.coverImage || '', tags: Array.isArray(body.tags) ? body.tags : [], published: Boolean(body.published), publishedAt: body.published ? new Date() : undefined, authorId: user.id });
    return NextResponse.json(blog, { status: 201 });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 500;
    return NextResponse.json({ error: status === 409 ? 'That slug is already in use' : 'Unable to create blog' }, { status });
  }
}