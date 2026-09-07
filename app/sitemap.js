// app/sitemap.js
// Next.js App Router generates /sitemap.xml automatically from this file

import connectToDatabase from '../lib/mongodb';
import Blog from '../lib/models/Blog';

const SITE_URL = 'https://aadityakarki.com.np';

export default async function sitemap() {
  // Static pages
  const staticRoutes = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
  ];

  // Dynamic blog post routes
  let blogRoutes = [];
  try {
    await connectToDatabase();
    const posts = await Blog.find({ published: true })
      .select('slug updatedAt createdAt publishedAt')
      .lean();

    blogRoutes = posts.map((post) => ({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt || post.createdAt || new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  } catch (err) {
    console.error('Sitemap: could not load blog posts', err);
  }

  return [...staticRoutes, ...blogRoutes];
}
