export const metadata = {
  title: 'Blog',
  description:
    'Read articles by Aaditya Karki on web development, Next.js, React, MongoDB, cybersecurity, and the lessons learned from building real-world projects.',
  alternates: { canonical: 'https://aadityakarki.com.np/blogs' },
  openGraph: {
    title: 'Blog by Aaditya Karki | Web Dev & Cybersecurity Articles',
    description:
      'Articles on full-stack web development, Next.js, React, MongoDB, Tailwind CSS, and cybersecurity — written by Aaditya Karki from Kathmandu, Nepal.',
    url: 'https://aadityakarki.com.np/blogs',
  },
};

export default function BlogsLayout({ children }) {
  return children;
}