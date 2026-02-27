import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MetalCommerce",
  description: "Gold & Silver Commerce Website with CRM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className="font-display antialiased bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-slate-100 transition-colors duration-300"
      >
        {children}
      </body>
    </html>
  );
}
