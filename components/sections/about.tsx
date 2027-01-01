import { SocialLinks } from "@/components/social-links";
import type { Messages } from "@/content/messages";

export function About({ text }: { text: Messages }) {
  return (
    <section
      id="tentang"
      className="wrap-page grid gap-6 border-t border-border py-[30px] tablet:grid-cols-[1fr_1.45fr] tablet:pt-11 tablet:pb-[54px]"
    >
      <h2>{text.about}</h2>
      <div>
        <p className="leading-[1.85]">{text.bio}</p>
        <SocialLinks />
      </div>
    </section>
  );
}
