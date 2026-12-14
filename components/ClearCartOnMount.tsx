"use client";

import { useEffect } from "react";
import { useCart } from "./CartProvider";

export default function ClearCartOnMount() {
  const { clear } = useCart();
  useEffect(() => {
    clear();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
