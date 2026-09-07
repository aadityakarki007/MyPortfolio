export const metadata = {
  title: 'About',
  description:
    'Learn about Aaditya Karki — a Full-Stack Web Developer and Computer Science student at IIMS College, Kathmandu, Nepal. Passionate about React, Next.js, MongoDB, and cybersecurity.',
  alternates: { canonical: 'https://aadityakarki.com.np/about' },
  openGraph: {
    title: 'About Aaditya Karki | Full-Stack Web Developer',
    description:
      'Aaditya Karki is a Full-Stack Web Developer from Kathmandu, Nepal studying at IIMS College. Passionate about the MERN stack, Next.js, and cybersecurity.',
    url: 'https://aadityakarki.com.np/about',
  },
};

export default function About() {

  return (
    <main className="min-h-screen px-6 py-16 md:px-12 lg:px-24 max-w-3xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 tracking-tight">
        About Me
      </h1>

      <div className="space-y-16">
        {/* Introduction */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Background
          </h2>
          <div className="space-y-5 text-gray-600 leading-relaxed text-lg">
            <p>
              I'm a web developer based in Kathmandu, currently studying at
              Kathmandu Model College. I got into web development around two
              years ago after building my first website with HTML and CSS.
            </p>
            <p>
              Since then, I've learned JavaScript, React, and Next.js through
              online courses and building projects. Most of what I know comes
              from experimenting and solving problems as they come up.
            </p>
            <p>
              I like turning ideas into actual working websites. There's always
              something new to figure out, which keeps it interesting.
            </p>
          </div>
        </section>

        {/* Education */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Education
          </h2>
          <div className="border-l-2 border-gray-300 pl-6 py-2">
            <h3 className="text-xl font-medium text-gray-900">
              Kathmandu Model College
            </h3>
            <p className="text-gray-500 mt-2 mb-4">
              Currently enrolled
            </p>
            <p className="text-gray-600 leading-relaxed">
              Balancing coursework with learning web development through
              online resources and personal projects.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Skills & Tools
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-gray-900 mb-3 text-lg">
                Frontend Development
              </h3>
              <p className="text-gray-600 leading-relaxed">
                HTML, CSS, JavaScript, React, Next.js
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3 text-lg">
                CSS Frameworks
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Tailwind CSS, Bootstrap
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3 text-lg">
                Backend & Database
              </h3>
              <p className="text-gray-600 leading-relaxed">
                MongoDB (currently learning)
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3 text-lg">
                Other Tools
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Git, GitHub, VS Code
              </p>
            </div>
          </div>
        </section>

        {/* What I'm Learning */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Currently Learning
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Right now I'm focusing on getting better at React and Next.js,
            and starting to learn backend development with MongoDB. Also
            working on writing cleaner, more maintainable code.
          </p>
        </section>

        {/* Outside of Coding */}
        <section className="pb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            When I'm Not Coding
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            I spend time with friends, keep up with tech news, and play
            video games. Also enjoy exploring different parts of Kathmandu
            when I get the chance.
          </p>
        </section>
      </div>
    </main>
  );
}