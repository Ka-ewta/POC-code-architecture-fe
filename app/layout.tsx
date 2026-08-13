import AuthGuard from "@/components/authGuard";
import ThemeToggle from "@/components/themeToggle";
import { ProfileProvider } from "@/contexts/profileContext";
import { SidebarProvider } from "@/contexts/sidebarContext";
import type { Metadata } from "next";
import Head from "next/head";
import Script from "next/script";
import { Suspense } from "react";
import "../public/assets/css/ibmplexsansthai.css";
import "../public/assets/css/ibmplexsansthailooped.css";
import "../public/assets/css/ibmthaifonts.css";
import "../public/assets/css/material-symbols.css";
import "./globals.css";
import "./globals-brand-dark.css";
import RootLayoutClient from "./layout-client";

export const metadata: Metadata = {
  title: "VMS Plus Maintain-D",
  description: "VMS Plus Maintain-D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light-mode" translate="no">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="google" content="notranslate" />
        <Script id="env-config" src="/env/env-config.js" strategy="beforeInteractive" />
      </head>

      <Head>
        <ThemeToggle />
      </Head>

      <body className="light-mode">
        <RootLayoutClient>
          <ProfileProvider>
            <SidebarProvider>
              <Suspense>
                <AuthGuard>{children}</AuthGuard>
              </Suspense>
            </SidebarProvider>
          </ProfileProvider>
        </RootLayoutClient>
      </body>
    </html>
  );
}
