"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

// Galería de la ficha de obra: foto grande + miniaturas debajo.
// Click en la foto grande abre el zoom oscuro (con flechas si hay varias).
export default function ObraGaleria({
  fotos,
  alt,
}: {
  fotos: string[];
  alt: string;
}) {
  const [actual, setActual] = useState(0);
  const [open, setOpen] = useState(false);
  const [toqueX, setToqueX] = useState<number | null>(null);

  const mover = useCallback(
    (dir: -1 | 1) => setActual((i) => (i + dir + fotos.length) % fotos.length),
    [fotos.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, mover]);

  if (fotos.length === 0) {
    return <div className="aspect-[4/5] w-full rounded-md" />;
  }

  return (
    <div>
      <div className="relative group">
      <button
        type="button"
        onClick={() => setOpen(true)}
        onTouchStart={(e) => setToqueX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toqueX === null || fotos.length < 2) return;
          const dx = e.changedTouches[0].clientX - toqueX;
          if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1);
          setToqueX(null);
        }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-md cursor-zoom-in block"
        aria-label="Ampliar imagen"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={fotos[actual]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0"
          >
            <Image
              src={fotos[actual]}
              alt={alt}
              fill
              priority
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
      </button>

      {fotos.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => mover(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-cream/40 border border-texto/20 text-texto flex items-center justify-center hover:bg-cream/90 transition md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            aria-label="Foto anterior"
          >
            <span aria-hidden="true" className="text-lg leading-none -mt-0.5">&#8249;</span>
          </button>
          <button
            type="button"
            onClick={() => mover(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-cream/40 border border-texto/20 text-texto flex items-center justify-center hover:bg-cream/90 transition md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
            aria-label="Foto siguiente"
          >
            <span aria-hidden="true" className="text-lg leading-none -mt-0.5">&#8250;</span>
          </button>
        </>
      )}
      </div>

      {fotos.length > 1 && (
        <p className="text-xs text-texto text-right mt-2">
          {actual + 1} / {fotos.length}
        </p>
      )}

      {fotos.length > 1 && (
        <div className="flex gap-3 mt-4 flex-wrap">
          {fotos.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActual(i)}
              className={`relative w-16 h-16 md:w-20 md:h-20 bg-sand/20 overflow-hidden rounded-md border transition-colors ${
                i === actual ? "border-charcoal" : "border-transparent opacity-70 hover:opacity-100"
              }`}
              aria-label={`Ver foto ${i + 1}`}
            >
              <Image src={src} alt="" fill className="object-contain p-1.5" sizes="80px" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-cream/95 flex items-center justify-center p-4 md:p-10"
            onClick={() => setOpen(false)}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 md:top-8 md:right-8 text-texto text-sm border border-texto/40 px-3 py-1.5 rounded-md hover:bg-sand/40 transition-colors z-10"
              aria-label="Cerrar"
            >
              Cerrar ✕
            </button>

            {fotos.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); mover(-1); }}
                  className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 text-texto text-2xl border border-texto/40 w-10 h-10 rounded-md hover:bg-sand/40 transition-colors z-10"
                  aria-label="Foto anterior"
                >
                  ‹
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); mover(1); }}
                  className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 text-texto text-2xl border border-texto/40 w-10 h-10 rounded-md hover:bg-sand/40 transition-colors z-10"
                  aria-label="Foto siguiente"
                >
                  ›
                </button>
              </>
            )}

            <div
              className="relative w-full h-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={fotos[actual]}
                alt={alt}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
