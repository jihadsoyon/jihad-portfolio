"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { playClick } from "@/components/os/osSettings";

export default function RouteSound() {
  const pathname = usePathname();
  const prev = useRef(pathname);

  useEffect(() => {
    if (prev.current === pathname) return;
    prev.current = pathname;
    playClick();
  }, [pathname]);

  return null;
}