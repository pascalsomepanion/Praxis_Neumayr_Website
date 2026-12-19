"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Setzt die Klasse `is-in`, sobald der Block ins Bild scrollt (einmalig). */
export function InView({ children, className = "", as: Tag = "div", threshold = 0.25 }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" | "figure"; threshold?: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return (
    <Tag ref={ref as never} className={`${className} reveal ${inView ? "is-in" : ""}`}>
      {children}
    </Tag>
  );
}
