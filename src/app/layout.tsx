import type { Metadata } from "next";
import "./globals.css";

const geistSans = {
  variable: "--font-geist-sans",
};

const geistMono = {
  variable: "--font-geist-mono",
};

export const metadata: Metadata = {
  title: "Sistema Eléctrico Interactivo",
  description: "Explora el sistema eléctrico moderno: generación, transmisión y almacenamiento de energía con visualizaciones interactivas",
  keywords: ["energía", "eléctrica", "generación", "transmisión", "almacenamiento", "renovable"],
  authors: [{ name: "Sistema Eléctrico Interactivo" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#3b82f6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 min-h-screen text-gray-900 dark:text-gray-100`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50 focus-visible"
        >
          Saltar al contenido principal
        </a>
        <main id="main-content" className="relative focus:outline-none">
          {children}
        </main>
      </body>
    </html>
  );
}
