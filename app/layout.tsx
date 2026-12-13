import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const text = Instrument_Sans({ variable: "--font-text", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Brightside",
  description: "Brightside: we catch the leads you drop.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${text.variable}`}>
      <head>
        {/* Runs before paint: only hide the hero's final frame when the intro is going to play. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");if(location.hash.length<2)document.documentElement.classList.add("hero-anim")`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
