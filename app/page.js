"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import BlogsSection from "../components/BlogsSection";

const SKILLS = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "Tailwind", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
];

const PROJECTS = [
  {
    title: "Event Handling Website",
    description: "A website built using HTML, CSS, and JavaScript to demonstrate interactive event handling, responsive design, and dynamic user interactions.",
    image: "/event.png",
    live: "https://aaditya-event-hub.vercel.app/",
    repo: "https://github.com/aadityakarki007/EventHub",
    tags: ["Html", "Css", "Javascript", "Tailwind"],
  },
  {
    title: "Hamro eShop – Full-Stack E-Commerce",
    description: "A full-stack e-commerce website built with Next.js, featuring server-side rendering, dynamic product pages, and Clerk authentication.",
    image: "/eshop1.png",
    live: "https://www.hamroeshop.com/",
    tags: ["React", "Next.js", "Tailwind", "MongoDB", "Cloudinary", "ClerkJS"],
  },
];

const EXPERIENCE = [
  {
    company: "Freelance",
    role: "Full Stack Developer",
    duration: "2024 - Present",
    desc: "Developing custom web solutions for local clients in Kathmandu using the MERN stack.",
  },
  {
    company: "Personal Projects",
    role: "Web Contributor",
    duration: "2022 - Present",
    desc: "Built over 15+ responsive websites focusing on UI/UX and frontend performance.",
  },

  
{
  company: "Anonymous",
  role: "Offensive & Defensive Security",
  duration: "2025-Present",
  desc: "Vulnerability research and responsible disclosure via Bugcrowd, HackerOne, PKCERT, and Devs Nepal.",
},

];

const EDUCATION = [
  {
    institution: "IIMS College",
    degree: "Bachelor of Computer Science (Hons) with Cyber Security",
    duration: "Currently pursuing",
    description: "Building a strong foundation in software development, computer science, and practical cybersecurity alongside hands-on web projects.",
  },
  {
    institution: "Kathmandu Model College",
    degree: "Science",
    duration: "2024 - 2026",
    description: "Studied science with a focus on developing analytical thinking and a strong foundation for higher education in computer science.",
  },
];


export default function Home() {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({ message: "", type: "" });
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const handleSendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .sendForm("service_sy6vgnb", "template_kid4ojn", formRef.current, "mdnsCCcItbq9rRXzQ")
      .then(
        () => {
          setLoading(false);
          setFormState({ message: "Success! I'll get back to you soon.", type: "success" });
          e.target.reset();
        },
        () => {
          setLoading(false);
          setFormState({ message: "Error sending message.", type: "error" });
        }
      );
  };

  return (
    <div className="pt-24 bg-dark text-white min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center text-center py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_center,rgba(103,232,249,0.09),transparent_42%)]" />
        <div className="relative z-10">
        <p className="text-accent text-sm font-semibold uppercase tracking-[0.3em] mb-6">Full-Stack Developer · Kathmandu</p>
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6 tracking-tight">
          Hi, I'm <span className="gradient-text">Aaditya Karki</span>
        </h1>
        <p className="text-base sm:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
          Full-Stack Web Developer and Computer Science student at{" "}
          <span className="text-white font-semibold">IIMS College</span>.
          Passionate about building modern, scalable web applications with a focus on performance, user experience, and clean design.
        </p>

        <div className="flex flex-wrap justify-center gap-10 mb-12 py-6 border-y border-white/5 w-full max-w-4xl">
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white">25+</h4>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Projects</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white">4yrs+</h4>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Coding</p>
          </div>
          <div className="text-center">
            <h4 className="text-3xl font-bold text-white">MERN</h4>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Stack</p>
          </div>
        </div>

        <div className="flex w-full sm:w-auto flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <a href="#projects" className="bg-accent text-dark font-bold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity">
            View My Work
          </a>
          <a href="#contact" className="border border-white/20 px-8 py-4 rounded-lg hover:border-white/40 transition-colors">
            Get in Touch
          </a>
        </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-6 border-l-4 border-accent pl-4">About Me</h2>
            <p className="text-gray-400 leading-7">
              I am a passionate developer currently honing my skills in modern web technologies and cybersecurity. 
              Beyond coding, I care about how thoughtful design impacts user behavior and how secure, reliable systems are built.
            </p>
          </div>
          <div className="relative group order-1 md:order-2 flex justify-center">
            <div className="absolute -inset-0.5 bg-accent/30 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
            <div className="relative h-48 w-48 sm:h-56 sm:w-56 md:h-64 md:w-64 overflow-hidden rounded-full border-4 border-accent/30 bg-gray-800 shadow-2xl">
              <Image 
                src="/aaditya.jpg" 
                alt="Aaditya Karki" 
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110" 
                priority 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="max-w-4xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">Academic foundation</p>
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          <span className="hidden sm:block text-xs uppercase tracking-widest text-gray-500">02 / 02</span>
        </div>
        <div className="space-y-10">
          {EDUCATION.map((education) => (
            <div key={education.institution} className="relative pl-8 border-l border-accent/30">
              <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] rounded-full bg-accent shadow-[0_0_16px_rgba(103,232,249,0.8)]"></div>
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-3 mb-3">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{education.degree}</h3>
                  <p className="text-accent font-medium mt-2">{education.institution}</p>
                </div>
                <span className="text-gray-500 text-sm whitespace-nowrap">{education.duration}</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-2xl">{education.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="max-w-4xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-10">Professional Timeline</h2>
        <div className="space-y-8">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-8 border-l border-white/10">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-accent"></div>
              <div className="flex flex-col lg:flex-row lg:justify-between mb-2">
                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                <span className="text-gray-500 text-sm">{exp.duration}</span>
              </div>
              <h4 className="text-gray-300 font-medium mb-2">{exp.company}</h4>
              <p className="text-gray-400 text-sm leading-relaxed max-w-lg">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>


      
      {/* Certificates Section */}
      <section
        id="certificates"
       className="max-w-6xl mx-auto py-16 sm:py-24 px-4 sm:px-6"
      >
        {/* Section Heading */}
        <div className="mb-10">
          <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-3">
            Recognition & Achievements
          </p>
          <h2 className="text-3xl font-bold">Certificates</h2>
          <p className="text-gray-400 text-sm mt-3">
            Certifications, achievements, and recognition along my journey.
          </p>
        </div>

        {/* Certificate Cards */}
      {/* Certificate Cards */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* KMC Certificate */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-accent/40 transition-all duration-300 group flex flex-col">

            <button
              type="button"
              onClick={() => setSelectedCertificate({
                image: "/kmc.jpg",
                title: "Letter of Appreciation"
              })}
              className="relative block w-full h-64 bg-white/5 cursor-zoom-in"
              aria-label="Preview KMC Letter of Appreciation"
            >
              <Image
                src="/kmc.jpg"
                alt="Letter of Appreciation from Kathmandu Model Secondary School"
                fill
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                View Certificate ↗
              </span>
            </button>

            <div className="p-5">
              <h3 className="text-lg font-bold text-white mb-2">
                Letter of Appreciation
              </h3>

             <p className="text-sm text-gray-400 leading-relaxed">
  Received a Letter of Appreciation from Kathmandu Model College for
  responsibly identifying and reporting a security vulnerability that
  could have compromised the personal data of the institution and its
  students. Grateful for the recognition and the opportunity to contribute
  to a safer digital environment.
</p>

              <p className="text-xs text-accent mt-auto pt-4 font-semibold">
                Kathmandu Model College, KMC +2
              </p>
            </div>
          </div>


          {/* GSS Tech Fest Certificate */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-accent/40 transition-all duration-300 group">

            <button
              type="button"
              onClick={() => setSelectedCertificate({
                image: "/gss.jpg",
                title: "GSS Tech Fest 2026"
              })}
              className="relative block w-full h-64 bg-white/5 cursor-zoom-in"
              aria-label="Preview GSS Tech Fest certificate"
            >
              <Image
                src="/gss.jpg"
                alt="GSS Tech Fest 2026 Second Runner-up"
                fill
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                View Certificate ↗
              </span>
            </button>

           <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-bold text-white mb-2">
                Second Runner-up – GSS Tech Fest 2026
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                Secured Second Runner-up with Team The Anon for developing
                Mero Lawyer, a legal-tech platform featuring AI-powered
                assistance and OCR-based legal document extraction.
              </p>

             <p className="text-xs text-accent mt-auto pt-4 font-semibold">
                Global School of Science · NPR 10,000 Prize
              </p>
            </div>
          </div>


          {/* MERN Stack Certificate */}
          <div className="rounded-xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-accent/40 transition-all duration-300 group">

            <button
              type="button"
              onClick={() => setSelectedCertificate({
                image: "/mern.jpg",
                title: "MERN Stack Development"
              })}
              className="relative block w-full h-64 bg-white/5 cursor-zoom-in"
              aria-label="Preview MERN Stack certificate"
            >
              <Image
                src="/mern.jpg"
                alt="MERN Stack Course Completion Certificate from Code IT"
                fill
                className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
              />

              <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-3 py-2 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                View Certificate ↗
              </span>
            </button>

            <div className="p-5">
              <h3 className="text-lg font-bold text-white mb-2">
                MERN Stack Development
              </h3>

              <p className="text-sm text-gray-400 leading-relaxed">
                Successfully completed the MERN Stack Course covering
                MongoDB, Express.js, React, Next.js, Node.js, REST APIs,
                CRUD operations, and real-world project development.
              </p>

              <p className="text-xs text-accent mt-auto pt-4 font-semibold">
                Code IT · October 2026
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* Certificate Image Preview Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              className="absolute -top-12 right-0 text-white text-3xl hover:text-accent transition-colors"
              aria-label="Close preview"
            >
              &times;
            </button>

            {/* Certificate Title */}
            <h3 className="text-white text-center font-semibold mb-4">
              {selectedCertificate.title}
            </h3>

            {/* Full Image */}
            <div className="relative w-full h-[65vh] sm:h-[80vh]">
              <Image
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                fill
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-contain"
              />
            </div>

            <p className="text-center text-gray-400 text-xs mt-4">
              Click outside the certificate or × to close
            </p>
          </div>
        </div>
      )}


      {/* Skills Section */}
      <section id="skills" className="max-w-4xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-10">My Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="flex items-center gap-3 p-3 rounded-lg border border-white/10 hover:border-white/20 transition-colors">
              <img src={skill.icon} alt={skill.name} className="w-6 h-6 object-contain" />
              <span className="text-sm text-gray-300">{skill.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <a href="https://github.com/aadityakarki007" target="_blank" className="text-accent hover:underline text-sm">
            View GitHub →
          </a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.title} className="rounded-lg border border-white/10 overflow-hidden hover:border-white/20 transition-colors">
              <div className="relative w-full h-56 bg-gray-800">
                <Image src={project.image} alt={project.title} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-white/5 border border-white/10 rounded px-2 py-1 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.live} target="_blank" className="text-accent text-sm hover:underline">
                    Live →
                  </a>
                  <a href={project.repo} target="_blank" className="text-gray-400 text-sm hover:text-gray-300">
                    Source →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-gray-500">+ Many More Projects</p>
        </div>
      </section>

      {/* Blogs Section */}
      <BlogsSection />

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto py-16 sm:py-24 px-4 sm:px-6">
        <div className="border border-white/10 p-5 sm:p-8 md:p-12 rounded-lg">
          <h2 className="text-3xl font-bold mb-2">Let's Connect</h2>
          <p className="text-gray-400 mb-8">Currently looking for new opportunities. My inbox is always open!</p>
          <form ref={formRef} onSubmit={handleSendEmail} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                name="user_name"
                required
                type="text"
                placeholder="Name"
                className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none transition-colors text-white placeholder-gray-500"
              />
              <input
                name="user_email"
                required
                type="email"
                placeholder="Email"
                className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none transition-colors text-white placeholder-gray-500"
              />
            </div>
            <textarea
              name="message"
              required
              placeholder="Your message..."
              rows="5"
              className="w-full p-3 rounded-lg bg-white/5 border border-white/10 focus:border-accent outline-none transition-colors text-white placeholder-gray-500 resize-none"
            ></textarea>
            <button
              disabled={loading}
              type="submit"
              className="w-full bg-accent text-dark font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {formState.message && (
              <p className={`text-center text-sm font-medium ${formState.type === "success" ? "text-accent" : "text-red-500"}`}>
                {formState.message}
              </p>
            )}
          </form>
        </div>
      </section>

    </div>
  );
}
