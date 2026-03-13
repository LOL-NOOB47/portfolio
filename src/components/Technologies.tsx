import { 
  SiHtml5, 
  SiJavascript, 
  SiReact, 
  SiWordpress,
  SiPython,
  SiCanva
} from "react-icons/si";
import { FaVideo, FaFilm, FaPalette, FaCss3Alt } from "react-icons/fa";

export default function Technologies() {
  const technologies = [
    { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(227,79,38,0.5)]" },
    { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(21,114,182,0.5)]" },
    { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(247,223,30,0.5)]" },
    { name: "React", icon: SiReact, color: "text-[#61DAFB]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(97,218,251,0.5)]" },
    { name: "Python", icon: SiPython, color: "text-[#3776AB]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(55,118,171,0.5)]" },
    { name: "Canva", icon: SiCanva, color: "text-[#00C4CC]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(0,196,204,0.5)]" },
    { name: "Premiere Pro", icon: FaVideo, color: "text-[#9999FF]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(153,153,255,0.5)]" },
    { name: "After Effects", icon: FaFilm, color: "text-[#9999FF]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(153,153,255,0.5)]" },
    { name: "Photoshop", icon: FaPalette, color: "text-[#31A8FF]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(49,168,255,0.5)]" },
    { name: "WordPress", icon: SiWordpress, color: "text-[#21759B]", glow: "group-hover:shadow-[0_0_30px_-5px_rgba(33,117,155,0.5)]" },
  ];



  return (
    <section className="relative z-20 bg-[#121212] py-20 overflow-hidden border-t border-white/5">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#121212] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#121212] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <h3 className="text-3xl font-bold tracking-tight text-white/90">Technologies & Tools</h3>
        <p className="text-white/50 font-light mt-2">Tools I use to bring ideas to life</p>
      </div>

      <div className="flex w-[200%] animate-scroll-x hover:[animation-play-state:paused] pointer-events-auto">
        <div className="flex w-1/2 justify-around items-center px-4">
          {technologies.map((tech, i) => (
            <div key={`tech1-${i}`} className="group relative flex flex-col items-center justify-center p-6 mx-4 cursor-pointer">
              <div className={`absolute inset-0 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl transition-all duration-500 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 ${tech.glow}`} />
              <tech.icon className={`relative z-10 w-16 h-16 ${tech.color} transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2`} />
              <span className="relative z-10 mt-4 text-sm font-medium text-white/40 transition-colors duration-300 group-hover:text-white/90">{tech.name}</span>
            </div>
          ))}
        </div>
        <div className="flex w-1/2 justify-around items-center px-4">
          {technologies.map((tech, i) => (
            <div key={`tech2-${i}`} className="group relative flex flex-col items-center justify-center p-6 mx-4 cursor-pointer">
              <div className={`absolute inset-0 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl transition-all duration-500 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 ${tech.glow}`} />
              <tech.icon className={`relative z-10 w-16 h-16 ${tech.color} transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-2`} />
              <span className="relative z-10 mt-4 text-sm font-medium text-white/40 transition-colors duration-300 group-hover:text-white/90">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
