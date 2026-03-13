import Link from "next/link";
import { BrainCircuit, Code2, Cpu, Video } from "lucide-react";

export default function Projects() {
  const projects = [
    { 
      title: "OWL Control AI Training", 
      category: "Data Analysis & AI", 
      year: "2023",
      slug: "owl-control-ai",
      icon: <BrainCircuit className="w-8 h-8 text-blue-400 mb-4" strokeWidth={1.5} />,
      hoverColor: "group-hover:bg-blue-500/10",
      borderColor: "group-hover:border-blue-500/30",
      glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]"
    },
    { 
      title: "Fullstack Web Solutions", 
      category: "MERN Stack", 
      year: "2024",
      slug: "fullstack-web-solutions",
      icon: <Code2 className="w-8 h-8 text-emerald-400 mb-4" strokeWidth={1.5} />,
      hoverColor: "group-hover:bg-emerald-500/10",
      borderColor: "group-hover:border-emerald-500/30",
      glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]"
    },
    { 
      title: "Next-Gen PC Building", 
      category: "Hardware Tuning", 
      year: "2023",
      slug: "next-gen-pc-building",
      icon: <Cpu className="w-8 h-8 text-purple-400 mb-4" strokeWidth={1.5} />,
      hoverColor: "group-hover:bg-purple-500/10",
      borderColor: "group-hover:border-purple-500/30",
      glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.3)]"
    },
    { 
      title: "S Rank Recaps", 
      category: "Content Creation", 
      year: "2023",
      slug: "s-rank-recaps",
      icon: <Video className="w-8 h-8 text-rose-400 mb-4" strokeWidth={1.5} />,
      hoverColor: "group-hover:bg-rose-500/10",
      borderColor: "group-hover:border-rose-500/30",
      glowColor: "group-hover:shadow-[0_0_30px_-5px_rgba(244,63,94,0.3)]"
    },
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-12 w-full border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl font-bold tracking-tight text-white mb-6">Selected Work</h2>
          <p className="text-xl text-white/50 font-light max-w-xl">
            A showcase of experiences across fullstack development, AI training, and technical guidance.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <Link href={`/projects/${project.slug}`} key={i}>
              <div 
                className={`group relative h-96 rounded-3xl p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02] ${project.glowColor}`}
              >
                {/* Glassmorphism background with dynamic hover colors */}
                <div className={`absolute inset-0 bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl transition-all duration-500 ${project.hoverColor} ${project.borderColor}`} />
                
                {/* Content */}
                <div className="relative z-10 flex justify-between items-start w-full">
                  <div>
                    {project.icon}
                    <span className="text-white/40 font-mono text-sm tracking-widest uppercase">{project.category}</span>
                  </div>
                  <span className="text-white/30 text-sm font-medium">{project.year}</span>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-3xl font-semibold text-white/90 transform transition-transform duration-500 group-hover:-translate-y-2">{project.title}</h3>
                  
                  {/* Arrow indicator */}
                  <div className="mt-4 flex items-center text-white/0 transform translate-y-4 transition-all duration-500 group-hover:text-white/100 group-hover:translate-y-0">
                    <span className="text-sm font-medium mr-2">View Project</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
