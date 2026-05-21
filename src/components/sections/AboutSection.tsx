import { WordsPullUpMultiStyle } from "../ui/WordsPullUpMultiStyle";
import { AnimatedParagraph } from "../ui/AnimatedParagraph";

export function AboutSection() {
  const headingSegments = [
    { text: "We are building " },
    { text: "the startup social network ", className: "font-serif italic" },
    { text: "for ambitious first-time founders." },
  ];

  return (
    <section className="bg-black py-20 md:py-32 px-4 md:px-6">
      <div className="bg-[#101010] rounded-3xl p-8 md:p-16 lg:p-24 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Label */}
        <div className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-8 md:mb-12">
          Founder Network
        </div>

        {/* Heading */}
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-4xl mx-auto leading-[0.95] sm:leading-[0.9] text-[#E1E0CC] mb-12 md:mb-16">
          <WordsPullUpMultiStyle segments={headingSegments} />
        </div>

        {/* Paragraph */}
        <div className="max-w-2xl mx-auto text-[#DEDBC8] text-xs sm:text-sm md:text-base leading-relaxed">
          <AnimatedParagraph 
            text="People don’t join communities for information anymore. They join for identity, networking, accountability, opportunities, and belonging. Subtle Startups exists to help founders stop building alone and start growing together publicly." 
            className="justify-center"
          />
        </div>
      </div>
    </section>
  );
}
