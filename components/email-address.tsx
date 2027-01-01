"use client";
import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { address } from "@/config/contact";
import type { Messages } from "@/content/messages";

export function EmailAddress({ text }: { text: Messages["contact"] }) {
  const [feedback, setFeedback] = useState<"copied" | "manual" | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setFeedback("copied");
    } catch {
      setFeedback("manual");
    }
  }

  return (
    <div className="relative mt-7">
      <p className="font-semibold">Email</p>
      <div className="mt-1.5 flex items-center justify-between rounded-[5px] border border-foreground/80 bg-foreground/5 py-px pr-1 pl-4">
        <a href={`mailto:${address}`} className="text-link select-all text-sm">
          {address}
        </a>
        <Button
          size="icon"
          variant="ghost"
          aria-label={text.copy}
          title={text.copy}
          onClick={copyAddress}
        >
          {feedback === "copied" ? <Check size={19} /> : <Copy size={19} />}
        </Button>
      </div>
      <p role="status" className="absolute mt-1 text-sm text-accent">
        {feedback && text[feedback]}
      </p>
    </div>
  );
}
