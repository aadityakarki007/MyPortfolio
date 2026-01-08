export default function Footer() {
  return (
    <footer className="bg-dark border-t border-gray-800 py-6 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-400 px-6">
        <p>© {new Date().getFullYear()} Aaditya Karki. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="mailto:example@example.com">Email</a>
        </div>
      </div>
    </footer>
  );
}
