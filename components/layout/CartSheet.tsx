import React from "react";
import { ShoppingBag, X } from "lucide-react";
import { useTheme } from "next-themes";
import { CartItem } from "@/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/Sheet";

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  checkout: () => void;
}

export const CartSheet: React.FC<CartSheetProps> = ({
  isOpen,
  onClose,
  cart,
  removeFromCart,
  checkout,
}) => {
  const { theme } = useTheme();
  const tc = {
    text: theme === "dark" ? "text-white" : "text-zinc-950",
    textMuted: theme === "dark" ? "text-zinc-400" : "text-zinc-600",
    textDim: theme === "dark" ? "text-zinc-700" : "text-zinc-400",
    cardBg: theme === "dark" ? "bg-zinc-900/50" : "bg-white/70",
    border: theme === "dark" ? "border-white/10" : "border-zinc-200",
  };
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent onClose={onClose} className="w-full max-w-[450px]">
        <SheetHeader className="mb-8">
          <SheetTitle className="text-2xl font-grotesk italic">
            DEPLOYMENT QUEUE
          </SheetTitle>
          <SheetDescription>Review your hydration manifest.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar h-[calc(100vh-250px)]">
          {cart.length === 0 ? (
            <div
              className={`h-full flex flex-col items-center justify-center ${tc.textDim} space-y-4`}
            >
              <ShoppingBag size={48} strokeWidth={1} />
              <p className="font-mono uppercase text-sm font-medium">
                Empty Manifest
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartId}
                className={`${tc.cardBg} border ${tc.border} p-4 flex gap-4 items-center group`}
              >
                <div
                  className={`w-16 h-16 rounded bg-linear-to-br ${
                    theme === "dark" ? "from-white/10" : "from-black/5"
                  } to-transparent border ${tc.border}`}
                  style={{ backgroundColor: item.color }}
                ></div>
                <div className="flex-1">
                  <h3 className={`font-bold ${tc.text}`}>{item.name}</h3>
                  <p className="text-brand-orange font-mono text-sm">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartId)}
                  className={`opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity ${tc.textMuted} hover:${tc.text}`}
                >
                  <X size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        <SheetFooter className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="w-full space-y-4">
            <div className="flex justify-between items-end">
              <span className={`font-mono ${tc.textMuted} font-bold`}>
                TOTAL
              </span>
              <span className={`text-3xl font-bold ${tc.text}`}>
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => {
                checkout();
                onClose();
              }}
              disabled={cart.length === 0}
              className="w-full bg-brand-orange text-black py-4 font-bold font-mono uppercase hover:bg-black hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              INITIATE ORDER
            </button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
