"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  threshold?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  threshold = 0.15,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const dirClass =
    direction === "up"
      ? "reveal"
      : direction === "down"
      ? "reveal"
      : direction === "left"
      ? "reveal"
      : direction === "right"
      ? "reveal"
      : "";

  const delayClass =
    delay > 0
      ? `reveal-delay-${Math.min(delay, 5)}`
      : "";

  const transformMap = {
    up: "translateY(30px)",
    down: "translateY(-30px)",
    left: "translateX(-30px)",
    right: "translateX(30px)",
    none: "none",
  };

  return (
    <div
      ref={ref}
      className={`${dirClass} ${delayClass} ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : transformMap[direction],
        transition: `opacity 0.7s ease-out ${delay * 0.1}s, transform 0.7s ease-out ${delay * 0.1}s`,
      }}
    >
      {children}
    </div>
  );
}
