import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTheme } from "next-themes";
import { getThemeColors } from "@/utils/theme";

export const StoryPage: React.FC = () => {
  const { theme } = useTheme();
  const tc = getThemeColors(theme);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex items-center px-8 md:px-32 relative z-10"
    >
      <div
        className={`max-w-4xl p-12 rounded-2xl backdrop-blur-xl border ${tc.border} shadow-2xl ${tc.cardBg}`}
      >
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className={`text-3xl md:text-6xl font-thin ${tc.text} leading-tight`}
        >
          Water is the{" "}
          <span className="text-brand-orange font-bold">medium</span> of life.
          We didn't just design a bottle; we designed a{" "}
          <span className="italic font-medium">vessel for flow state</span>.
          Born from the need for focus in a chaotic world.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex gap-4"
        >
          <div
            className={`w-12 h-12 rounded-full border ${
              theme === "dark"
                ? "border-white/30 text-white"
                : "border-black/30 text-black"
            } flex items-center justify-center`}
          >
            <ArrowRight className="-rotate-45" />
          </div>
          <p className={`font-mono text-sm ${tc.textMuted} max-w-xs font-bold`}>
            ESTABLISHED {new Date().getFullYear()}. <br /> DESIGNED IN TOKYO.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
