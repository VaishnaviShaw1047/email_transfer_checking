"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";

export function MotionSection({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<typeof motion.section>, "children" | "className" | "initial" | "whileInView" | "viewport" | "transition">) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className={className}
      {...props}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.42, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
