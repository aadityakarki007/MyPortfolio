import { NextResponse } from 'next/server';
import connectToDatabase from '../../../../lib/mongodb';
import Blog from '../../../../lib/models/Blog';
import { requireAdmin } from '../../../../lib/admin-auth';

export async function GET() {
  const { response } = await requireAdmin();
  if (response) return response;
  try {
    await connectToDatabase();
    return NextResponse.json(await Blog.find().sort({ createdAt: -1 }).lean());
  } catch (error) {
    return NextResponse.json({ error: 'Unable to load posts' }, { status: 500 });
  }
}