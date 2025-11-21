"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import { useTheme } from "next-themes";
import { Product } from "@/types";
import { MiniBottle } from "@/components/Scene";
import { ProductPopup } from "@/components/pages/ShopPage";

interface ProductCardProps {
  product: Product;
  index: number;
  isPreview: boolean;
  onSelect: (product: Product | null) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  isPreview,
  onSelect,
  onAddToCart,
}) => {
  const { theme } = useTheme();
  const tc = {
    text: theme === "dark" ? "text-white" : "text-zinc-950",
    textDim: theme === "dark" ? "text-zinc-700" : "text-zinc-400",
    cardBg: theme === "dark" ? "bg-zinc-900/50" : "bg-white/70",
    border: theme === "dark" ? "border-white/10" : "border-zinc-200",
  };

  return (
    <div className={`relative ${isPreview ? "z-30" : "z-0"}`}>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -5 }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(product);
        }}
        className={`${tc.cardBg} backdrop-blur-lg border ${tc.border} h-[340px] md:h-[380px] flex flex-col justify-between group cursor-pointer hover:border-brand-orange/50 transition-colors relative overflow-hidden rounded-lg shadow-sm`}
      >
        <div className="flex justify-between items-start relative z-10 p-6">
          {product.tag ? (
            <span className="font-mono text-[10px] text-black bg-brand-orange px-2 py-0.5 font-bold">
              {product.tag}
            </span>
          ) : (
            <span />
          )}
          <Plus
            className={`${tc.textDim} group-hover:${tc.text} transition-colors`}
            size={20}
          />
        </div>

        <div className="absolute inset-0 top-10 bottom-20 pointer-events-none">
          <Canvas
            camera={{ position: [0, 1, 4], fov: 45 }}
            className="pointer-events-none"
            style={{ pointerEvents: "none" }}
          >
            <ambientLight intensity={theme === "dark" ? 1 : 1.5} />
            <pointLight position={[5, 5, 5]} intensity={2} />
            <Suspense fallback={null}>
              <MiniBottle color={product.color} shape={product.shape} />
            </Suspense>
          </Canvas>
        </div>

        <div
          className={`relative z-10 p-6 bg-linear-to-t ${
            theme === "dark"
              ? "from-black/90 via-black/50"
              : "from-white/95 via-white/60"
          } to-transparent`}
        >
          <h3
            className={`text-xl md:text-2xl font-bold ${tc.text} leading-none mb-1`}
          >
            {product.name}
          </h3>
          <p className="font-mono text-brand-orange text-sm font-bold">
            ${product.price.toFixed(2)}
          </p>
        </div>
      </motion.div>

      <AnimatePresence>
        {isPreview && (
          <ProductPopup
            product={product}
            onClose={() => onSelect(null)}
            addToCart={onAddToCart}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
