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
      <Header language={language} />
      <main>
        <Hero text={text} />
        <LatestPicks language={language} />
        <About text={text} />
        <Contact text={text.contact} />
      </main>
      <Footer text={text} />
    </>
  );
}
