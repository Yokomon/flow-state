"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  onClick,
}) => {
  const { theme } = useTheme();
  const tc = {
    bg: theme === "dark" ? "bg-zinc-900/50" : "bg-white/70",
    border: theme === "dark" ? "border-white/10" : "border-zinc-200",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -5 } : undefined}
      onClick={onClick}
      className={`${tc.bg} backdrop-blur-lg border ${tc.border} rounded-lg shadow-sm transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );
};
