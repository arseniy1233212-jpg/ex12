import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeonLedger | Crypto Intelligence",
  description: "Современный сервис аналитики криптовалют с публичным сайтом и SPA-админкой."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
