import { useEffect } from "react";

/** Entrada e saída: os elementos aparecem ao entrar na tela e recolhem ao sair dela. */
export default function useRevela() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const alvos = document.querySelectorAll("[data-revela]");
    const io = new IntersectionObserver(
      (itens) => itens.forEach(({ target, isIntersecting, boundingClientRect }) => {
        target.classList.toggle("fora", !isIntersecting);
        target.classList.toggle("acima", !isIntersecting && boundingClientRect.top < 0);
      }),
      { rootMargin: "-6% 0px -6% 0px" },
    );
    alvos.forEach((a) => {
      a.classList.add("revela");
      io.observe(a);
    });
    return () => io.disconnect();
  }, []);
}
