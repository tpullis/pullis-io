import type { Metadata } from "next";
import { pixelFont } from "./theme/fonts";
import FaroProvider from "./components/faro-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "pullis.io",
  description: "Personal website of pullis.io",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={pixelFont.variable}>
        <FaroProvider />
        {children}
      </body>
    </html>
  );
}
