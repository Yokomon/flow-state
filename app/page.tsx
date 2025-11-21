"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { Canvas } from "@react-three/fiber";
import { useTheme } from "next-themes";
import Scene, { TransitionBottle } from "@/components/Scene";
import Overlay from "@/components/Overlay";
import { Page, Product, CartItem } from "@/types";

const App: React.FC = () => {
  const [page, setPage] = useState<Page>("home");
  const [bottleColorMode, setBottleColorMode] = useState<"orange" | "black">(
    "orange"
  );
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const { theme } = useTheme();

  const toggleBottleColor = () => {
    setBottleColorMode((prev) => (prev === "orange" ? "black" : "orange"));
    if (bottleColorMode === "orange") {
      toast("Stealth Mode Engaged", {
        description: "System lights dimmed.",
        style: {
          background: theme === "dark" ? "#0a0a0a" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
          border: "1px solid #333",
        },
      });
    } else {
      toast("Active Mode Engaged", {
        description: "System lights restored.",
        style: {
          background: theme === "dark" ? "#0a0a0a" : "#fff",
          color: "#FF4500",
          border: "1px solid #FF4500",
        },
      });
    }
  };

  const addToCart = (product: Product) => {
    const newItem: CartItem = {
      ...product,
      cartId: Math.random().toString(36).substr(2, 9),
    };
    setCart([...cart, newItem]);
    toast.success("ADDED TO MANIFEST", {
      description: `${product.name} secured.`,
      style: {
        background: theme === "dark" ? "#0a0a0a" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        border: "1px solid #888",
      },
    });
  };

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
    toast("Item Removed", {
      style: {
        background: theme === "dark" ? "#0a0a0a" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
      },
    });
  };

  const checkout = () => {
    toast.success("ORDER INITIATED", {
      description: "Welcome to the Flow State.",
      duration: 5000,
      style: {
        background: "#FF4500",
        color: "#000",
        border: "none",
        fontWeight: "bold",
      },
    });
    setCart([]);
  };

  return (
    <div
      className={`w-full h-dvh ${
        theme === "dark" ? "bg-brand-black" : "bg-[#f4f4f5]"
      } relative overflow-hidden font-grotesk selection:bg-brand-orange selection:text-brand-black transition-colors duration-500`}
    >
      <Scene
        activePage={page}
        colorMode={bottleColorMode}
        toggleColor={toggleBottleColor}
        previewProduct={previewProduct}
      />

      <Overlay
        activePage={page}
        setPage={setPage}
        colorMode={bottleColorMode}
        previewProduct={previewProduct}
        setPreviewProduct={setPreviewProduct}
        cart={cart}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        checkout={checkout}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ scaleY: 1, originY: 0 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-50 bg-brand-orange pointer-events-none overflow-hidden flex items-center justify-center"
        >
          <div className="w-full h-full max-w-lg max-h-lg aspect-square flex items-center justify-center">
            <Canvas camera={{ position: [0, 0, 9], fov: 40 }}>
              <ambientLight intensity={0.8} />
              <spotLight
                position={[10, 10, 10]}
                angle={0.15}
                penumbra={1}
                intensity={2}
              />
              <pointLight position={[-10, -10, -10]} intensity={0.5} />
              <TransitionBottle />
            </Canvas>
          </div>
        </motion.div>
      </AnimatePresence>

      <div
        className={`absolute inset-0 z-40 pointer-events-none ${
          theme === "dark"
            ? "opacity-[0.06] mix-blend-overlay"
            : "opacity-[0.03] mix-blend-multiply"
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {theme === "dark" && (
        <div className="absolute inset-0 z-30 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
      )}
    </div>
  );
};

export default App;
