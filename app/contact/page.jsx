export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with Aaditya Karki — Full-Stack Web Developer based in Kathmandu, Nepal. Available for freelance projects, collaborations, and new opportunities.',
  alternates: { canonical: 'https://aadityakarki.com.np/contact' },
  openGraph: {
    title: 'Contact Aaditya Karki | Freelance Web Developer Nepal',
    description:
      'Reach out to Aaditya Karki for web development projects, freelance work, or collaborations. Based in Kathmandu, Nepal.',
    url: 'https://aadityakarki.com.np/contact',
  },
};

export default function Contact() {
  const contactMethods = [
    {
      title: "Email",
      value: "aaditya.karki@example.com",
      description: "Best way to reach me for project inquiries",
      href: "mailto:aaditya.karki@example.com",
      icon: "📧",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "LinkedIn",
      value: "linkedin.com/in/aadityakarki",
      description: "Connect with me professionally",
      href: "https://www.linkedin.com/in/aadityakarki/",
      icon: "💼",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "GitHub",
      value: "github.com/aadityakarki007",
      description: "Check out my code and projects",
      href: "https://github.com/aadityakarki007/",
      icon: "👨‍💻",
      color: "from-gray-700 to-gray-800"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="px-6 py-16 md:px-12 lg:px-24 bg-gradient-to-br from-green-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
            Let's Connect
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
            Have a project in mind or just want to chat about web development? 
            I'd love to hear from you. I usually respond within a day or two.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="px-6 py-16 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <div className="grid gap-6">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group block border-2 border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center text-3xl flex-shrink-0`}>
                  {method.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {method.title}
                  </h2>
                  <p className="text-lg text-blue-600 font-medium mb-3">
                    {method.value}
                  </p>
                  <p className="text-gray-600">
                    {method.description}
                  </p>
                </div>
                <svg 
                  className="w-6 h-6 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Location Info */}
      <section className="px-6 py-16 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-10 border-2 border-gray-300">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
              📍
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Based in Kathmandu, Nepal
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                I'm currently studying at Kathmandu Model College and available 
                for remote work opportunities. Open to freelance projects, 
                internships, and entry-level positions.
              </p>
              <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium">
                Open to remote work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Availability Card */}
      <section className="px-6 py-16 md:px-12 lg:px-24 max-w-4xl mx-auto">
        <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-10 md:p-12 text-white text-center shadow-2xl overflow-hidden">
          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Looking for Opportunities
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto">
              I'm actively looking for entry-level web development positions or 
              internships where I can learn from experienced developers and 
              contribute to real projects. If you think there might be a good fit, 
              let's talk!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:aaditya.karki@example.com"
                className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                Send Me an Email
              </a>
              <a 
                href="/projects"
                className="inline-block px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
              >
                View My Work
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}