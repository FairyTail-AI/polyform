import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import {cn} from "@/lib/utils";
import { Gabarito } from 'next/font/google'
import {Toaster as SonnerToaster} from "@/components/ui/sonner";
import GoogleAnalytics from "@/components/gtag/google-analytics";
import Head from "next/head";

const gabarito = Gabarito({
  weight: [
    '400',
    '500',
    '600',
    '700',
  ],
  subsets: ['latin'],
  variable: '--font-gabarito',
})

const gilroyRegular = localFont({
  src: "../public/fonts/Gilroy-Regular.ttf",
  variable: "--font-geist-sans-regular",
  weight: "400",
});
const gilroyMedium = localFont({
  src: "../public/fonts/Gilroy-Medium.ttf",
  variable: "--font-geist-sans-medium",
  weight: "500",
});
const gilroySemibold = localFont({
  src: "../public/fonts/Gilroy-SemiBold.ttf",
  variable: "--font-geist-sans-semibold",
  weight: "600",
});
const gilroyBold = localFont({
  src: "../public/fonts/Gilroy-Bold.ttf",
  variable: "--font-geist-sans-bold",
  weight: "700",
});
const geistMono = localFont({
  src: "../public/fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "PolyForm",
  description: "One form, endless possibilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
      </Head>

      <GoogleAnalytics />

      <body
        className={cn(
          gilroyRegular.variable,
          gilroyMedium.variable,
          gilroySemibold.variable,
          gilroyBold.variable,
          geistMono.variable,
          gabarito.variable,
          `antialiased font-sans`
        )}
      >
        <main>
          {children}
          {/*<Toaster />*/}
          <SonnerToaster />
        </main>
      </body>
    </html>
  );
}
