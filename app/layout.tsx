import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import WhatsAppFlotante from "@/components/WhatsAppFlotante";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gozart — obras que trascienden con el tiempo",
  description:
    "Catálogo de reproducciones de arte curadas y enmarcadas — expresionismo alemán y primera abstracción.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className={`${inter.variable} font-sans`}>
        {children}
        <WhatsAppFlotante />
      </body>
    </html>
  );
}
