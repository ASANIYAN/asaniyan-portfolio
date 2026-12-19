/**
 * A small replicated text (RGA). Each letter has a permanent id and remembers
 * the letter it was typed after, so two copies can be edited apart and still
 * end up identical once they have seen the same operations.
 */
export type Author = "base" | "you" | "me";
type Site = Exclude<Author, "base">;
type Id = { clock: number; site: Site };

type Letter = { id: Id; char: string; by: Author; removed: boolean };
type Operation =
  | { type: "insert"; id: Id; after: string | null; char: string; by: Author }
  | { type: "remove"; target: string };

export type Run = { text: string; by: Author };

const keyOf = (id: Id) => `${id.clock}:${id.site}`;
const isNewer = (a: Id, b: Id) =>
  a.clock !== b.clock ? a.clock > b.clock : a.site > b.site;

export class ReplicatedText {
  private clock = 0;
  private letters: Letter[] = [];
  private outbox: Operation[] = [];

  constructor(private readonly site: Site) {}

  get text() {
    return this.visible()
      .map((letter) => letter.char)
      .join("");
  }

  /** Neighbouring letters by the same author, grouped for rendering. */
  get runs(): Run[] {
    const runs: Run[] = [];
    for (const { char, by } of this.visible()) {
      const last = runs[runs.length - 1];
      if (last?.by === by) last.text += char;
      else runs.push({ text: char, by });
    }
    return runs;
  }

  insert(index: number, text: string, by: Author = this.site) {
    let previous = this.visible()[index - 1];
    for (const char of text) {
      const id = { clock: this.clock + 1, site: this.site };
      const after = previous ? keyOf(previous.id) : null;
      this.commit({ type: "insert", id, after, char, by });
      previous = { id, char, by, removed: false };
    }
  }

  remove(start: number, count: number) {
    for (const letter of this.visible().slice(start, start + count)) {
      this.commit({ type: "remove", target: keyOf(letter.id) });
    }
  }

  /** Swap operations with another copy. Afterwards both read the same. */
  syncWith(other: ReplicatedText) {
    const mine = this.outbox.splice(0);
    const theirs = other.outbox.splice(0);
    mine.forEach((operation) => other.apply(operation));
    theirs.forEach((operation) => this.apply(operation));
  }

  private visible() {
    return this.letters.filter((letter) => !letter.removed);
  }

  private find(key: string) {
    return this.letters.findIndex((letter) => keyOf(letter.id) === key);
  }

  private commit(operation: Operation) {
    this.apply(operation);
    this.outbox.push(operation);
  }

  private apply(operation: Operation) {
    if (operation.type === "remove") {
      const letter = this.letters[this.find(operation.target)];
      if (letter) letter.removed = true;
      return;
    }
    const { id, after, char, by } = operation;
    this.clock = Math.max(this.clock, id.clock);
    let index = after === null ? 0 : this.find(after) + 1;
    // Two letters typed after the same one: the newer goes first, on every copy.
    while (index < this.letters.length && isNewer(this.letters[index].id, id)) {
      index++;
    }
    this.letters.splice(index, 0, { id, char, by, removed: false });
  }
}
