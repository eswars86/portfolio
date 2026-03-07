import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Eswar - Full Stack Developer | AI Enthusiast",
  description: "Portfolio of Kasinaboina Venkata Eswar - Full Stack Developer and AI Enthusiast specializing in modern web technologies",
  keywords: ["Full Stack Developer", "Web Developer", "AI", "React", "Next.js", "Portfolio"],
  authors: [{ name: "Kasinaboina Venkata Eswar" }],
  openGraph: {
    title: "Eswar - Full Stack Developer",
    description: "Portfolio of Kasinaboina Venkata Eswar",
    type: "website",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${plusJakartaSans.className} antialiased`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
