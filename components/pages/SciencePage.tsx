import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { getThemeColors } from "@/utils/theme";

const STATS = [
  {
    label: "THERMAL LOCK",
    val: "24HRS",
    desc: "Vacuum insulation barrier.",
  },
  {
    label: "ALLOY GRADE",
    val: "316L",
    desc: "Medical grade stainless steel.",
  },
  {
    label: "COATING",
    val: "DITHER",
    desc: "Tactile grip enhancement.",
  },
  {
    label: "VOLUME",
    val: "32oz",
    desc: "Optimal hydration payload.",
  },
];

export const SciencePage: React.FC = () => {
  const { theme } = useTheme();
  const tc = getThemeColors(theme);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex items-center justify-center md:justify-end px-8 md:px-20 relative z-10 pointer-events-none pt-20"
    >
      <div
        className={`w-full max-w-xl space-y-8 pointer-events-auto p-10 rounded-xl backdrop-blur-xl border ${tc.border} shadow-2xl ${tc.cardBg}`}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="w-20 h-1 bg-brand-orange mb-8 origin-left"
        />
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className={`text-5xl md:text-6xl font-black ${tc.text} tracking-tight`}
        >
          MOLECULAR
          <br />
          PRECISION
        </motion.h2>

        <div className="grid grid-cols-2 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`border-l-2 ${
                theme === "dark" ? "border-white/20" : "border-zinc-300"
              } pl-4`}
            >
              <h4 className="font-mono text-brand-orange text-xs mb-1 font-bold">
                {stat.label}
              </h4>
              <p className={`text-2xl md:text-3xl font-bold ${tc.text} mb-1`}>
                {stat.val}
              </p>
              <p
                className={`text-xs ${tc.textMuted} leading-tight font-medium`}
              >
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

