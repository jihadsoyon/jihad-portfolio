// "use client";


// import { motion } from "framer-motion";
// import { APPS } from "@/components/os/apps";
// import { useWindowManager } from "@/components/os/WindowManager";

// export default function Dock() {
//   const { windows, openWindow } = useWindowManager();
//   const isRunning = (id) => windows.some((w) => w.id === id);

//   return (
//     <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
//       <nav
//         aria-label="Dock"
//         className="pointer-events-auto flex items-end gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-2xl backdrop-blur-xl"
//       >
//         {APPS.map((app) => {
//           const Icon = app.icon;
//           return (
//             <div key={app.id} className="group relative flex flex-col items-center gap-1">
//               <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition duration-200 group-hover:opacity-100">
//                 {app.title}
//               </span>
//               <motion.button
//                 type="button"
//                 aria-label={`Open ${app.title}`}
//                 onClick={() => openWindow(app.id, app.title)}
//                 whileHover={{ scale: 1.2, y: -6 }}
//                 whileTap={{ scale: 0.95 }}
//                 transition={{ type: "spring", stiffness: 400, damping: 22 }}
//                 className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white/90 shadow-lg"
//               >
//                 <Icon size={22} />
//               </motion.button>
//               <span
//                 aria-hidden
//                 className={`h-1 w-1 rounded-full ${isRunning(app.id) ? "bg-white/80" : "bg-transparent"}`}
//               />
//             </div>
//           );
//         })}
//       </nav>
//     </div>
//   );
// }





"use client";


import { motion } from "framer-motion";
import { APPS } from "@/components/os/apps";
import { playClick } from "@/components/os/osSettings";
import { useWindowManager } from "@/components/os/WindowManager";

export default function Dock() {
  const { windows, openWindow, minimizeWindow } = useWindowManager();
  const isRunning = (id) => windows.some((w) => w.id === id);

  // সবচেয়ে সামনের খোলা window
  const front = windows
    .filter((w) => w.status === "open")
    .sort((a, b) => b.z - a.z)[0];

  // সামনে থাকলে minimize, নাহলে খোলা বা সামনে আনা
  const toggle = (app) => {
    if (front?.id === app.id) {
      playClick();
      minimizeWindow(app.id);
    } else {
      openWindow(app.id, app.title);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4">
      <nav
        aria-label="Dock"
        className="pointer-events-auto flex items-end gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-2xl backdrop-blur-xl"
      >
        {APPS.map((app) => {
          const Icon = app.icon;
          return (
            <div key={app.id} className="group relative flex flex-col items-center gap-1">
              <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition duration-200 group-hover:opacity-100">
                {app.title}
              </span>
              <motion.button
                type="button"
                data-dock-id={app.id}
                aria-label={front?.id === app.id ? `Minimize ${app.title}` : `Open ${app.title}`}
                onClick={() => toggle(app)}
                whileHover={{ scale: 1.2, y: -6 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white/90 shadow-lg"
              >
                <Icon size={22} />
              </motion.button>
              <span
                aria-hidden
                className={`h-1 w-1 rounded-full ${isRunning(app.id) ? "bg-white/80" : "bg-transparent"}`}
              />
            </div>
          );
        })}
      </nav>
    </div>
  );
}