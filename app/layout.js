import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Aaditya Karki - Web Developer',
  description: 'Web developer based in Kathmandu, specializing in React and Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}