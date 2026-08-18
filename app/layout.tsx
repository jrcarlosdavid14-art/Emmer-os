import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EMMER OS — Sistema Operativo de Operación Diaria",
  description: "Checklists, Cambio de Turno e Incidencias en Tiempo Real",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
