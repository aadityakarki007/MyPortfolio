"use client";

import { useState, useRef } from "react"; // Added useRef
import emailjs from "@emailjs/browser"; // Added EmailJS
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import Image from "next/image";

const SKILLS = ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind", "Bootstrap", "MongoDB"];

const PROJECTS = [
  {
    title: "Event Handling Website",
    description: "A website built using HTML, CSS, and JavaScript to demonstrate interactive event handling, responsive design, and dynamic user interactions.",
    image: "/project1.jpg",
    extraImages: ["/p1-sub1.jpg", "/p1-sub2.jpg"],
    live: "#",
    repo: "https://github.com", // Link to your repo
    tags: ["Next.js", "Tailwind"]
  },
  {
    title: "Hamro eShop – Full-Stack E-Commerce",
    description: "A full-stack e-commerce website built with Next.js, featuring server-side rendering and dynamic product pages.",
    image: "/eshop.png",
    extraImages: ["/eshop2.png", "/eshop3.png"],
    live: "https://www.hamroeshop.com/",
    repo: "https://github.com", // Link to your repo
    tags: ["React", "Next.js", "Tailwind"]
  }
];

export default function Home() {
  const formRef = useRef(); // Ref for the form
  const [loading, setLoading] = useState(false);
  const [formState, setFormState] = useState({ message: "", type: "" });

  const handleSendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_sy6vgnb",
        "template_kid4ojn",
        formRef.current,
        "mdnsCCcItbq9rRXzQ"
      )
      .then(
        () => {
          setLoading(false);
          setFormState({ message: "Success! I'll get back to you soon.", type: "success" });
          e.target.reset(); // Clears form
        },
        (error) => {
          setLoading(false);
          setFormState({ message: "Error sending message. Please try again.", type: "error" });
          console.error("EmailJS Error:", error);
        }
      );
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
          Aspiring Web Developer & Student at <span className="text-white font-semibold">Kathmandu Model College</span>. 
          Building digital experiences with focus on performance and design.
        </p>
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
              <Image 
                src="/me.png" 
                alt="Aaditya Karki" 
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="max-w-6xl mx-auto py-24 px-6 bg-white/5 rounded-3xl">
        <h2 className="text-3xl font-bold mb-12 text-center">My Stack</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {SKILLS.map((skill) => (
            <SkillCard key={skill} skill={skill} />
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-6xl mx-auto py-24 px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold">Featured Projects</h2>
          <a href="https://github.com" target="_blank" className="text-accent hover:underline">View GitHub &rarr;</a>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-4xl mx-auto py-24 px-6">
        <div className="bg-gray-900 border border-gray-800 p-8 md:p-12 rounded-3xl">
          <h2 className="text-3xl font-bold mb-2">Let's Connect</h2>
          <p className="text-gray-400 mb-8">Currently looking for new opportunities. My inbox is always open!</p>
          <form ref={formRef} onSubmit={handleSendEmail} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input 
                name="user_name" // Ensure this matches your EmailJS template variable
                required 
                type="text" 
                placeholder="Name" 
                className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"
              />
              <input 
                name="user_email" // Ensure this matches your EmailJS template variable
                required 
                type="email" 
                placeholder="Email" 
                className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"
              />
            </div>
            <textarea 
              name="message" // Ensure this matches your EmailJS template variable
              required 
              placeholder="How can I help you?" 
              rows="5" 
              className="w-full p-4 rounded-xl bg-black border border-gray-700 focus:border-accent outline-none transition-colors"
            ></textarea>
            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-accent text-dark font-bold px-6 py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
            {formState.message && (
              <p className={`text-center font-medium mt-4 ${formState.type === "success" ? "text-accent" : "text-red-500"}`}>
                {formState.message}
              </p>
            )}
          </form>
        </div>
      </section>
      
      <footer className="py-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Aaditya Karki. All rights reserved.
      </footer>
    </div>
  );
}