import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

interface FooterProps {
  colorMode: "orange" | "black";
}

export const Footer: React.FC<FooterProps> = ({ colorMode }) => {
  const { theme } = useTheme();
  const tc = {
    text: theme === "dark" ? "text-white" : "text-zinc-950",
  };

  return (
    <motion.footer
      className="hidden md:flex p-6 md:p-8 justify-between items-end pointer-events-none z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <div className="flex gap-8">
        <div className="flex flex-col">
          <span className="text-brand-orange font-mono text-xs font-bold">
            SYSTEM
          </span>
          <span className={`text-xl font-bold ${tc.text}`}>
            {colorMode === "orange" ? "ONLINE" : "STANDBY"}
          </span>
        </div>
      </div>

      <div className="flex gap-1 items-end">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: [10, 30, 10] }}
            transition={{
              repeat: Infinity,
              duration: 1,
              delay: i * 0.1,
              ease: "linear",
            }}
            className="w-1 bg-brand-orange"
          />
        ))}
      </div>
    </motion.footer>
  );
};

