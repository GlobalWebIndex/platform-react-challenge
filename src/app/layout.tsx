import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import { Navbar } from "@/components/navbar/navbar";
import { FavoritesProvider } from "@/contexts/faves-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cat Gallery",
  description: "Test assignment",
};

const navItems = [
  { title: "Cats", href: "/" },
  { title: "Breeds", href: "/breeds" },
  { title: "Faves", href: "/favorites" },
];
export default async function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Theme>
          <FavoritesProvider>
            {modal}
            <Navbar items={navItems} />
            {children}
          </FavoritesProvider>
        </Theme>
      </body>
    </html>
  );
}
