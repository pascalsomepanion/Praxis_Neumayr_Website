"use client";

import { useEffect, useRef } from "react";
import { startStory, type StoryHandle } from "./engine";
import { announceSection, setStoryJumper, type SectionId } from "@/lib/nav";

/** Media-Query, bei der die große Scroll-Bühne läuft. Muss zu `.story-desktop` in globals.css passen. */
export const DESKTOP_QUERY = "(min-width: 1024px) and (min-height: 560px) and (orientation: landscape) and (prefers-reduced-motion: no-preference)";

export function StoryDesktop() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    let handle: StoryHandle | null = null;
    const start = () => {
      if (handle || !root.current) return;
      handle = startStory(root.current, (id) => announceSection(id as SectionId));
      const h = handle;
      setStoryJumper((id) => h.scrollTo(id));
      const hash = window.location.hash.slice(1);
      if (hash) requestAnimationFrame(() => h.scrollTo(hash));
    };
    const stop = () => {
      if (!handle) return;
      handle.stop();
      handle = null;
      setStoryJumper(null);
    };
    const sync = () => (mq.matches ? start() : stop());
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return <div ref={root} id="story" className="story-desktop" aria-label="Startseite mit Scroll-Animation" />;
}
