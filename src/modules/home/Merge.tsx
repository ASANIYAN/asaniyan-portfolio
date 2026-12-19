import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion";

type Word = { id: number; text: string; by?: "you" | "me" };

// Each line ends where a new word can arrive, so nothing has to reflow.
const LINES: Word[][] = [
  [
    { id: 0, text: "I " },
    { id: 1, text: "build " },
    { id: 2, text: "apps" },
    { id: 3, text: " & APIs", by: "me" },
  ],
  [
    { id: 4, text: "that " },
    { id: 5, text: "people " },
    { id: 6, text: "can " },
  ],
  [
    { id: 7, text: "trust" },
    { id: 8, text: " with money", by: "you" },
  ],
];

const CAPTIONS = [
  "Two of us have the same sentence open.",
  "The connection drops. We both keep writing.",
  "It comes back. Shared words meet, and new words find their places.",
  "Nobody lost anything, and nobody had to pick a version.",
];

const Sentence = ({ without }: { without?: "you" | "me" }) =>
  LINES.map((line, index) => (
    <div key={index}>
      {line
        .filter((word) => !without || word.by !== without)
        .map((word) => (
          <span
            key={word.id}
            data-word={word.id}
            className={word.by && `by-${word.by}`}
          >
            {word.text}
          </span>
        ))}
    </div>
  ));

/** Two versions of one sentence, closing into one as the visitor scrolls. */
const Merge = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const pick = (selector: string) =>
        section.querySelector<HTMLElement>(selector)!;
      const final = pick(".final");
      const yours = pick(".from-you");
      const mine = pick(".from-me");
      const yourWord = pick(".from-you .by-you");
      const myWord = pick(".from-me .by-me");
      const captions = gsap.utils.toArray<HTMLElement>(".captions li");
      const hidden = "inset(-10% 100% -25% 0)";
      const shown = "inset(-10% 0% -25% 0)";
      const gap = () => window.innerHeight * 0.235;
      const home = (word: HTMLElement) =>
        final.querySelector<HTMLElement>(`[data-word="${word.dataset.word}"]`)!;

      gsap.set([yours, mine], { yPercent: -50 });
      gsap.set(captions.slice(1), { autoAlpha: 0, y: 16 });
      gsap.set([yourWord, myWord], { clipPath: hidden });

      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=280%",
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      const showCaption = (index: number, at: number) =>
        timeline
          .to(captions[index - 1], { autoAlpha: 0, y: -16, duration: 0.25 }, at)
          .to(
            captions[index],
            { autoAlpha: 1, y: 0, duration: 0.25 },
            at + 0.2,
          );

      const bringHome = (row: HTMLElement) =>
        timeline
          .to(
            row.querySelectorAll("span"),
            {
              x: (_, word) => home(word).offsetLeft - word.offsetLeft,
              y: (_, word) =>
                home(word).offsetTop -
                word.offsetTop +
                (row.offsetHeight - final.offsetHeight) / 2,
              duration: 1.1,
              stagger: 0.06,
            },
            2.7,
          )
          .to(row, { y: 0, duration: 1.1 }, 2.7);

      timeline
        .fromTo(
          yours,
          { y: () => -gap() },
          { y: () => -gap() * 1.1, duration: 0.8 },
          0,
        )
        .fromTo(
          mine,
          { y: () => gap() * 0.85 },
          { y: () => gap() * 0.95, duration: 0.8 },
          0,
        );
      showCaption(1, 0.8);
      timeline
        .to(yourWord, { clipPath: shown, duration: 0.7, ease: "none" }, 1.1)
        .to(myWord, { clipPath: shown, duration: 0.6, ease: "none" }, 1.6);
      showCaption(2, 2.5);
      bringHome(yours);
      bringHome(mine);
      timeline
        .to(".half.upper", { yPercent: -100, duration: 1.1 }, 2.9)
        .to(".half.lower", { yPercent: 100, duration: 1.1 }, 2.9);
      showCaption(3, 4.1);
      timeline.to({}, { duration: 0.7 });
    });

    // Word positions are measured, so measure again once the web fonts arrive.
    const remeasure = () => ScrollTrigger.refresh();
    document.fonts.addEventListener("loadingdone", remeasure);
    return () => {
      document.fonts.removeEventListener("loadingdone", remeasure);
      media.revert();
    };
  }, []);

  return (
    // ScrollTrigger wraps the section when it pins it, so give React a stable parent.
    <div>
      <section
        ref={sectionRef}
        className="merge"
        aria-label="How two versions become one"
      >
        <div className="half upper" />
        <div className="half lower" />
        <p className="sr-only">
          I build apps &amp; APIs that people can trust with money
        </p>
        <div className="sentence final" aria-hidden="true">
          <Sentence />
        </div>
        <div className="sentence from-you" aria-hidden="true">
          <Sentence without="me" />
        </div>
        <div className="sentence from-me" aria-hidden="true">
          <Sentence without="you" />
        </div>
        <ol className="captions">
          {CAPTIONS.map((caption) => (
            <li key={caption}>{caption}</li>
          ))}
        </ol>
      </section>
    </div>
  );
};

export default Merge;
