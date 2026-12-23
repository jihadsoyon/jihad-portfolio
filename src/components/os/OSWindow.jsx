// "use client";

// import { motion, useDragControls } from "framer-motion";
// import { useWindowManager } from "@/components/os/WindowManager";

// export default function OSWindow({
//   id,
//   title,
//   children,
//   x = 80,
//   y = 60,
//   width = 720,
//   height = 480,
// }) {
//   const {
//     windows,
//     focusedId,
//     boundsRef,
//     closeWindow,
//     minimizeWindow,
//     toggleMaximize,
//     focusWindow,
//   } = useWindowManager();

//   const win = windows.find((w) => w.id === id);
//   const controls = useDragControls();

//   if (!win) return null;

//   const isFocused = focusedId === id;
//   const isMinimized = win.status === "minimized";
//   const { maximized } = win;

//   // Maximized avastha-y position reset, normal avastha-y default position
//   const box = maximized
//     ? { left: 0, top: 0, width: "100%", height: "100%", x: 0, y: 0 }
//     : { left: x, top: y, width, height };

//   return (
//     <motion.section
//       role="dialog"
//       aria-label={title}
//       drag={!maximized}
//       dragControls={controls}
//       dragListener={false}
//       dragMomentum={false}
//       dragConstraints={boundsRef}
//       dragElastic={0.05}
//       onPointerDownCapture={() => focusWindow(id)}
//       initial={{ opacity: 0, scale: 0.96 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 0.2 }}
//       style={{ ...box, zIndex: win.z }}
//       className={`absolute flex-col overflow-hidden border border-white/10 shadow-2xl ${
//         maximized ? "rounded-none" : "rounded-2xl"
//       } ${isFocused ? "bg-[#0F172A]/75 backdrop-blur-2xl" : "bg-[#0F172A]/90"} ${
//         isMinimized ? "hidden" : "flex"
//       }`}
//     >
//       {/* Header: drag handle */}
//       <div
//         onPointerDown={(e) => {
//           if (!maximized) controls.start(e);
//         }}
//         className="relative flex h-10 shrink-0 cursor-default select-none touch-none items-center border-b border-white/10 px-3"
//       >
//         {/* Traffic lights: drag shuru korbe na */}
//         <div className="flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
//           <button
//             type="button"
//             aria-label="Close window"
//             onClick={() => closeWindow(id)}
//             className="h-3 w-3 rounded-full bg-[#FF5F57] transition hover:brightness-110"
//           />
//           <button
//             type="button"
//             aria-label="Minimize window"
//             onClick={() => minimizeWindow(id)}
//             className="h-3 w-3 rounded-full bg-[#FEBC2E] transition hover:brightness-110"
//           />
//           <button
//             type="button"
//             aria-label={maximized ? "Restore window" : "Maximize window"}
//             onClick={() => toggleMaximize(id)}
//             className="h-3 w-3 rounded-full bg-[#28C840] transition hover:brightness-110"
//           />
//         </div>

//         <p className="pointer-events-none absolute inset-x-0 truncate text-center text-xs font-medium text-white/70">
//           {title}
//         </p>
//       </div>

//       <div className="min-h-0 flex-1 overflow-auto">{children}</div>
//     </motion.section>
//   );
// }




"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { useWindowManager } from "@/components/os/WindowManager";

const DURATION = 420;

// Window থেকে dock icon পর্যন্ত যেতে কতটা সরতে ও ছোট হতে হবে
function toDock(el, id) {
  const icon = document.querySelector(`[data-dock-id="${id}"]`);
  if (!icon) return null;
  const a = el.getBoundingClientRect();
  const b = icon.getBoundingClientRect();
  if (!a.width || !a.height) return null;

  const sx = b.width / a.width;
  const sy = b.height / a.height;
  // drag করা থাকলে framer-এর transform-ও হিসাবে ধরতে হয়
  const { transform } = getComputedStyle(el);
  const m = new DOMMatrix(transform === "none" ? undefined : transform);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2) + (1 - sx) * m.e;
  const dy = b.top + b.height / 2 - (a.top + a.height / 2) + (1 - sy) * m.f;

  return { translate: `${dx}px ${dy}px`, scale: `${sx} ${sy}`, opacity: 0.15 };
}

export default function OSWindow({
  id,
  title,
  children,
  x = 80,
  y = 60,
  width = 720,
  height = 480,
}) {
  const {
    windows,
    focusedId,
    boundsRef,
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    focusWindow,
  } = useWindowManager();

  const win = windows.find((w) => w.id === id);
  const controls = useDragControls();
  const ref = useRef(null);
  const status = win?.status;
  const prevStatus = useRef(status);
  const isMinimized = status === "minimized";

  // animation শেষ হলে তবেই window লুকানো হয়
  const [tucked, setTucked] = useState(false);
  if (tucked && !isMinimized) setTucked(false);

  useLayoutEffect(() => {
    const prev = prevStatus.current;
    prevStatus.current = status;
    const minimizing = prev === "open" && status === "minimized";
    const restoring = prev === "minimized" && status === "open";
    if (!minimizing && !restoring) return;

    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dock = el && !reduce ? toDock(el, id) : null;
    if (!dock) {
      if (minimizing) setTucked(true);
      return;
    }

    // উড়ে যাওয়ার সময় desktop area-র বাইরে যেন কেটে না যায়
    const area = boundsRef.current;
    let active = true;
    if (area) {
      area.dataset.flying = Number(area.dataset.flying || 0) + 1;
      area.style.overflow = "visible";
    }
    const release = () => {
      if (!active || !area) return;
      active = false;
      area.dataset.flying = Number(area.dataset.flying) - 1;
      if (area.dataset.flying === "0") area.style.overflow = "";
    };

    const home = { translate: "0px 0px", scale: "1 1", opacity: 1 };
    const anim = el.animate(minimizing ? [home, dock] : [dock, home], {
      duration: DURATION,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      fill: minimizing ? "forwards" : "none",
    });
    anim.onfinish = () => {
      release();
      if (minimizing) setTucked(true);
    };

    return () => {
      anim.cancel();
      release();
    };
  }, [status, id, boundsRef]);

  if (!win) return null;

  const isFocused = focusedId === id;
  const { maximized } = win;

  // Maximized avastha-y position reset, normal avastha-y default position
  const box = maximized
    ? { left: 0, top: 0, width: "100%", height: "100%", x: 0, y: 0 }
    : { left: x, top: y, width, height };

  return (
    <motion.section
      ref={ref}
      role="dialog"
      aria-label={title}
      drag={!maximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={boundsRef}
      dragElastic={0.05}
      onPointerDownCapture={() => focusWindow(id)}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      style={{ ...box, zIndex: win.z }}
      className={`absolute flex-col overflow-hidden border border-white/10 shadow-2xl ${
        maximized ? "rounded-none" : "rounded-2xl"
      } ${isFocused ? "bg-[#0F172A]/75 backdrop-blur-2xl" : "bg-[#0F172A]/90"} ${
        isMinimized && tucked ? "hidden" : "flex"
      } ${isMinimized ? "pointer-events-none" : ""}`}
    >
      {/* Header: drag handle */}
      <div
        onPointerDown={(e) => {
          if (!maximized) controls.start(e);
        }}
        className="relative flex h-10 shrink-0 cursor-default select-none touch-none items-center border-b border-white/10 px-3"
      >
        {/* Traffic lights: drag shuru korbe na */}
        <div className="flex items-center gap-2" onPointerDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            aria-label="Close window"
            onClick={() => closeWindow(id)}
            className="h-3 w-3 rounded-full bg-[#FF5F57] transition hover:brightness-110"
          />
          <button
            type="button"
            aria-label="Minimize window"
            onClick={() => minimizeWindow(id)}
            className="h-3 w-3 rounded-full bg-[#FEBC2E] transition hover:brightness-110"
          />
          <button
            type="button"
            aria-label={maximized ? "Restore window" : "Maximize window"}
            onClick={() => toggleMaximize(id)}
            className="h-3 w-3 rounded-full bg-[#28C840] transition hover:brightness-110"
          />
        </div>

        <p className="pointer-events-none absolute inset-x-0 truncate text-center text-xs font-medium text-white/70">
          {title}
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-auto">{children}</div>
    </motion.section>
  );
}