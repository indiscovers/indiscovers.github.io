import { EmailAddress } from "@/components/email-address";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/config/site";
import type { Messages } from "@/content/messages";

export function Contact({ text }: { text: Messages["contact"] }) {
  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="wrap-page grid items-start gap-11 border-t border-border py-9 tablet:grid-cols-[.85fr_1fr] tablet:gap-[8%] tablet:py-14 wide:gap-[10%]"
    >
      <div>
        <h2 id="contact-heading" className="leading-[1.18]">
          {text.heading}
          <br />
          {site.name}.
        </h2>
        <p className="mt-5 text-base leading-[1.7] text-accent wide:mt-7 wide:text-lg">
          {text.intro}
        </p>
        <EmailAddress text={text} />
      </div>
      <ContactForm text={text} />
    </section>
  );
}
