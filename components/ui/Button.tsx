"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ButtonProps
  extends Omit<
    HTMLMotionProps<"button">,
    "onDrag" | "onDragStart" | "onDragEnd"
  > {
  variant?: "primary" | "secondary" | "ghost";
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  icon: Icon,
  iconPosition = "right",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "font-bold font-mono uppercase transition-all flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-brand-orange text-black hover:bg-black hover:text-white hover:scale-105 shadow-lg",
    secondary:
      "bg-transparent border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-black",
    ghost: "bg-transparent hover:bg-white/10 text-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon size={18} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={18} />}
    </motion.button>
  );
};
