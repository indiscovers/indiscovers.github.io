import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/dm-sans";
import "./globals.css";

import { site } from "@/config/site";
import { messages } from "@/content/messages";
import { getLanguage } from "@/lib/language";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = messages[await getLanguage()];
  return { title, description, icons: { icon: site.logo } };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={await getLanguage()} suppressHydrationWarning>
      <body id="home">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
