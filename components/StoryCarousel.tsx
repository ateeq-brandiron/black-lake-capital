"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";
import { StoryCard, type Story } from "@/components/StoryCards";

/**
 * Success stories as a swipeable carousel (Investments): 3 cards on desktop, 2 on tablet, 1 on phones.
 * Native scroll-snap does the sliding, so touch swipe, trackpads and keyboard scrolling all work;
 * arrows and dots step one card. No autoplay: the cards are long and people read them at their own pace.
 */
export function StoryCarousel({ stories, detailed = false }: { stories: Story[]; detailed?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const step = useCallback(() => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return 0;
    return card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
  }, []);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const w = step();
    setIndex(w ? Math.round(el.scrollLeft / w) : 0);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, [step]);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const goTo = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: "smooth" });

  return (
    <div aria-roledescription="carousel" aria-label="Success stories">
      <ul
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-8 overflow-x-auto scroll-smooth px-4 pt-2 pb-6 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {stories.map((s) => (
          <StoryCard
            key={s.id}
            s={s}
            detailed={detailed}
            className="shrink-0 basis-full snap-start md:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]"
          />
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={atStart}
          aria-label="Previous story"
          className="flex size-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition hover:bg-sky disabled:opacity-35"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <div className="flex items-center gap-1">
          {stories.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.company}`}
              aria-current={i === index ? "true" : undefined}
              className="flex size-6 items-center justify-center"
            >
              <span className={`block h-2 rounded-full transition-all ${i === index ? "w-6 bg-navy" : "w-2 bg-navy/30"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={atEnd}
          aria-label="Next story"
          className="flex size-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition hover:bg-sky disabled:opacity-35"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}
