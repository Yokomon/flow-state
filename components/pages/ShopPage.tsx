import React from "react";
import { motion } from "framer-motion";
import { X, Plus } from "lucide-react";
import { useTheme } from "next-themes";
import { Product, CartItem } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "NEON CYAN",
    price: 55,
    color: "#00FFFF",
    tag: "POP",
    description: "Electric blue finish for maximum visibility.",
    shape: "standard",
  },
  {
    id: "p2",
    name: "PLASMA YLW",
    price: 55,
    color: "#FFFF00",
    tag: "HAZARD",
    description: "High-voltage yellow. Warning: Extremely bright.",
    shape: "standard",
  },
  {
    id: "p3",
    name: "HOT PINK",
    price: 60,
    color: "#FE019A",
    tag: "VIBE",
    description: "Retrowave aesthetics. Ultraviolet reactive coating.",
    shape: "tall",
  },
  {
    id: "p4",
    name: "LIME WIRE",
    price: 50,
    color: "#00FF00",
    tag: "TOXIC",
    description: "Radioactive green. Glows under blacklight.",
    shape: "wide",
  },
  {
    id: "p5",
    name: "MAGMA ORANGE",
    price: 45,
    color: "#FF4500",
    tag: "CORE",
    description: "The signature brand color. Molten visuals.",
    shape: "standard",
  },
];

interface ShopPageProps {
  selectProduct: (p: Product | null) => void;
  previewProduct: Product | null;
  addToCart: (p: Product) => void;
}

export const ProductPopup = ({
  product,
  onClose,
  addToCart,
}: {
  product: Product;
  onClose: () => void;
  addToCart: (p: Product) => void;
}) => {
  const { theme } = useTheme();
  const tc = {
    text: theme === "dark" ? "text-white" : "text-zinc-950",
    textMuted: theme === "dark" ? "text-zinc-400" : "text-zinc-600",
    bg: theme === "dark" ? "bg-[#111] border-white/20" : "bg-white border-zinc-200",
  };

  return (
    <motion.div
      onClick={(e) => e.stopPropagation()}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`absolute -inset-4 md:-inset-6 z-50 ${tc.bg} border shadow-2xl rounded-xl p-6 flex flex-col justify-between`}
    >
      <div className="flex justify-between items-start">
        <div>
          {product.tag && (
            <span className="font-mono text-[10px] text-black bg-brand-orange px-2 py-0.5 font-bold mb-2 inline-block">
              {product.tag}
            </span>
          )}
          <h3
            className={`text-2xl md:text-3xl font-bold ${tc.text} leading-none italic`}
          >
            {product.name}
          </h3>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className={`p-1 rounded-full hover:${tc.bg} ${tc.textMuted} hover:${tc.text}`}
        >
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-end pb-4 space-y-4">
        <p className={`${tc.textMuted} text-sm leading-relaxed font-medium`}>
          {product.description}
        </p>
        <div
          className={`flex justify-between items-center border-t border-b border-dashed ${
            theme === "dark" ? "border-gray-700" : "border-zinc-300"
          } py-2`}
        >
          <span className="text-xs font-mono text-brand-orange">SPEC</span>
          <span className={`text-xs font-bold ${tc.text} uppercase`}>
            {product.shape || "STANDARD"} CHASSIS
          </span>
        </div>
      </div>

      <div className="flex gap-4 items-center">
        <span className={`text-2xl font-bold ${tc.text}`}>
          ${product.price}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
            onClose();
          }}
          className="flex-1 bg-brand-orange text-black font-bold py-3 uppercase hover:brightness-110 transition-all text-sm flex items-center justify-center gap-2 rounded-sm"
        >
          Add <Plus size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export const ShopPage: React.FC<ShopPageProps> = ({
  selectProduct,
  previewProduct,
  addToCart,
}) => {
  const { theme } = useTheme();

  return (
    <motion.div
      onClick={() => previewProduct && selectProduct(null)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full pt-24 md:pt-32 px-4 md:px-20 relative z-10 overflow-y-auto overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto pb-32">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-2">
          <h2 className="text-4xl md:text-5xl font-black italic inventory-title">
            INVENTORY
          </h2>
          <span className="font-mono text-brand-orange font-bold">
            LIMITED RUN: 5 UNITS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {PRODUCTS.map((item, i) => (
            <ProductCard
              key={item.id}
              product={item}
              index={i}
              isPreview={previewProduct?.id === item.id}
              onSelect={selectProduct}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>

      <style>{`
        .inventory-title {
          color: ${theme === "light" ? "#fff" : "#ffffff"};
          -webkit-text-stroke: ${theme === "light" ? "1.5px #000" : "0px"};
        }
        @media (min-width: 768px) {
          .inventory-title {
            color: ${theme === "light" ? "#09090b" : "#ffffff"};
            -webkit-text-stroke: 0px;
          }
        }
      `}</style>
    </motion.div>
  );
};

