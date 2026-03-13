export default function Footer() {
  return (
    <footer className="bg-[#121212] border-t border-white/10 py-8 px-6 md:px-12 w-full text-white/40 text-sm text-center">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <p>© {new Date().getFullYear()} Muhammad Arbaz Khan. All rights reserved.</p>
        <p className="mt-2 text-white/20">Designed & Engineered with Next.js, Framer Motion, and Canvas.</p>
      </div>
    </footer>
  );
}
