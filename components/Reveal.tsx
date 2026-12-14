"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";


export const EASE = [0.22, 1, 0.36, 1] as const;

const tags = {
  div: motion.div, section: motion.section, article: motion.article,
  h2: motion.h2, h3: motion.h3, p: motion.p, span: motion.span, li: motion.li,
} as const;

type Props = {
  as?: keyof typeof tags;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  id?: string;
  children: ReactNode;
};


export function Reveal({ as = "div", delay = 0, y = 28, duration = 0.8, className, id, children }: Props) {
  const reduce = useReducedMotion();
  const Tag = tags[as] as typeof motion.div;
  // Render the same markup for everyone. The server cannot know the visitor's Reduce Motion setting,
  // so it always sends the hidden starting state (opacity 0). Returning a plain element here when
  // `reduce` is true made React keep that server-side opacity:0 on the client and nothing ever
  // revealed it, so iPhone users with Reduce Motion on never saw these blocks. With Reduce Motion we
  // still reveal on scroll, just instantly and without the slide.
  return (
    <Tag
      id={id}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -80px 0px" }}
      transition={reduce ? { duration: 0 } : { duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}