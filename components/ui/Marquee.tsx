"use client";

import React from "react";
import { useTheme } from "next-themes";

interface MarqueeProps {
  text: string;
  repeat?: number;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  text,
  repeat = 4,
  className = "",
}) => {
  const { theme } = useTheme();

  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 w-full overflow-hidden pointer-events-none ${
        theme === "dark"
          ? "opacity-20 mix-blend-overlay"
          : "opacity-10 mix-blend-multiply"
      } z-0 ${className}`}
    >
      <div className="whitespace-nowrap animate-marquee flex gap-8">
        {[...Array(repeat)].map((_, i) => (
          <span
            key={i}
            className={`text-[15vw] font-black text-transparent stroke-text font-grotesk italic leading-none ${
              theme === "dark" ? "stroke-white" : "stroke-black"
            }`}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
};
