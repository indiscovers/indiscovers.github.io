import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { LatestPicks } from "@/components/sections/latest-picks";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { messages } from "@/content/messages";
import { getLanguage } from "@/lib/language";

export default async function Home() {
  const language = await getLanguage();
  const text = messages[language];
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-3 focus:text-cream"
      >
        {text.skip}
      </a>
      <Header language={language} />
      <main id="main" tabIndex={-1}>
        <Hero text={text} />
        <LatestPicks language={language} />
        <About text={text} />
        <Contact text={text.contact} />
      </main>
      <Footer text={text} />
    </>
  );
}
