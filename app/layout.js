// app/layout.jsx
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Aaditya Karki | Web Developer',
  description: 'Professional web developer portfolio of Aaditya Karki',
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
