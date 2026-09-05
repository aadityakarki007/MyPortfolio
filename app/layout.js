// app/layout.jsx
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  metadataBase: new URL('https://aadityakarki.com.np'),

  title: 'Aaditya Karki | Web Developer',
  description: 'Professional web developer portfolio of Aaditya Karki',

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },

  openGraph: {
    title: 'Aaditya Karki | Web Developer',
    description: 'Professional web developer portfolio of Aaditya Karki',
    type: 'website',
    images: [
      {
        url: '/ak.png',
        width: 1200,
        height: 630,
        alt: 'Aaditya Karki | Web Developer',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Aaditya Karki | Web Developer',
    description: 'Professional web developer portfolio of Aaditya Karki',
    images: ['/ak.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-darkbg text-white antialiased selection:bg-accent selection:text-black">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
