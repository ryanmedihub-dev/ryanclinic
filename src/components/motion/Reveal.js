"use client";

import { motion, MotionConfig } from "framer-motion";
import { fadeUp, maskReveal, lineGrow, stagger, VIEWPORT } from "@/lib/motion";

const TAGS = {
  div: motion.div,
  section: motion.section,
  p: motion.p,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  span: motion.span,
  article: motion.article,
};

/** Wraps the page so transform-based motion follows the OS reduced-motion setting. */
export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades and lifts content into view once. */
export function Reveal({ as = "div", delay = 0, className, children, ...rest }) {
  const Tag = TAGS[as] || motion.div;
  return (
    <Tag
      data-reveal="1"
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers its <Item> children. */
export function Stagger({ as = "div", gap = 0.08, delay = 0, className, children, ...rest }) {
  const Tag = TAGS[as] || motion.div;
  return (
    <Tag
      data-reveal="1"
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Item({ as = "div", className, children, ...rest }) {
  const Tag = TAGS[as] || motion.div;
  return (
    <Tag className={className} variants={fadeUp} {...rest}>
      {children}
    </Tag>
  );
}

/** Clip-path image reveal (bottom to top). */
export function MaskReveal({ delay = 0, className, children }) {
  return (
    <motion.div
      data-reveal="1"
      className={className}
      variants={maskReveal}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

/** Animated decorative red rule. */
export function RedLine({ delay = 0, className = "" }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block h-[3px] origin-left rounded-full bg-[#E30A17] ${className}`}
      variants={lineGrow}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    />
  );
}

/** Small uppercase red label used above section headings. */
export function Eyebrow({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-white/70" : "text-[#E30A17]"
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-[#E30A17]" />
      {children}
    </span>
  );
}
