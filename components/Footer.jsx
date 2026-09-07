import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gray-800 py-6 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-400 px-6 gap-4">
        <p>© {new Date().getFullYear()} Aaditya Karki. All rights reserved.</p>
        <div className="flex items-center space-x-4">
          <Link href="/blogs" className="hover:text-accent transition-colors">
            Blog
          </Link>
          <a href="https://github.com/aadityakarki007/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/aadityakarki/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            LinkedIn
          </a>
          <a href="https://www.upwork.com/freelancers/~014f92e58420cc929e" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
            Upwork
          </a>
        </div>
      </div>
    </footer>
  );
}
