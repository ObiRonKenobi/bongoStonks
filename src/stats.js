// Session-only aggregates. One keystroke can hit two drums.
export class Stats {
  #times = [];
  #hits = 0;
  #combo = 0;

  hit(side, now) {
    this.#combo = now - this.#times.at(-1) < 1600 ? this.#combo + 1 : 1;
    this.#hits += side === 'both' ? 2 : 1;
    this.#times.push(now);
    return this.read(now);
  }

  read(now) {
    while (this.#times[0] < now - 10000) this.#times.shift();
    const elapsed = Math.max(1000, now - this.#times[0]);
    const wpm = this.#times.length < 2 ? 0 : Math.round(this.#times.length * 12000 / elapsed);
    const combo = now - this.#times.at(-1) < 1600 ? this.#combo : 0;
    return { hits: this.#hits, wpm: Math.min(wpm, 300), combo };
  }
}
