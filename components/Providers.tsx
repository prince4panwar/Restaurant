"use client";

import type { ReactNode } from "react";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import CartDrawer from "@/components/cart/CartDrawer";
import CursorGlow from "@/components/ui/CursorGlow";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        <ScrollProgress />
        <CursorGlow />
        {children}
        <CartDrawer />
      </WishlistProvider>
    </CartProvider>
  );
}
