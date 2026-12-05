import type { Metadata } from "next";
import { Stack_Sans_Notch, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "../components/layout/header";
import { Footer } from "../components/layout/footer";

// Fonts
const stackSansNotch = Stack_Sans_Notch({
  subsets:['latin'],
  weight:['300', '400', '500', '600'],
  variable: "--font-stack-sans-notch",
  display: "swap",
});

const inter = Inter({
  subsets:['latin'],
  variable: "--font-inter",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets:['latin'],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

// Metadata
export const metadata: Metadata = {
  title: "Kredo",
  description: "Money that protects itself.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", stackSansNotch.variable, inter.variable, jetbrainsMono.variable)}
      suppressHydrationWarning
    >
      <body className={cn("dark min-h-screen antialiased bg-background font-sans", stackSansNotch.variable, jetbrainsMono.variable)}>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
