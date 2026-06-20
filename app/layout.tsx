import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mayssene World",
  description: "L'univers créatif de Mayssene : K-Pop, vidéos, Roblox, rêves et souvenirs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
