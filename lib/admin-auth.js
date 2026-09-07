import { currentUser } from '@clerk/nextjs/server';

export async function requireAdmin() {
  const user = await currentUser();

  if (!user) {
    return { user: null, response: Response.json({ error: 'Unauthorized' }, { status: 401 }) };
  }

  if (user.publicMetadata?.role !== 'aaditya') {
    return { user: null, response: Response.json({ error: 'Admin access required' }, { status: 403 }) };
  }

  return { user, response: null };
}

export function slugify(value) {
  return value.toString().toLowerCase().trim().replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
}