import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "ViralForge AI — One-tap viral content empire powered by Grok AI GOD MODE",
  description: "Forge viral X, Instagram, and Facebook content in seconds. Zero manual intervention. Grok AI GOD MODE does the scraping, deep analysis, recreation, and virality optimization for you. Premium PWA experience.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "ViralForge AI",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
      suppressHydrationWarning
      style={{
        '--font-geist-sans': 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        '--font-geist-mono': 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      } as any}
    >
      <body className="min-h-full flex flex-col bg-[#050505] text-white font-sans">
        {children}
        <Toaster 
          position="top-center" 
          richColors 
          closeButton 
          className="sonner-premium"
          toastOptions={{
            classNames: {
              toast: "glass border-white/10 bg-[#0a0a0f] text-white",
              title: "font-semibold",
              description: "text-white/70",
            }
          }}
        />
      </body>
    </html>
  );
}
