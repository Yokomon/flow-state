import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTheme } from "next-themes";
import { Page } from "@/types";
import { Marquee } from "@/components/ui/Marquee";
import { Button } from "@/components/ui/Button";
import { getThemeColors } from "@/utils/theme";

interface HomePageProps {
  setPage: (p: Page) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ setPage }) => {
  const { theme } = useTheme();
  const tc = getThemeColors(theme);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col justify-center items-center relative px-4 pt-16 md:pt-0"
    >
      <Marquee text="HYDRATION EVOLVED FLOW STATE" />

      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-8 relative z-10 pointer-events-none h-full md:h-auto content-center">
        <div className="flex flex-col justify-center items-center md:items-start text-center md:text-left mt-10 md:mt-0">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] italic"
          >
            <span
              className={
                theme === "dark" ? "text-white" : "text-transparent stroke-text"
              }
            >
              PURE
            </span>
            <br />
            <span className="text-brand-orange mix-blend-normal">ENERGY</span>
          </motion.h1>
        </div>
        <div className="flex flex-col justify-start md:justify-center items-center md:items-end md:text-right mt-4 md:mt-0 pointer-events-auto pb-20 md:pb-0">
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`max-w-md space-y-6 backdrop-blur-lg p-8 rounded-xl border ${tc.border} shadow-xl ${tc.cardBg}`}
          >
            <p className="font-mono text-brand-orange tracking-[0.2em] text-sm font-bold">
              EDITION 001 / KINETICS
            </p>
            <p
              className={`text-xl md:text-2xl font-medium ${tc.textMuted} drop-shadow-sm leading-relaxed`}
            >
              Engineered for velocity. Triple-insulated chassis. High-flow
              aperture.
            </p>
            <div className="flex gap-4 justify-center md:justify-end pt-4">
              <Button
                onClick={() => setPage("shop")}
                className="px-10 py-4"
                icon={ArrowRight}
              >
                Acquire
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`.stroke-text { -webkit-text-stroke: 2px ${
        theme === "dark" ? "#fff" : "#000"
      }; }`}</style>
    </motion.div>
  );
};
