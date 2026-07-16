"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import Image from "next/image";

const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind", "Bootstrap", "MongoDB"];

const PROJECTS = [
  {
    title: "Event Handling Website",
    description: "A website built using HTML, CSS, and JavaScript to demonstrate interactive event handling, responsive design, and dynamic user interactions.",
    image: "/event.png",
    extraImages: ["/event2.png", "/event3.png"],
    live: "https://aaditya-event-hub.vercel.app/",
    repo: "https://github.com/aadityakarki007/EventHub",
    tags: ["Html", "Css", "Javascript", "Tailwind"]
  },
  {
    title: "Hamro eShop – Full-Stack E-Commerce",
    description: "A full-stack e-commerce website built with Next.js, featuring server-side rendering, dynamic product pages, and Clerk authentication.",
    image: "/eshop1.png",
    extraImages: ["/eshop2.png", "/eshop3.png", "/eshop5.png"],
    live: "https://www.hamroeshop.com/",
    tags: ["React", "Next.js", "Tailwind", "MongoDB", "Cloudinary", "ClerkJS"]
  }
];

// NEW: Professional Experience Data
const EXPERIENCE = [
  {
    company: "Freelance",
    role: "Full Stack Developer",
    duration: "2024 - Present",
    desc: "Developing custom web solutions for local clients in Kathmandu using the MERN stack."
  },
  {
    company: "Personal Projects",
    role: "Web Contributor",
    duration: "2022 - 2024",
    desc: "Built over 15+ responsive websites focusing on UI/UX and frontend performance."
  }
];

export default function Home() {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({ message: "", type: "" });

  const handleSendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs.sendForm("service_sy6vgnb", "template_kid4ojn", formRef.current, "mdnsCCcItbq9rRXzQ")
      .then(() => {
        setLoading(false);
        setFormState({ message: "Success! I'll get back to you soon.", type: "success" });
        e.target.reset();
      }, (error) => {
        setLoading(false);
        setFormState({ message: "Error sending message.", type: "error" });
      });
  };

  return (
    <div className="pt-24 bg-dark text-white min-h-screen">
      
      {/* Hero Section */}
      <section id="home" className="flex flex-col items-center justify-center text-center py-32 px-6">
        <div className="inline-block px-3 py-1 mb-4 text-sm font-medium text-accent bg-accent/10 rounded-full">
          Open for Internships
        </div>
       <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
  Hi, I'm <span className="text-accent">Aaditya Karki</span>
</h1>
<p className="text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
  Full-Stack Web Developer & Graduate of{" "}
  <span className="text-white font-semibold">Kathmandu Model College</span>.
  Passionate about building modern, scalable web applications with a focus on performance, user experience, and clean design.
</p>

        {/* NEW: Stats Row */}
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

        <div className="flex gap-4">
          <a href="#projects" className="bg-accent text-dark font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform">
            View My Work
          </a>
          <a href="#contact" className="border border-white/20 px-8 py-4 rounded-xl hover:bg-white/5 transition-colors">
            Get in Touch
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto py-24 px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 border-l-4 border-accent pl-4">About Me</h2>
            <p className="text-gray-400 leading-7">
              I am a passionate developer currently honing my skills in modern web technologies. 
              Beyond coding, I’m interested in how design impacts user behavior. My time at 
              Kathmandu Model College has pushed me to solve complex problems and collaborate on technical projects.
            </p>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-gray-700 bg-gray-800">
              <Image src="/me.png" alt="Aaditya" fill className="object-cover transition-transform duration-500 group-hover:scale-110" priority />
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Experience Section (Fills the center empty space) */}
      <section className="max-w-4xl mx-auto py-24 px-6">
        <h2 className="text-3xl font-bold mb-10">Professional Timeline</h2>
        <div className="space-y-8">
          {EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-8 border-l border-white/10 group">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-accent group-hover:scale-150 transition-transform"></div>
              <div className="flex flex-col md:flex-row md:justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <span className="text-accent text-sm font-mono">{exp.duration}</span>
              </div>
              <h4 className="text-gray-300 font-medium mb-2">{exp.company}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto py-24 px-6 bg-white/5 rounded-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center">My Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {SKILLS.map((skill) => <SkillCard key={skill} skill={skill} />)}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto py-24 px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <a href="https://github.com/aadityakarki007" target="_blank" className="text-accent hover:underline">View GitHub &rarr;</a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {PROJECTS.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
        <div><br></br>
          <h5 className="text-xl text-center font-bold">+ Many More</h5></div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto py-24 px-6">
        <div className="bg-gray-900 border border-gray-800 p-8 md:p-12 rounded-3xl text-left">
          <h2 className="text-3xl font-bold mb-2">Let's Connect</h2>
          <p className="text-gray-400 mb-8">Currently looking for new opportunities. My inbox is always open!</p>
          <form ref={formRef} onSubmit={handleSendEmail} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input name="user_name" required type="text" placeholder="Name" className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"/>
              <input name="user_email" required type="email" placeholder="Email" className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"/>
            </div>
            <textarea name="message" required placeholder="How can I help you?" rows="5" className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"></textarea>
            <button disabled={loading} type="submit" className="w-full bg-accent text-dark font-bold px-6 py-4 rounded-xl hover:opacity-90 transition-opacity">
              {loading ? "Sending..." : "Send Message"}
            </button>
            {formState.message && <p className={`text-center font-medium mt-4 ${formState.type === "success" ? "text-accent" : "text-red-500"}`}>{formState.message}</p>}
          </form>
        </div>
      </section>
      
      <footer className="py-8 text-center  text-gray-500 text-lg font-bold">
        Hire Now!
      </footer>
    </div>
  );
}
