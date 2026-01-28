import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import MUIThemeProvider from "@/components/MUIThemeProvider";
import { ReduxProvider } from "@/lib/ReduxProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "Save your precious moments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${robotoMono.variable} antialiased`}
      >
        <ReduxProvider>
          <MUIThemeProvider>
            {children}
          </MUIThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
