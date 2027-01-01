import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import type { Language } from "@/content/messages";

export type Post = {
  visible: boolean;
  title: Record<Language, string>;
  url: string;
  platform: string;
  image: string;
  position: number;
};

export function PickCard({
  post,
  isFirst,
  language,
  readLabel,
}: {
  post: Post;
  isFirst: boolean;
  language: Language;
  readLabel: string;
}) {
  const title = post.title[language];
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded-md focus-visible:outline-offset-[-3px]"
      data-platform={post.platform}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-navy">
        <Image
          src={post.image}
          loading={isFirst ? "eager" : "lazy"}
          fetchPriority={isFirst ? "high" : "auto"}
          fill
          alt=""
          draggable={false}
          sizes="(max-width: 671px) 80vw, (max-width: 1266px) 30vw, 363px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.04]"
          style={{ objectPosition: `50% ${post.position}%` }}
        />
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-[5px] rounded-[3px] bg-cream px-[9px] py-1 text-xs font-semibold text-navy">
          {post.platform === "TikTok" ? (
            <>
              <Play size={12} fill="currentColor" /> TikTok
            </>
          ) : (
            readLabel
          )}
          <ArrowUpRight size={14} />
        </span>
      </div>
      <h3 className="mt-[13px] text-[22px] leading-[1.24] font-[620] tracking-[-.035em] tablet:text-[clamp(18px,1.8vw,26px)]">
        {title}
      </h3>
    </a>
  );
}
