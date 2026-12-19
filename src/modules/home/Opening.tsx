import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import SiteHeader from "@/components/SiteHeader";
import { prefersReducedMotion } from "@/lib/motion";
import type { Run } from "./replicatedText";
import { TwoCopiesSession, type Status } from "./twoCopiesSession";

const BUTTON: Record<Status, string> = {
  connected: "Pull the plug",
  offline: "Plug it back in",
  "offline-edited": "Plug it back in",
  demo: "Plug it back in",
  "demo-merged": "Now you try",
  merged: "Start again",
  "merged-edited": "Start again",
};

const YOUR_NOTE: Record<Status, string> = {
  connected: "Connected. Anything you type shows up on the other side.",
  offline: "You're offline. Change some words, then plug back in.",
  "offline-edited":
    "You're offline. Your changes are safe here, and Ayomide can't see them yet.",
  demo: "The connection just dropped. We both keep writing.",
  "demo-merged": "Back together. Both copies match, and nobody lost a word.",
  merged: "Both copies match. The green words are the ones Ayomide added.",
  "merged-edited":
    "Both copies match. Your words are in rust, Ayomide's are in green.",
};

function myNote(status: Status, finished: boolean) {
  switch (status) {
    case "connected":
      return "Pull the plug and I'll make a change of my own.";
    case "demo":
      return "";
    case "demo-merged":
      return "Pull the plug yourself and see.";
    case "offline":
    case "offline-edited":
      return finished
        ? "Two changes made. You can't see them on your side until we reconnect."
        : "I'm offline too.";
    default:
      return "Changes from both sides made it.";
  }
}

type InkProps = { runs: Run[]; caret: number | null; by: "you" | "me" };

/** The sentence, coloured by who wrote each part. */
const Ink = ({ runs, caret, by }: InkProps) => {
  const caretMark = <i className={`caret by-${by}`} />;
  let offset = 0;
  return (
    <>
      {runs.map((run, index) => {
        const start = offset;
        offset += run.text.length;
        const split =
          caret !== null && caret > start && caret <= offset
            ? caret - start
            : null;
        return (
          <span key={index} className={`by-${run.by}`}>
            {split === null ? (
              run.text
            ) : (
              <>
                {run.text.slice(0, split)}
                {caretMark}
                {run.text.slice(split)}
              </>
            )}
          </span>
        );
      })}
      {/* keeps a trailing line break visible */}
      {"\u200b"}
    </>
  );
};

const Opening = () => {
  const [session] = useState(() => new TwoCopiesSession());
  const { you, me, text, status, finished } = useSyncExternalStore(
    session.subscribe,
    session.getSnapshot,
  );
  const sectionRef = useRef<HTMLElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const typed = useRef({ text, caret: 0 });

  // Words merged in ahead of the visitor's caret should push it along.
  useLayoutEffect(() => {
    const editor = editorRef.current;
    const before = typed.current;
    if (!editor || before.text === text) return;
    if (document.activeElement === editor) {
      let same = 0;
      while (same < before.caret && before.text[same] === text[same]) same++;
      const caret =
        same < before.caret
          ? before.caret + text.length - before.text.length
          : before.caret;
      editor.setSelectionRange(caret, caret);
    }
    typed.current = { text, caret: editor.selectionStart };
  }, [text]);

  // Show the idea once on arrival. Any touch, key or focus hands over control.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;
    const events = ["pointerdown", "keydown", "focusin"];
    let touched = false;
    const takeOver = () => {
      touched = true;
      session.interruptDemo();
    };
    events.forEach((event) => section.addEventListener(event, takeOver));
    const timer = setTimeout(() => {
      const away = document.hidden || window.scrollY > window.innerHeight * 0.4;
      if (!touched && !away) void session.demo();
    }, 1800);
    return () => {
      clearTimeout(timer);
      session.interruptDemo();
      session.cancel();
      events.forEach((event) => section.removeEventListener(event, takeOver));
    };
  }, [session]);

  return (
    <section ref={sectionRef} className="opening" aria-label="Introduction">
      <h1 className="sr-only">Ayomide Asaniyan, software engineer</h1>
      <SiteHeader />
      <div className="pane you">
        <label className="who" htmlFor="your-copy">
          Your copy. Go ahead, edit it.
        </label>
        <div className="sheet">
          <div className="ink" aria-hidden="true">
            <Ink {...you} by="you" />
          </div>
          <textarea
            id="your-copy"
            ref={editorRef}
            value={text}
            maxLength={220}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            onChange={(event) => {
              const { value, selectionStart } = event.target;
              typed.current = { text: value, caret: selectionStart };
              session.edit(value);
            }}
            onSelect={(event) => {
              typed.current.caret = event.currentTarget.selectionStart;
            }}
          />
        </div>
        <p className="note" role="status">
          {YOUR_NOTE[status]}
        </p>
      </div>
      <div className="pane me">
        <p className="who">Ayomide's copy</p>
        <div className="sheet">
          <div className="ink">
            <Ink {...me} by="me" />
          </div>
        </div>
        <p className="note">{myNote(status, finished)}</p>
      </div>
      <div
        className={`join ${
          BUTTON[status] === "Plug it back in" ? "unplugged" : ""
        }`}
      >
        <div className="cable" aria-hidden="true">
          <svg viewBox="0 0 150 56" preserveAspectRatio="xMaxYMid slice">
            <path d="M-60 28H92" stroke="#1C1B2E" strokeWidth="6" fill="none" />
            <path
              d="M88 12h34a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H88z"
              fill="#A22C08"
            />
            <path d="M130 21h18M130 35h18" stroke="#1C1B2E" strokeWidth="5" />
          </svg>
          <svg viewBox="0 0 150 56" preserveAspectRatio="xMinYMid slice">
            <path d="M210 28H58" stroke="#1C1B2E" strokeWidth="6" fill="none" />
            <path
              d="M62 10H10a10 10 0 0 0-10 10v16a10 10 0 0 0 10 10h52z"
              fill="#0B5F46"
            />
          </svg>
        </div>
        <button
          type="button"
          className="button"
          onClick={() => session.toggle({ instant: prefersReducedMotion() })}
        >
          {BUTTON[status]}
        </button>
      </div>
    </section>
  );
};

export default Opening;
