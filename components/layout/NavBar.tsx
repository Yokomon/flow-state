import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Zap } from "lucide-react";
import { useTheme } from "next-themes";
import { Page } from "@/types";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getThemeColors } from "@/utils/theme";

interface NavBarProps {
  activePage: Page;
  setPage: (p: Page) => void;
  cartCount: number;
  openCart: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({
  activePage,
  setPage,
  cartCount,
  openCart,
}) => {
  const { theme } = useTheme();
  const tc = getThemeColors(theme);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 p-4 md:p-8 flex justify-between items-center z-50 pointer-events-auto"
    >
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => setPage("home")}
      >
        <div className="w-8 h-8 bg-brand-orange rounded-sm flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform">
          <Zap size={16} className="text-black fill-current" />
        </div>
        <h1
          className={`text-xl md:text-2xl font-bold font-grotesk tracking-tighter ${tc.text}`}
        >
          FLOW<span className="text-brand-orange">.</span>STATE
        </h1>
      </div>

      <nav
        className={`hidden md:flex gap-8 lg:gap-12 ${tc.bg} backdrop-blur-md px-8 py-3 rounded-full border ${tc.border} shadow-xl transition-colors duration-300`}
      >
        {[
          { id: "shop", label: "Shop" },
          { id: "science", label: "Science" },
          { id: "story", label: "Story" },
          { id: "team", label: "Team" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id as Page)}
            className={`font-mono text-sm uppercase tracking-widest transition-colors relative group ${
              activePage === item.id
                ? "text-brand-orange font-bold"
                : `${tc.textMuted} font-medium`
            } hover:${tc.text}`}
          >
            {item.label}
            {activePage === item.id && (
              <motion.div
                layoutId="navunderline"
                className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand-orange"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <ThemeToggle />

        <button
          onClick={openCart}
          className="flex items-center gap-2 bg-brand-orange text-black px-4 py-2 md:px-5 rounded-full hover:bg-white hover:scale-105 transition-all group relative shadow-lg shadow-brand-orange/20"
        >
          <ShoppingBag size={18} />
          <span className="font-bold text-sm font-mono hidden md:inline">
            CART ({cartCount})
          </span>
          <span className="font-bold text-sm font-mono md:hidden">
            ({cartCount})
          </span>
        </button>
      </div>
    </motion.header>
  );
};
