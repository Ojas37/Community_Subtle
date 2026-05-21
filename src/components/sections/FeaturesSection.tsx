import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, ArrowRight, Code2, Rocket, Users } from "lucide-react";
import { Hero } from "../ui/animated-hero";

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { ease: [0.22, 1, 0.36, 1] as const, duration: 0.8 }
  }
};

export function FeaturesSection() {
  const gridRef = useRef(null);
  const isInView = useInView(gridRef, { once: true, margin: "-100px" });



  return (
    <section className="min-h-screen bg-black relative py-20 px-4 md:px-6">
      {/* Subtle Noise Overlay */}
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none mix-blend-overlay" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header (Hero Component) */}
        <div className="mb-16 md:mb-24">
          <Hero />
        </div>

        {/* 4-column card grid */}
        <motion.div 
          ref={gridRef}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 lg:h-[480px]"
        >
          {/* Card 1: Community Energy */}
          <motion.div variants={cardVariants} className="relative rounded-3xl overflow-hidden group h-[400px] lg:h-auto">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              src="/features.mp4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 p-8">
              <h3 className="text-[#E1E0CC] text-xl font-medium leading-snug">
                Build with people as ambitious as you.
              </h3>
            </div>
          </motion.div>

          {/* Card 2: Founder Pods */}
          <FeatureCard 
            number="01"
            title="Founder Pods."
            icon={<Code2 className="w-6 h-6 text-primary" />}
            items={[
              "Weekly accountability sessions",
              "Small founder circles",
              "Build progress tracking",
              "Deep founder networking"
            ]}
          />

          {/* Card 3: Startup Challenges */}
          <FeatureCard 
            number="02"
            title="Startup Challenges."
            icon={<Rocket className="w-6 h-6 text-primary" />}
            items={[
              "MVP build sprints",
              "Validation challenges",
              "Public building culture"
            ]}
          />

          {/* Card 4: Founder Matchmaking */}
          <FeatureCard 
            number="03"
            title="Founder Matchmaking."
            icon={<Users className="w-6 h-6 text-primary" />}
            items={[
              "Meet technical cofounders",
              "Connect with marketers/designers",
              "Build startup friendships"
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({ number, title, icon, items }: { number: string, title: string, icon: React.ReactNode, items: string[] }) {
  return (
    <motion.div variants={cardVariants} className="bg-[#212121] rounded-3xl p-8 flex flex-col h-[400px] lg:h-full group">
      <div className="bg-black/50 w-12 h-12 rounded-2xl flex items-center justify-center mb-8">
        {icon}
      </div>
      
      <div className="flex items-baseline gap-3 mb-6">
        <span className="text-gray-500 text-sm font-medium">{number}</span>
        <h3 className="text-primary text-xl font-medium">{title}</h3>
      </div>

      <ul className="flex flex-col gap-4 mb-auto">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary shrink-0" />
            <span className="text-gray-400 text-sm">{item}</span>
          </li>
        ))}
      </ul>

      <button className="flex items-center justify-between w-full mt-8 pt-6 border-t border-white/10 text-primary group-hover:text-white transition-colors">
        <span className="text-sm font-medium">Learn more</span>
        <ArrowRight className="w-5 h-5 -rotate-45" />
      </button>
    </motion.div>
  );
}
