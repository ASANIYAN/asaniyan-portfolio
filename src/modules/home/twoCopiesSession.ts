import { ReplicatedText, type Run } from "./replicatedText";

const SENTENCE =
  "I'm Ayomide, a software engineer with over 3 years of experience. I build web apps for payments, healthcare and online shops.";

export type Status =
  | "connected"
  | "offline"
  | "offline-edited"
  | "demo"
  | "demo-merged"
  | "merged"
  | "merged-edited";

type CopyView = { runs: Run[]; caret: number | null };

export type Snapshot = {
  you: CopyView;
  me: CopyView;
  text: string;
  status: Status;
  /** Ayomide's scripted edits have finished. */
  finished: boolean;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Two copies of one sentence, and the cable between them. */
export class TwoCopiesSession {
  private you = new ReplicatedText("you");
  private me = new ReplicatedText("me");
  private yourCaret: number | null = null;
  private myCaret: number | null = null;
  private status: Status = "connected";
  private finished = false;
  /** What is left of the phrase Ayomide is typing right now. */
  private unfinished: { index: number; text: string } | null = null;
  /** Bumped to cancel any typing in progress. */
  private turn = 0;
  private listeners = new Set<() => void>();
  private snapshot: Snapshot;

  constructor() {
    this.you.insert(0, SENTENCE, "base");
    this.you.syncWith(this.me);
    this.snapshot = this.read();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = () => this.snapshot;

  get online() {
    return !["offline", "offline-edited", "demo"].includes(this.status);
  }

  /** Apply whatever changed in the visitor's text box. */
  edit(next: string) {
    const current = this.you.text;
    let start = 0;
    while (
      start < current.length &&
      start < next.length &&
      current[start] === next[start]
    ) {
      start++;
    }
    let end = 0;
    while (
      end < current.length - start &&
      end < next.length - start &&
      current[current.length - 1 - end] === next[next.length - 1 - end]
    ) {
      end++;
    }
    this.you.remove(start, current.length - end - start);
    this.you.insert(start, next.slice(start, next.length - end));

    if (this.online) this.you.syncWith(this.me);
    else this.status = "offline-edited";
    this.publish();
  }

  /** The one button: unplug, plug back in, or start again. */
  toggle({ instant = false } = {}) {
    if (this.status === "connected") {
      this.status = "offline";
      this.finished = false;
      this.publish();
      void this.typeMyEdits(++this.turn, instant ? 0 : 75, instant ? 0 : 500);
    } else if (this.online) {
      this.reset();
    } else {
      this.reconnect(
        this.status === "offline-edited" ? "merged-edited" : "merged",
      );
    }
  }

  /** Plays once on arrival: unplug, both sides type, reconnect. */
  async demo() {
    const turn = ++this.turn;
    this.status = "demo";
    this.publish();
    const mine = this.typeMyEdits(turn, 75, 500);
    await wait(650);
    let index = this.you.text.indexOf("web apps");
    for (const char of "and maintain ") {
      if (turn !== this.turn) return;
      this.you.insert(index++, char);
      this.yourCaret = index;
      this.publish();
      await wait(150);
    }
    await mine;
    await wait(1200);
    if (turn === this.turn) this.reconnect("demo-merged");
  }

  /** The visitor stepped in, so hand over without undoing anything. */
  interruptDemo() {
    if (this.status !== "demo") return;
    this.cancel();
    this.status = "offline";
    this.publish();
  }

  /** Stop the scripted typing, but never halfway through a phrase. */
  cancel() {
    this.turn++;
    if (this.unfinished) {
      this.me.insert(this.unfinished.index, this.unfinished.text);
      this.unfinished = null;
    }
    this.yourCaret = this.myCaret = null;
  }

  private reconnect(status: Status) {
    this.cancel();
    this.you.syncWith(this.me);
    this.status = status;
    this.publish();
  }

  private reset() {
    this.cancel();
    this.you = new ReplicatedText("you");
    this.me = new ReplicatedText("me");
    this.you.insert(0, SENTENCE, "base");
    this.you.syncWith(this.me);
    this.status = "connected";
    this.finished = false;
    this.publish();
  }

  private async typeMyEdits(turn: number, pace: number, delay: number) {
    await wait(delay);
    for (const [after, words] of [
      ["Ayomide, a", " full-stack"],
      ["web apps", " and APIs"],
    ]) {
      const found = this.me.text.indexOf(after);
      if (found < 0) continue;
      let index = found + after.length;
      for (let typed = 0; typed < words.length; typed++) {
        if (turn !== this.turn) return;
        this.me.insert(index++, words[typed]);
        const rest = words.slice(typed + 1);
        this.unfinished = rest ? { index, text: rest } : null;
        this.myCaret = index;
        this.publish();
        await wait(pace);
      }
      await wait(pace * 5);
    }
    if (turn !== this.turn) return;
    this.finished = true;
    this.publish();
  }

  private read(): Snapshot {
    return {
      you: { runs: this.you.runs, caret: this.yourCaret },
      me: { runs: this.me.runs, caret: this.myCaret },
      text: this.you.text,
      status: this.status,
      finished: this.finished,
    };
  }

  private publish() {
    this.snapshot = this.read();
    this.listeners.forEach((listener) => listener());
  }
}
