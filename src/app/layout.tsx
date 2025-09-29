import type { Metadata } from "next";
import "./globals.css";
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import { Toaster } from "@/components/ui/sonner";
import Script from "next/script";
import PageTransition from "@/components/utils/page-transition";

export const metadata: Metadata = {
  title: "GamesFull - Tu Destino Gaming Definitivo",
  description: "Descubre, descarga y disfruta de los mejores juegos. Una experiencia gaming sin límites te espera en GamesFull.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "GamesFull", "version": "4.0.0", "greeting": "hi"}'
        />
        <PageTransition>
          {children}
        </PageTransition>
        <Toaster />
        <VisualEditsMessenger />
      </body>
    </html>
  );
}