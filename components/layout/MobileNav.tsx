import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShoppingBag, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Page } from "@/types";

interface MobileNavProps {
  activePage: Page;
  setPage: (p: Page) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activePage, setPage }) => {
  const { theme } = useTheme();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const tc = {
    icon: theme === "dark" ? "text-white" : "text-zinc-900",
    text: theme === "dark" ? "text-white" : "text-zinc-950",
    bg: theme === "dark" ? "bg-black/95" : "bg-white/95",
    navBg: theme === "dark" ? "bg-black/90 border-white/10" : "bg-white/90 border-zinc-200",
  };

  const handlePageChange = (p: Page) => {
    setPage(p);
    setMobileNavOpen(false);
  };

  return (
    <>
      <div
        className={`md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-4 ${tc.navBg} backdrop-blur-lg p-2 rounded-full border shadow-xl pointer-events-auto`}
      >
        {[
          { id: "home", icon: <Zap size={20} /> },
          { id: "shop", icon: <ShoppingBag size={20} /> },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => handlePageChange(item.id as Page)}
            className={`p-3 rounded-full ${
              activePage === item.id ? "bg-brand-orange text-black" : tc.icon
            }`}
          >
            {item.icon}
          </button>
        ))}
        <button
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className={`p-3 rounded-full ${tc.icon} ${
            theme === "dark" ? "bg-white/10" : "bg-zinc-100"
          }`}
        >
          {mobileNavOpen ? (
            <X size={20} />
          ) : (
            <div className="font-bold text-xs">MENU</div>
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`fixed inset-0 ${tc.bg} z-40 flex flex-col items-center justify-center space-y-8 pointer-events-auto`}
            onClick={() => setMobileNavOpen(false)}
          >
            {["home", "shop", "science", "story", "team"].map((p) => (
              <button
                key={p}
                onClick={() => handlePageChange(p as Page)}
                className={`text-4xl font-bold ${tc.text} uppercase`}
              >
                {p}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

