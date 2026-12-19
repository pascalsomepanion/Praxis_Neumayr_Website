import { StoryDesktop } from "@/components/story/StoryDesktop";
import { StoryMobile } from "@/components/story/StoryMobile";

/* Startseite: am großen Bildschirm die Scroll-Bühne, auf Handy/Tablet (und bei „weniger Bewegung“) die ruhige Fassung.
   Welche sichtbar ist, entscheidet CSS (globals.css), damit beim Laden nichts springt. */
export default function Home() {
  return (
    <>
      <StoryDesktop />
      <StoryMobile />
    </>
  );
}
