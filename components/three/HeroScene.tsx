"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <Fallback />,
});

const query = "(prefers-reduced-motion: no-preference) and (min-width: 1024px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot() {
  const cores = navigator.hardwareConcurrency ?? 4;
  return window.matchMedia(query).matches && cores >= 4;
}

function getServerSnapshot() {
  return false;
}

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-[68%] w-[68%] rounded-full bg-orange-500/10 blur-[70px]" />
    </div>
  );
}

export default function HeroScene() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!enabled) return <Fallback />;

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-90">
      <Scene />
    </div>
  );
}
