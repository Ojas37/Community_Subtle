import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "./WordsPullUp";

interface Segment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[];
  className?: string;
}

export function WordsPullUpMultiStyle({ segments, className }: WordsPullUpMultiStyleProps) {
  const container = useRef(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      ref={container}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={cn("inline-flex flex-wrap justify-center", className)}
    >
      {segments.map((segment, segIndex) => {
        const words = segment.text.split(" ");
        return words.map((word, wordIndex) => (
          <motion.span
            key={`${segIndex}-${wordIndex}`}
            variants={wordVariants}
            className={cn("mr-[0.25em] inline-block", segment.className)}
          >
            {word}
          </motion.span>
        ));
      })}
    </motion.div>
  );
}
