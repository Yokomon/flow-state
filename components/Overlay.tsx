"use client";

import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Page, Product, CartItem } from "@/types";
import { NavBar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { CartSheet } from "@/components/layout/CartSheet";
import { HomePage } from "@/components/pages/HomePage";
import { ShopPage } from "@/components/pages/ShopPage";
import { SciencePage } from "@/components/pages/SciencePage";
import { StoryPage } from "@/components/pages/StoryPage";
import { TeamPage } from "@/components/pages/TeamPage";

interface OverlayProps {
  activePage: Page;
  setPage: (p: Page) => void;
  colorMode: "orange" | "black";
  previewProduct: Product | null;
  setPreviewProduct: (p: Product | null) => void;
  cart: CartItem[];
  addToCart: (p: Product) => void;
  removeFromCart: (id: string) => void;
  checkout: () => void;
}

const Overlay: React.FC<OverlayProps> = ({
  activePage,
  setPage,
  colorMode,
  previewProduct,
  setPreviewProduct,
  cart,
  addToCart,
  removeFromCart,
  checkout,
}) => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handlePageChange = (p: Page) => {
    setPage(p);
    setPreviewProduct(null);
  };

  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-between overflow-hidden pointer-events-none">
      <NavBar
        activePage={activePage}
        setPage={handlePageChange}
        cartCount={cart.length}
        openCart={() => setIsCartOpen(true)}
      />

      <MobileNav activePage={activePage} setPage={handlePageChange} />

      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        removeFromCart={removeFromCart}
        checkout={checkout}
      />

      <main className="flex-1 relative min-h-0 pointer-events-auto">
        <AnimatePresence mode="wait">
          {activePage === "home" && (
            <HomePage key="home" setPage={handlePageChange} />
          )}
          {activePage === "shop" && (
            <ShopPage
              key="shop"
              selectProduct={setPreviewProduct}
              previewProduct={previewProduct}
              addToCart={addToCart}
            />
          )}
          {activePage === "science" && <SciencePage key="science" />}
          {activePage === "story" && <StoryPage key="story" />}
          {activePage === "team" && <TeamPage key="team" />}
        </AnimatePresence>
      </main>

      <Footer colorMode={colorMode} />
    </div>
  );
};

export default Overlay;
