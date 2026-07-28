import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mrvelikiyai.github.io/portfolio-l1-barbershop/"),
  title: "CUTBASE — мужские стрижки без ожидания",
  description: "Интерактивная портфолио-концепция барбершопа с локальной демо-записью.",
  openGraph: {
    title: "CUTBASE — мужские стрижки без ожидания",
    description: "Современный лендинг барбершопа с интерактивным сценарием записи.",
    images: ["img/og-image.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
