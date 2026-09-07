export const metadata = {
  title: 'Projects',
  description:
    'Browse web development projects by Aaditya Karki — including full-stack MERN apps, e-commerce platforms, and interactive frontend projects built with Next.js, React, and Tailwind CSS.',
  alternates: { canonical: 'https://aadityakarki.com.np/projects' },
  openGraph: {
    title: 'Projects by Aaditya Karki | Full-Stack Developer Nepal',
    description:
      'Explore web projects built by Aaditya Karki: e-commerce apps, portfolio sites, and more using React, Next.js, MongoDB, and Cloudinary.',
    url: 'https://aadityakarki.com.np/projects',
  },
};

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Built my personal portfolio using Next.js and Tailwind CSS. This project helped me learn about the App Router, component organization, and responsive design. It's a simple site but gave me good practice with modern React patterns.",
      tech: ["Next.js", "Tailwind CSS", "React"],
      github: "#",
      live: "#"
    },
    {
      title: "Task Manager App",
      description: "A basic to-do list application where users can add, edit, and delete tasks. Built with React to practice state management and component lifecycle. Uses local storage to save tasks between sessions.",
      tech: ["React", "JavaScript", "CSS"],
      github: "#",
      live: null
    },
    {
      title: "Weather Dashboard",
      description: "Simple weather app that fetches data from a weather API and displays current conditions. Helped me learn about working with APIs, handling async operations, and displaying dynamic data.",
      tech: ["JavaScript", "HTML", "CSS", "API"],
      github: "#",
      live: "#"
    },
    {
      title: "Restaurant Landing Page",
      description: "Responsive landing page for a fictional restaurant. Focused on creating a clean layout with good typography and mobile responsiveness. Used Bootstrap for the grid system and components.",
      tech: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      github: "#",
      live: "#"
    }
  ];

  return (
    <main className="min-h-screen px-6 py-16 md:px-12 lg:px-24 max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Projects
        </h1>
        <p className="text-gray-600 max-w-2xl">
          Here are some projects I've worked on while learning web development. 
          Most of these are practice projects that helped me understand different 
          concepts and tools.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <article 
            key={index} 
            className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              {project.title}
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((tech, i) => (
                <span 
                  key={i} 
                  className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-sm">
              {project.github && (
                <a 
                  href={project.github} 
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  View Code →
                </a>
              )}
              {project.live && (
                <a 
                  href={project.live} 
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Live Demo →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-gray-700">
          I'm always working on new projects to learn and improve. You can find 
          more of my work and experiments on my{' '}
          <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
            GitHub profile
          </a>.
        </p>
      </div>
    </main>
  );
}