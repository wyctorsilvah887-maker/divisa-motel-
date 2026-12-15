"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/content/site";

/** Sempre visível no celular; no computador aparece depois da capa, para não cobrir os botões. */
export function WhatsFloat() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a href={waLink()} target="_blank" rel="noopener" className={`btn btn--whats fixed inset-x-4 bottom-4 z-30 justify-center md:left-auto md:right-6 md:bottom-16 ${past ? "" : "md:!hidden"}`}>
      Reserva rápida no WhatsApp
    </a>
  );
}
