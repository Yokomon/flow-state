import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useTheme } from "next-themes";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}

export const Sheet: React.FC<SheetProps> = ({
  open,
  onOpenChange,
  children,
}) => {
  return <AnimatePresence>{open && <>{children}</>}</AnimatePresence>;
};

export const SheetTrigger: React.FC<{
  children: React.ReactNode;
  onClick: () => void;
}> = ({ children, onClick }) => {
  return <div onClick={onClick}>{children}</div>;
};

interface SheetContentProps {
  children: React.ReactNode;
  side?: "right" | "left" | "top" | "bottom";
  onClose: () => void;
  className?: string;
}

export const SheetContent: React.FC<SheetContentProps> = ({
  children,
  side = "right",
  onClose,
  className = "",
}) => {
  const { theme } = useTheme();

  const variants = {
    initial: {
      x: side === "right" ? "100%" : side === "left" ? "-100%" : 0,
      y: side === "bottom" ? "100%" : side === "top" ? "-100%" : 0,
    },
    animate: { x: 0, y: 0 },
    exit: {
      x: side === "right" ? "100%" : side === "left" ? "-100%" : 0,
      y: side === "bottom" ? "100%" : side === "top" ? "-100%" : 0,
    },
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm pointer-events-auto"
      />
      <motion.div
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className={`fixed z-70 gap-4 p-6 shadow-2xl transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500 pointer-events-auto
          ${
            side === "right"
              ? "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm"
              : ""
          }
          ${
            theme === "dark"
              ? "bg-brand-dark border-white/10"
              : "bg-white border-black/10"
          }
          ${className}
        `}
      >
        <div className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-secondary">
          <button
            onClick={onClose}
            className={`p-2 rounded-full transition-colors ${
              theme === "dark"
                ? "hover:bg-white/10 text-white"
                : "hover:bg-black/5 text-black"
            }`}
          >
            <X size={24} />
            <span className="sr-only">Close</span>
          </button>
        </div>
        {children}
      </motion.div>
    </>
  );
};

export const SheetHeader: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`flex flex-col space-y-2 text-center sm:text-left ${className}`}
  >
    {children}
  </div>
);

export const SheetTitle: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => {
  const { theme } = useTheme();
  return (
    <h2
      className={`text-lg font-semibold ${
        theme === "dark" ? "text-white" : "text-zinc-950"
      } ${className}`}
    >
      {children}
    </h2>
  );
};

export const SheetDescription: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => {
  const { theme } = useTheme();
  return (
    <p
      className={`text-sm ${
        theme === "dark" ? "text-zinc-400" : "text-zinc-500"
      } ${className}`}
    >
      {children}
    </p>
  );
};

export const SheetFooter: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={`flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 ${className}`}
  >
    {children}
  </div>
);
