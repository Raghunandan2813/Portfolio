import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RK.DEV | Full Stack & AI Architect",
  description: "Raghunandan Kumar — Full Stack & AI Architect. Architecting next-gen intelligent systems with neural networks, distributed pipelines, and immersive UIs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="dark scroll-smooth" lang="en">
      <body className="bg-background text-on-surface selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
