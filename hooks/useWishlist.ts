"use client";

import { useContext } from "react";
import { WishlistContext } from "@/contexts/WishlistContext";

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside a WishlistProvider");
  return context;
}
