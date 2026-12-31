"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const InteractiveMap = dynamic(() => import("./mining-map").then(m => m.MiningMap));

export function MapLoader() {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "500px" });
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} className="scroll-mt-24 min-h-[calc(50rem+90vw)] sm:min-h-[calc(43rem+min(90vw,48rem))]" id="interactive-map">
      {ready ? <InteractiveMap /> : <a href="#site-capacity" className="underline">Read site capacities and sources</a>}
    </div>
  );
}
