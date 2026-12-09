import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Virgy Syahry — Web Developer & Sistem Informasi",
  description:
    "Portofolio pribadi Virgy Syahry, mahasiswa Sistem Informasi yang berfokus pada pengembangan aplikasi web modern, basis data, dan analisis data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} bg-white text-neutral-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}