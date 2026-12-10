import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import StoreProvider from "./StoreProvider";
import localFont from "next/font/local";


const googleSans = localFont({
  src: "../../public/fonts/GoogleSans_17pt-Regular.ttf",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nextjs-redux-beta.vercel.app"),
  title: {
    default: "Redux Store",
    template: "%s | Redux Store",
  },
  description: "Browse products and manage your shopping cart.",
  openGraph: {
    siteName: "Redux Store",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${googleSans.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <StoreProvider>
          <Navbar />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
