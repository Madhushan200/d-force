import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/theme-provider";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import MobileNav from "../components/layout/mobile-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "D-FORCE | Digitally Building Sri Lanka through Youth Power",
  description: "Learn digital skills, support rural merchants, join regional hubs, build portfolios, and earn commissions. D-Force connects Sri Lankan youth to digital opportunities.",
  keywords: ["Sri Lanka", "Digital Transformation", "Youth Empowerment", "Rural Business", "Fiverr", "Upwork", "Canva", "Freelancing", "Academy"],
  openGraph: {
    title: "D-FORCE | Learn. Earn. Empower.",
    description: "A youth-powered digital movement to bring rural Sri Lankan businesses into the digital economy.",
    url: "https://d-force.lk",
    siteName: "D-FORCE Sri Lanka",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "D-Force youth empowerment",
      },
    ],
    locale: "en_LK",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-950 dark:bg-black dark:text-zinc-50 transition-colors duration-300 pb-16 lg:pb-0">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
