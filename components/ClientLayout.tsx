'use client';

import { ThemeProvider } from "./ThemeProvider";
import Navbar from "./ui/Navbar";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div>
        <Navbar />
        {children}
      </div>
    </ThemeProvider>
  );
}
