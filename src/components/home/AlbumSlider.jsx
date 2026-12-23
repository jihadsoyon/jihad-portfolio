"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { album } from "@/data/album";

// offset = how many steps behind the front card (0 = front)
function pose(offset, n) {
  if (offset === 0) return { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 };
  if (offset === n - 1) return { x: -160, y: 10, scale: 0.9, rotate: -14, opacity: 0, zIndex: 40 }; // exiting card
  if (offset === 1) return { x: 0, y: -16, scale: 0.94, rotate: 4, opacity: 1, zIndex: 20 };
  if (offset === 2) return { x: 0, y: -32, scale: 0.88, rotate: -4, opacity: 0.7, zIndex: 10 };
  return { x: 0, y: -40, scale: 0.84, rotate: 0, opacity: 0, zIndex: 0 };
}

// The card is max-w-sm (384px) on desktop; the full-width on mobile.
const CARD_SIZES = "(max-width: 640px) 90vw, 384px";

export default function AlbumSlider() {
  const n = album.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((i) => (i + 1) % n);
  const prev = () => setIndex((i) => (i - 1 + n) % n);

  useEffect(() => {
    if (paused || n < 2) return;
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [paused, n]);

  const onDragEnd = (_, info) => {
    if (info.offset.x < -80 || info.velocity.x < -500) next();
    else if (info.offset.x > 80 || info.velocity.x > 500) prev();
  };

  return (
    <div
      className="relative mx-auto w-full max-w-sm pt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Back glow */}
      <div className="pointer-events-none absolute inset-x-6 top-16 -z-10 h-3/4 rounded-full bg-gradient-to-br from-primary via-fuchsia-500 to-cyan-400 opacity-25 blur-3xl" />

      <div className="relative aspect-[4/5]" style={{ perspective: 1000 }}>
        {album.map((p, i) => {
          const offset = (i - index + n) % n;
          const front = offset === 0;
          return (
            <motion.div
              key={p.src}
              animate={pose(offset, n)}
              transition={{ type: "spring", stiffness: 220, damping: 24 }}
              drag={front ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragEnd={front ? onDragEnd : undefined}
              whileDrag={{ scale: 1.03, rotate: 3, cursor: "grabbing" }}
              className="absolute inset-0 cursor-grab touch-pan-y rounded-[2rem] bg-gradient-to-br from-primary via-fuchsia-500 to-cyan-400 p-[2px] shadow-2xl shadow-primary/25"
              style={{ pointerEvents: front ? "auto" : "none" }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[1.9rem] bg-background">
                {/* Blurred background: fills empty space whatever the image shape */}
                <Image
                  src={p.src}
                  alt=""
                  aria-hidden
                  fill
                  sizes={CARD_SIZES}
                  draggable={false}
                  className="scale-125 select-none object-cover opacity-60 blur-2xl"
                />
                {/* Real photo: shown whole, nothing cropped */}
                <Image
                  src={p.src}
                  alt={p.en}
                  fill
                  sizes={CARD_SIZES}
                  draggable={false}
                  className="select-none object-contain"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur">
                  {p.en}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={prev}
          aria-label="Previous photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary/60 hover:bg-muted"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {album.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Photo ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-primary" : "w-2 bg-border"}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          aria-label="Next photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary/60 hover:bg-muted"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}