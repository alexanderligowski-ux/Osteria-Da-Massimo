import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Osteria da Massimo — Visual Directions 2026/27",
  description:
    "Tre direzioni visive per le serate di musica italiana dal vivo dell’Osteria da Massimo.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
