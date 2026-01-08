"use client";
import { useState } from "react";
import Image from "next/image";

export default function ProjectCard({ title, description, image, extraImages = [], live, repo }) {
  // Combine all images into one array (Total 3)
  const allImages = [image, ...extraImages].slice(0, 3);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goLeft = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const goRight = () => {
    if (currentIndex < allImages.length - 1) setCurrentIndex(currentIndex + 1);
  };

  return (
    <div className="bg-gray-900/40 border border-white/10 rounded-3xl overflow-hidden hover:border-accent/40 transition-all group">
      {/* Image Slider Section */}
      <div className="relative h-72 w-full bg-black overflow-hidden">
        {/* The Image */}
        <Image
          src={allImages[currentIndex]}
          alt={`${title} view ${currentIndex + 1}`}
          fill
          className="object-cover transition-all duration-500 ease-in-out"
          priority
        />

        {/* Conditional Navigation Buttons */}
        <div className="absolute inset-0 flex items-center justify-between px-4">
          {/* Left Button: Show if NOT on the first image */}
          {currentIndex > 0 ? (
            <button
              onClick={goLeft}
              className="bg-black/50 hover:bg-accent text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all shadow-xl"
            >
              &#8592;
            </button>
          ) : (
            <div /> // Empty div to maintain flex spacing
          )}

          {/* Right Button: Show if NOT on the last image */}
          {currentIndex < allImages.length - 1 ? (
            <button
              onClick={goRight}
              className="bg-black/50 hover:bg-accent text-white w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all shadow-xl"
            >
              &#8594;
            </button>
          ) : (
            <div />
          )}
        </div>

        {/* Image Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {allImages.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 transition-all rounded-full ${
                idx === currentIndex ? "w-6 bg-accent" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-bold text-white tracking-tight">{title}</h3>
          <span className="text-xs font-mono text-gray-500">0{currentIndex + 1} / 03</span>
        </div>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
          {description}
        </p>

        <div className="flex gap-6">
          {live && (
            <a href={live} target="_blank" className="text-accent font-bold text-xs tracking-[0.2em] hover:text-white transition-colors">
              LIVE PROJECT
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" className="text-gray-500 font-bold text-xs tracking-[0.2em] hover:text-white transition-colors">
              SOURCE CODE
            </a>
          )}
        </div>
      </div>
    </div>
  );
}