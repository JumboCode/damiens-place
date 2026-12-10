import type { Metadata } from "next";
import { Inclusive_Sans, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/common/NavBar";

const inclusiveSans = Inclusive_Sans({
  subsets: ["latin"],
  variable: "--font-inclusive-sans",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["700"], // homepage title weight
  variable: "--font-noto-serif-sc",
});

export const metadata: Metadata = { title: "Damien's Place" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inclusiveSans.variable} ${notoSerifSC.variable}`}
    >
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
