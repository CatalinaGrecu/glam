import type { Metadata } from "next";
import Navbar from "./ui/navbar";
import Footer from "./ui/footer";
import { AuthProvider } from "./lib/AuthContext";
import ScrollToTop from "./components/ScrollToTop";
import { useState } from "react";
import "./styles/globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";

export const metadata: Metadata = {
  title: "Glam! by Grecu Cătălina",
  description: "Glam! eShop",
  icons: {
    icon: [{ url: "/favicon.ico" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ScrollToTop />
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
