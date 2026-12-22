"use client";

import { motion, useDragControls } from "framer-motion";
import { useWindowManager } from "@/components/os/WindowManager";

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

  if (!win) return null;

  const isFocused = focusedId === id;
  const isMinimized = win.status === "minimized";
  const { maximized } = win;

  // Maximized avastha-y position reset, normal avastha-y default position
  const box = maximized
    ? { left: 0, top: 0, width: "100%", height: "100%", x: 0, y: 0 }
    : { left: x, top: y, width, height };

  return (
    <motion.section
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
        isMinimized ? "hidden" : "flex"
      }`}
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