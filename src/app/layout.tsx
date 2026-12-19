import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./story.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ordination Prof. Dr. Neumayr | Innere Medizin · Kardiologie · Sportmedizin",
  description:
    "Wahlarztpraxis Prof. h.c. Univ.-Doz. Dr. Günther Neumayr in Lienz, Osttirol – Innere Medizin, Kardiologie, Sportmedizin und Vorsorge.",
  icons: { icon: "/logo-herz.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
