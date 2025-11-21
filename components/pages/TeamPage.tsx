import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "next-themes";
import { getThemeColors } from "@/utils/theme";

const TEAM_MEMBERS = [
  {
    name: "ALEX V.",
    role: "FOUNDER / DESIGN",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "ELENA R.",
    role: "MATERIAL SCIENCE",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "MARCUS T.",
    role: "ENGINEERING",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
  },
];

export const TeamPage: React.FC = () => {
  const { theme } = useTheme();
  const tc = getThemeColors(theme);
  const isLight = theme === "light";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full pt-32 px-4 md:px-8 flex flex-col items-center relative z-10 overflow-y-auto overflow-x-hidden"
    >
      <div
        className={`flex flex-col items-center gap-12 max-w-6xl mx-auto pb-32 p-8 md:p-16 rounded-3xl transition-all duration-500 ${
          isLight
            ? "bg-white/60 backdrop-blur-2xl border border-white/60 shadow-2xl"
            : ""
        }`}
      >
        <div className="text-center px-4">
          <h2 className="font-mono tracking-widest mb-2 font-bold text-brand-orange">
            THE ARCHITECTS
          </h2>
          <p
            className={`${
              isLight ? "text-zinc-900 font-bold" : tc.textMuted
            } max-w-xl mx-auto text-lg`}
          >
            A collective of industrial designers, material scientists, and
            athletes obsessed with flow state.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="text-center group cursor-pointer w-full sm:w-auto"
            >
              <div
                className={`w-full sm:w-64 h-80 ${tc.cardBg} border ${tc.border} mb-6 relative overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700`}
              >
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
                <div
                  className={`absolute inset-0 bg-linear-to-b from-transparent ${
                    theme === "dark" ? "to-black/90" : "to-white/90"
                  }`}
                />
                <div className="absolute inset-0 bg-brand-orange/20 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3
                className={`text-3xl font-black italic ${
                  isLight ? "stroke-text-team-light" : tc.text
                }`}
              >
                {member.name}
              </h3>
              <p className="font-mono text-xs text-brand-orange mt-2 tracking-widest font-bold">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .stroke-text-team-light { 
          color: white;
          -webkit-text-stroke: 1.5px black;
        }
      `}</style>
    </motion.div>
  );
};
