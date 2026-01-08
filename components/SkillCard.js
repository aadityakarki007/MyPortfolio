export default function SkillCard({ skill }) {
  // This maps your skill names to the official SimpleIcons slugs
  // to ensure the correct logo is fetched.
  const iconMap = {
    "HTML": "html5",
    "CSS": "css3",
    "JavaScript": "javascript",
    "React": "react",
    "Next.js": "nextdotjs",
    "Tailwind": "tailwindcss",
    "Bootstrap": "bootstrap",
    "MongoDB": "mongodb"
  };

  const slug = iconMap[skill] || skill.toLowerCase();
  // Using the official colored version of the logo
  const iconUrl = `https://img.icons8.com/color/48/${slug}.png`;

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-accent/50 transition-all group">
      {/* Logo Container */}
      <div className="w-8 h-8 flex items-center justify-center bg-gray-800 rounded-md p-1 group-hover:bg-gray-700 transition-colors">
        <img 
          src={iconUrl} 
          alt={skill}
          className="w-full h-full object-contain"
          // If the icon8 colored version fails, it falls back to a grayscale simpleicon
          onError={(e) => { 
            e.target.src = `https://cdn.simpleicons.org/${slug}/white`; 
          }}
        />
      </div>

      {/* Language Name */}
      <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
        {skill}
      </span>
    </div>
  );
}