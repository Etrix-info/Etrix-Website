import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Digital Production Studio — Web, Video, IoT & Social",
  description:
    "We design and build websites, produce video and photo content, develop IoT and embedded hardware, and manage social media channels. Full-service digital production, end to end.",
  keywords: [
    "web development",
    "video production",
    "photo editing",
    "IoT",
    "embedded systems",
    "social media management",
    "digital studio",
  ],
  openGraph: {
    title: "Digital Production Studio — Web, Video, IoT & Social",
    description:
      "Full-service digital production studio. Websites, creative content, connected hardware, and social strategy.",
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
      className={`${sora.variable} ${jakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
