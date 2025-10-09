import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import { Providers } from "./providers";
import { siteConfig } from "@/config/site";
import NextTopLoader from "nextjs-toploader";
import { fontEudoSans, fontAuthorSans } from "@/config/fonts";
import ProgressHandler from "@/components/atoms/progress-handler";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/logo.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" className={`${fontEudoSans.variable} ${fontAuthorSans.variable}`}>
      <head />
      <body
        className={clsx(
          "min-h-screen text-foreground bg-background antialiased font-medium",
          fontEudoSans.className,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "light" }}>
          <NextTopLoader
            color="#5348e8"
            initialPosition={0.08}
            crawlSpeed={200}
            height={3}
            crawl={true}
            showSpinner={false}
            easing="ease"
            speed={200} />
          <ProgressHandler />
          {children}
        </Providers>
      </body>
    </html>
  );
}