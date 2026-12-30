import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Murali Krishna R | Portfolio",
  description:
    "Pre-final year B.E. CSE student (SKCET) | Diploma in IT (PSG Polytechnic) | Python, Java, FastAPI, ML/NLP & PosterPit Founder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
