"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { addToCart } from "@/lib/cart";

export function HeroBuyButton({ product, label }: { product: Product; label: string }) {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  return <button type="button" className="bs-buy" disabled={busy} onClick={() => {
    setBusy(true);
    addToCart(product, 1);
    router.push("/carrito");
  }}>{busy ? "Agregando…" : label}</button>;
}
