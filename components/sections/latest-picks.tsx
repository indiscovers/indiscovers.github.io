import { PicksCarousel } from "@/components/picks-carousel";
import { PickCard, type Post } from "@/components/pick-card";
import entries from "@/content/posts.json";
import { messages, type Language } from "@/content/messages";

const picks: Post[] = entries;

export function LatestPicks({ language }: { language: Language }) {
  const text = messages[language];
  const posts = picks.filter((post) => post.visible).reverse();
  return (
    <section
      id="konten"
      aria-labelledby="picks-title"
      aria-roledescription={text.carousel}
      className="wrap-page py-[30px] tablet:pt-11 tablet:pb-[54px]"
    >
      {posts.length === 0 ? (
        <>
          <h2 id="picks-title">{text.latest}</h2>
          <p className="mt-4 text-accent">{text.emptyPicks}</p>
        </>
      ) : (
        <PicksCarousel
          labels={{
            latest: text.latest,
            previous: text.previous,
            next: text.next,
            play: text.play,
            pause: text.pause,
          }}
        >
          {posts.map((post, index) => (
            <PickCard
              key={`${post.url}-${index}`}
              post={post}
              isFirst={index === 0}
              language={language}
              readLabel={text.read}
            />
          ))}
        </PicksCarousel>
      )}
    </section>
  );
}
