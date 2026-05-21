import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WordsPullUp } from "../ui/WordsPullUp";

export function HeroSection() {
  const navItems = ["Community", "Founder Pods", "Challenges", "Networking", "Join Us"];

  return (
    <section className="h-screen p-4 md:p-6 w-full bg-black relative">
      <div className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/hero.mp4"
        />
        
        {/* Noise overlay */}
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

        {/* Navbar */}
        <nav className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 z-10 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-[10px] sm:text-xs md:text-sm text-[rgba(225,224,204,0.8)] hover:text-[#E1E0CC] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16 z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          {/* Heading */}
          <div className="col-span-1 md:col-span-8">
            <WordsPullUp
              text="Subtle Startups"
              showAsterisk
              className="text-[20vw] sm:text-[18vw] md:text-[15vw] lg:text-[13vw] xl:text-[12vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC] justify-start"
            />
          </div>

          {/* Description and CTA */}
          <div className="col-span-1 md:col-span-4 flex flex-col items-start md:items-end gap-6 md:gap-8 pb-4 md:pb-8">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, ease: [0.16, 1, 0.3, 1] as const, duration: 0.8 }}
              className="text-primary/70 text-xs sm:text-sm md:text-base leading-[1.2] text-left md:text-right max-w-sm"
            >
              Subtle Startups is a founder-first community built for ambitious first-time builders to connect, grow, collaborate, and build meaningful startups together.
            </motion.p>
            
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, ease: [0.16, 1, 0.3, 1] as const, duration: 0.8 }}
              className="group flex items-center gap-2 bg-primary text-black font-medium text-sm sm:text-base rounded-full pl-6 pr-2 py-2 hover:gap-3 transition-all"
            >
              Enter The Network
              <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
