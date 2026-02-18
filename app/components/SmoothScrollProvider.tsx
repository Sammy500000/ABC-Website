"use client";

import { useEffect, useRef } from "react";
import type LocomotiveScroll from "locomotive-scroll";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!containerRef.current) return;

    let scrollInstance: LocomotiveScroll | undefined;

    const init = async () => {
      const locoModule = await import("locomotive-scroll");
      const LocomotiveScrollClass = locoModule.default;
      scrollInstance = new LocomotiveScrollClass({
        el: containerRef.current as HTMLElement,
        smooth: true,
      });
    };

    init();

    return () => {
      if (scrollInstance && typeof scrollInstance.destroy === "function") {
        scrollInstance.destroy();
      }
    };
  }, []);

  return (
    <div id="scroll-container" data-scroll-container ref={containerRef}>
      {children}
    </div>
  );
}
