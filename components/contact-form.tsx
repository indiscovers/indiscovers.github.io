"use client";
import { useState, type FormEvent } from "react";
import { useSubmit } from "@formspree/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formId, maxMessage } from "@/config/contact";
import type { Messages } from "@/content/messages";

const field =
  "mt-1.5 block w-full rounded-[5px] border border-foreground/80 bg-white/20 px-4 py-3 text-base font-medium shadow-inner placeholder:text-foreground/55 dark:bg-white/5";

export function ContactForm({ text }: { text: Messages["contact"] }) {
  const submit = useSubmit(formId);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"sending" | "sent" | "error" | null>(
    null,
  );
  const pending = status === "sending";

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !message.trim()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    for (const key of ["name", "email", "message"]) {
      data.set(key, String(data.get(key)).trim());
    }
    setStatus("sending");
    try {
      const result = await submit(data);
      if (result.kind !== "success") {
        setStatus("error");
        return;
      }
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  return (
    <form
      method="post"
      onSubmit={send}
      aria-busy={pending}
      onChange={() => setStatus(null)}
      className="grid min-w-0 gap-5 font-semibold"
    >
      <input type="hidden" name="_gotcha" />
      <label>
        {text.name}
        <input
          className={field}
          name="name"
          autoComplete="name"
          required
          pattern=".*\S.*"
          maxLength={100}
          readOnly={pending}
          placeholder={text.nameHint}
        />
      </label>
      <label>
        {text.email}
        <input
          className={field}
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          readOnly={pending}
          placeholder={text.emailHint}
        />
      </label>
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="message">{text.message}</label>
          <span id="message-count" className="text-xs text-accent tabular-nums">
            {message.length} / {maxMessage}
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          className={`${field} min-h-36 resize-y`}
          aria-describedby="message-count"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          maxLength={maxMessage}
          readOnly={pending}
          placeholder={text.messageHint}
        />
      </div>
      <div className="flex flex-wrap items-center justify-end gap-3">
        <p role="status" className="mr-auto text-sm font-medium">
          {status && status !== "sending" && text[status]}
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={pending || !message.trim()}
          className="group font-bold shadow-[0_3px_#081727]"
        >
          {pending ? text.sending : text.send}{" "}
          <ArrowRight
            size={20}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          />
        </Button>
      </div>
    </form>
  );
}
