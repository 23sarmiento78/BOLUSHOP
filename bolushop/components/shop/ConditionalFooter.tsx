"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

const HIDE_ON = ["/carrito", "/checkout", "/exito", "/rechazado"];

export default function ConditionalFooter() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  if (HIDE_ON.some((path) => pathname === path || pathname?.startsWith(`${path}/`))) return null;
  return <Footer />;
}
