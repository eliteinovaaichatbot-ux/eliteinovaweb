import { motion, useReducedMotion } from "motion/react";
import { fadeUp } from "../../../lib/motion-presets";

export function RevealOnScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      variants={reduce ? undefined : fadeUp}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "visible"}
      viewport={{ once: true, margin: "-80px" }}
    >
      {children}
    </motion.div>
  );
}