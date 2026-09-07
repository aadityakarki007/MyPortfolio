// app/robots.js
// Next.js App Router generates /robots.txt automatically from this file

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/'],
      },
    ],
    sitemap: 'https://aadityakarki.com.np/sitemap.xml',
    host: 'https://aadityakarki.com.np',
  };
}
