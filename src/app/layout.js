import { Schibsted_Grotesk, Kalam } from "next/font/google";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Aceora",
  description:
    "Practise SDE interviews, see exactly which line of your answer was weak, then answer it again.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${schibstedGrotesk.variable} ${kalam.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-desk text-ink font-sans text-[17px] leading-[1.5] antialiased">
        {children}
      </body>
    </html>
  );
}
