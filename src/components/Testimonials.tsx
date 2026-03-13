export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "CEO, TechFlow",
      text: "Muhammad's ability to simplify complex AI concepts into actionable strategies was game-changing for our team. The OWL Control AI Training was phenominal.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(59,130,246,0.4)]", // Blue
      borderColor: "group-hover:border-blue-500/50",
      accent: "text-blue-400"
    },
    {
      name: "Tariq Mahmood",
      role: "Founder, EduTech PK",
      text: "Working with Arbaz to implement our fullstack system was a breeze. His understanding of the MERN stack is deep, and he delivered a robust solution on time.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(16,185,129,0.4)]", // Emerald
      borderColor: "group-hover:border-emerald-500/50",
      accent: "text-emerald-400"
    },
    {
      name: "David Chen",
      role: "Creative Director",
      text: "The web solutions developed by Muhammad aren't just functional, they are highly optimized works of art. The attention to detail in animations and interactions is top-tier.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(168,85,247,0.4)]", // Purple
      borderColor: "group-hover:border-purple-500/50",
      accent: "text-purple-400"
    },
    {
      name: "Fatima Ali",
      role: "Director of Operations",
      text: "Arbaz showed an incredible aptitude for hardware tuning and performance optimization. Our lab setups saw a massive performance boost after his intervention.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(244,63,94,0.4)]", // Rose
      borderColor: "group-hover:border-rose-500/50",
      accent: "text-rose-400"
    },
    {
      name: "Michael Roberts",
      role: "Producer",
      text: "His skills in video editing using Premiere Pro and After Effects brought our S Rank Recaps to life. Professional, creative, and highly technically proficient.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(234,179,8,0.4)]", // Yellow
      borderColor: "group-hover:border-yellow-500/50",
      accent: "text-yellow-400"
    },
    {
      name: "Usman Khalid",
      role: "Startup Founder",
      text: "Building an MVP from scratch in React and Node.js seemed daunting until we hired Muhammad. He laid a scalable foundation that we are still building upon today.",
      glowColor: "group-hover:shadow-[0_0_50px_-5px_rgba(6,182,212,0.4)]", // Cyan
      borderColor: "group-hover:border-cyan-500/50",
      accent: "text-cyan-400"
    }
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-12 w-full border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-5xl font-bold tracking-tight text-white mb-6">Client Testimonials</h2>
          <p className="text-xl text-white/50 font-light max-w-2xl mx-auto">
            Hearing from the people and teams I&apos;ve collaborated with around the globe.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div 
              key={i}
              className={`group relative rounded-3xl p-8 flex flex-col justify-between h-full bg-white/[0.02] backdrop-blur-xl border border-white/10 transition-all duration-500 hover:-translate-y-2 cursor-pointer ${testimonial.glowColor} ${testimonial.borderColor}`}
            >
              {/* Quote icon */}
              <div className="absolute top-8 right-8 text-white/5 group-hover:text-white/10 transition-colors duration-500">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.017 21L16.417 14.583C16.6343 14.0759 16.7466 13.5283 16.746 12.973V3H22V12.973C22 17.518 19.467 21 14.017 21ZM3 21L5.4 14.583C5.61731 14.0759 5.72958 13.5283 5.729 12.973V3H10.983V12.973C10.983 17.518 8.45 21 3 21Z" />
                </svg>
              </div>

              {/* Text */}
              <div className="relative z-10 mb-8">
                <p className="text-white/80 font-light leading-relaxed text-lg">
                  &quot;{testimonial.text}&quot;
                </p>
              </div>
              
              {/* Author info */}
              <div className="relative z-10 flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-bold text-lg text-white/70 group-hover:bg-white/10 transition-colors duration-500">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg group-hover:text-white transition-colors duration-300">
                    {testimonial.name}
                  </h4>
                  <p className={`text-sm tracking-wide ${testimonial.accent} transition-colors duration-300 opacity-80 group-hover:opacity-100`}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
