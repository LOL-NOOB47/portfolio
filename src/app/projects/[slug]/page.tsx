import Link from "next/link";
import { ArrowLeft, Calendar, User, Briefcase, CheckCircle2 } from "lucide-react";

// The project data derived from Arbaz's CV
interface Project {
  title: string;
  shortDescription: string;
  role: string;
  client: string;
  year: string;
  overview: string;
  highlights: string[];
  tags: string[];
}

const projectData: Record<string, Project> = {
  "owl-control-ai": {
    title: "OWL Control AI Training",
    shortDescription: "Analyzing gameplay data to assist in training cutting-edge AI models.",
    role: "Data Analyst & AI Contributor",
    client: "Wayfarer Labs",
    year: "2023 - Present",
    overview: "Worked on the OWL Control project for Wayfarer Labs. The primary goal was analyzing gameplay data to assist in training AI models. This required a deep understanding of gaming contexts, precision in data gathering, and demonstrating a strong grasp of emerging tech trends.",
    highlights: [
      "Contributed to data gathering and analysis for AI model refinement in a gaming context.",
      "Demonstrated strong grasp of emerging tech trends through practical AI applications.",
      "Bridged the gap between raw data and actionable AI training insights."
    ],
    tags: ["Data Analysis", "AI Training", "Python", "Gaming Context"]
  },
  "fullstack-web-solutions": {
    title: "Fullstack Web Solutions",
    shortDescription: "Delivering functional, high-performance web solutions using the MERN stack.",
    role: "Freelance Developer",
    client: "Various Clients",
    year: "2023 - Present",
    overview: "Specializing in the MERN Stack (MongoDB, Express, React, Node.js), delivering end-to-end functional web solutions for clients. Bringing practical industry experience in modern web engineering to build robust and scalable applications.",
    highlights: [
      "Developed comprehensive web applications leveraging React and Node.js.",
      "Architected database schemas using MongoDB for efficient data retrieval.",
      "Delivered responsive and accessible cross-device user interfaces."
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "Fullstack"]
  },
  "next-gen-pc-building": {
    title: "Next-Gen PC Building",
    shortDescription: "Configuring high-performance systems for optimal rendering and processing.",
    role: "Hardware Specialist",
    client: "Self-Employed",
    year: "2022 - Present",
    overview: "Expert knowledge in configuring high-performance systems, such as pairing Intel 12th Gen CPUs with NVIDIA GPUs. Experienced in building, optimizing, and troubleshooting PC hardware, providing a deep practical understanding of computer architecture.",
    highlights: [
      "Configured high-performance systems for specialized rendering and processing tasks.",
      "Performed GPU/CPU overclocking while maintaining system stability.",
      "Provided network configuration and advanced system troubleshooting support."
    ],
    tags: ["Hardware Optimization", "PC Building", "Overclocking", "Architecture"]
  },
  "s-rank-recaps": {
    title: "S Rank Recaps",
    shortDescription: "A YouTube channel involving video editing and narrative storytelling.",
    role: "Content Creator",
    client: "YouTube (Personal IP)",
    year: "2023 - Present",
    overview: "Managed 'S Rank Recaps,' a YouTube channel involving intensive video editing, script writing, and narrative storytelling. These skills are utilized to create engaging digital learning resources and captivate a broad audience.",
    highlights: [
      "Produced and edited high-retention video content for a growing audience.",
      "Applied narrative storytelling techniques to structure engaging videos.",
      "Leveraged digital content creation skills to foster 21st-century digital skills."
    ],
    tags: ["Video Editing", "Content Creation", "Storytelling", "YouTube"]
  }
};

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const data = projectData[params.slug];

  if (!data) {
    return (
      <main className="bg-[#121212] min-h-screen text-white pt-24 px-6 md:px-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/" className="text-white/50 hover:text-white underline underline-offset-4">
            Return to Portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[#121212] min-h-screen text-white pt-24 pb-32 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation */}
        <Link 
          href="/" 
          className="inline-flex items-center text-white/40 hover:text-white transition-colors mb-16 font-medium text-sm tracking-wide uppercase"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Portfolio
        </Link>
        
        {/* Header Section */}
        <header className="mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            {data.title}
          </h1>
          <p className="text-2xl text-white/60 font-light max-w-2xl leading-relaxed">
            {data.shortDescription}
          </p>
        </header>

        {/* Project Metadata Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-10 border-y border-white/10 mb-16">
          <div>
            <div className="flex items-center text-white/40 mb-2">
              <User className="w-4 h-4 mr-2" />
              <span className="text-sm uppercase tracking-wider font-mono">Role</span>
            </div>
            <p className="text-lg font-medium text-white/90">{data.role}</p>
          </div>
          <div>
            <div className="flex items-center text-white/40 mb-2">
              <Briefcase className="w-4 h-4 mr-2" />
              <span className="text-sm uppercase tracking-wider font-mono">Client</span>
            </div>
            <p className="text-lg font-medium text-white/90">{data.client}</p>
          </div>
          <div>
            <div className="flex items-center text-white/40 mb-2">
              <Calendar className="w-4 h-4 mr-2" />
              <span className="text-sm uppercase tracking-wider font-mono">Timeline</span>
            </div>
            <p className="text-lg font-medium text-white/90">{data.year}</p>
          </div>
        </div>

        {/* Dynamic Content */}
        <div className="space-y-16">
          {/* Overview Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <p className="text-xl text-white/70 leading-relaxed font-light">
              {data.overview}
            </p>
          </section>

          {/* Key Highlights Section */}
          <section>
            <h2 className="text-3xl font-bold mb-6">Key Contributions</h2>
            <ul className="space-y-4">
              {data.highlights.map((highlight: string, index: number) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 mr-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-lg text-white/80">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Tags */}
          <section className="pt-8">
            <div className="flex flex-wrap gap-3">
              {data.tags.map((tag: string, index: number) => (
                <span 
                  key={index}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm font-medium tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

      </div>
    </main>
  );
}
