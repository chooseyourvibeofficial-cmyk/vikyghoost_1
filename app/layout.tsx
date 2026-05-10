import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GhostProof - Stop Chasing Payments",
  description: "Create secure payment links for freelance work. Clients pay directly to you.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-900/95 via-slate-800/90 to-black/95 min-h-screen">
        {children}
      </body>
    </html>
  );
}
