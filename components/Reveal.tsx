"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

export type Direction = "left" | "right" | "up" | "down" | "zoom";

interface RevealProps {
  children: ReactNode;
  /** Where the element animates FROM */
  dir?: Direction;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}

export default function Reveal({
  children,
  dir = "up",
  delay = 0,
  className = "",
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const Tag = as as "div";
  const style = { "--delay": `${delay}ms` } as CSSProperties;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-dir={dir}
      style={style}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}
