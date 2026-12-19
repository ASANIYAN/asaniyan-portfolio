import { useEffect, useRef, useState, type FormEvent } from "react";
import { WORDS } from "./words";

const TILES = [..."STRENAL"];
const STARE = [0, 1, 5, 2, 3];

function judge(word: string, claimed: number) {
  if (!WORDS.has(word.toLowerCase())) {
    return `Server: ${word} isn't in my word list, so nothing changes.`;
  }
  const points = word.length;
  return claimed === points
    ? `Server: ${word}, ${points} points. You told the truth this time.`
    : `Server: ${word} is worth ${points} points. I counted it myself and never looked at your ${claimed}.`;
}

/** Ligature's rule in miniature: the score you send is never used. */
const ClaimGame = () => {
  const [word, setWord] = useState(STARE);
  const [claim, setClaim] = useState("500");
  const [verdict, setVerdict] = useState("");
  const [checking, setChecking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = (next: number[]) => {
    if (checking) return;
    setWord(next);
    setVerdict("");
  };

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (checking) return;
    const letters = word.map((tile) => TILES[tile]).join("");
    const claimed = Number(claim);
    if (letters.length < 2) {
      setVerdict("Add at least two letters first.");
      return;
    }
    setChecking(true);
    setVerdict(
      `Your screen already shows ${letters} for ${claimed}. The server is still checking.`,
    );
    timer.current = setTimeout(() => {
      setVerdict(judge(letters, claimed));
      setChecking(false);
    }, 1300);
  };

  return (
    <div className="claim-game">
      <p>Make a word, then lie about your score.</p>
      <div
        className="slots word"
        role="group"
        aria-label="Your word. Choose a letter to take it back."
      >
        {TILES.map((_, slot) => {
          const tile = word[slot];
          return tile === undefined ? (
            <span key={slot} className="empty" />
          ) : (
            <button
              key={slot}
              type="button"
              aria-label={`Take back ${TILES[tile]}`}
              onClick={() => change(word.filter((used) => used !== tile))}
            >
              {TILES[tile]}
            </button>
          );
        })}
      </div>
      <div
        className="slots rack"
        role="group"
        aria-label="Your letters. Choose one to add it."
      >
        {TILES.map((letter, tile) =>
          word.includes(tile) ? (
            <span key={tile} className="empty" />
          ) : (
            <button
              key={tile}
              type="button"
              aria-label={`Add ${letter}`}
              onClick={() => change([...word, tile])}
            >
              {letter}
            </button>
          ),
        )}
      </div>
      <form className="claim" onSubmit={send}>
        <label>
          I claim{" "}
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={9999}
            required
            value={claim}
            onChange={(event) => setClaim(event.target.value)}
          />{" "}
          points
        </label>
        <button className="button" disabled={checking}>
          Send it
        </button>
      </form>
      <p className="verdict" role="status">
        {verdict}
      </p>
      <p className="small-print">
        A simulation that runs in your browser, with a small word list.
      </p>
    </div>
  );
};

export default ClaimGame;
