import type { Metadata } from "next";
import { Anton, Instrument_Serif, DM_Sans, Caveat } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Personal Portfolio | Fiorencia Maudy",
  description:
    "A Mind Full of Ideas. A Life Full of Stories. Portfolio mahasiswa Sistem Informasi yang memadukan teknologi, kreativitas, dan eksplorasi personal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${anton.variable} ${instrumentSerif.variable} ${dmSans.variable} ${caveat.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F8F7F2] text-[#171717] font-sans antialiased selection:bg-[#F2C94C] selection:text-[#171717] overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
