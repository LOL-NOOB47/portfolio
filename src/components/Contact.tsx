import { CheckCircle2, Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const certifications = [
    "Javascript Fullstack (Dev Castle)",
    "Google UX Design Foundations",
    "Python for Data Science & ML (Coursera)",
    "WordPress Crash Course",
    "Excel & Power BI for Business Intelligence",
    "Figma Design Course",
  ];

  return (
    <section className="relative z-20 bg-[#121212] py-32 px-6 md:px-12 w-full border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        {/* Contact Info Col */}
        <div className="flex-1">
          <h2 className="text-5xl font-bold tracking-tight text-white mb-6">Let&apos;s Connect</h2>
          <p className="text-xl text-white/50 font-light max-w-xl mb-12">
            Whether you have a project in mind, need a technical consultation, or just want to chat about robotics and AI.
          </p>

          <div className="space-y-8">
            <div className="flex items-center group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-6 group-hover:bg-white/10 transition-colors">
                <Mail className="w-6 h-6 text-white/70" />
              </div>
              <div>
                <span className="block text-white/40 text-sm font-mono uppercase tracking-widest mb-1">Email</span>
                <a href="mailto:arbazmuhammad20@gmail.com" className="text-xl text-white font-medium hover:text-emerald-400 transition-colors">arbazmuhammad20@gmail.com</a>
              </div>
            </div>

            <div className="flex items-center group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-6 group-hover:bg-white/10 transition-colors">
                <Phone className="w-6 h-6 text-white/70" />
              </div>
              <div>
                <span className="block text-white/40 text-sm font-mono uppercase tracking-widest mb-1">Phone</span>
                <span className="text-xl text-white font-medium">+92 3087676834</span>
              </div>
            </div>

            <div className="flex items-center group">
              <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-6">
                <MapPin className="w-6 h-6 text-white/70" />
              </div>
              <div>
                <span className="block text-white/40 text-sm font-mono uppercase tracking-widest mb-1">Location</span>
                <span className="text-xl text-white font-medium">Sadiqabad, Rahim Yar Khan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Col */}
        <div className="flex-1 bg-white/[0.02] border border-white/10 rounded-3xl p-10 md:p-14 backdrop-blur-xl relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
          
          <h3 className="text-3xl font-bold text-white mb-8">Certifications</h3>
          <ul className="space-y-6">
            {certifications.map((cert, idx) => (
              <li key={idx} className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 mr-4 shrink-0 mt-0.5" />
                <span className="text-lg text-white/80 font-light">{cert}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap gap-6">
            <a href="#" className="text-white/60 hover:text-white transition-colors uppercase tracking-widest text-sm font-mono">LinkedIn Profile ↗</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors uppercase tracking-widest text-sm font-mono">Upwork Profile ↗</a>
          </div>
        </div>

      </div>
    </section>
  );
}
