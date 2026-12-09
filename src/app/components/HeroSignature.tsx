import styles from "../home.module.css";

const letters = [
  { glyph: "I", ms: 230, d: "M8 13 Q18 10 31 11 M20 12 Q21 31 19 48 M8 49 Q20 46 31 48" },
  { glyph: "'", ms: 65, d: "M43 11 Q44 16 41 21" },
  { glyph: "m", ms: 260, d: "M55 24 Q56 37 59 49 C60 39 63 24 69 24 C77 23 78 37 80 47 C82 35 86 24 92 25 C100 25 102 40 103 48" },
  { glyph: "V", ms: 225, gap: 90, d: "M129 10 C135 16 139 34 147 49 C150 43 153 22 160 9" },
  { glyph: "i", ms: 125, d: "M171 24 Q171 36 173 48 M172 12 L174 10" },
  { glyph: "v", ms: 175, d: "M184 24 C187 28 189 41 196 48 Q200 34 206 25" },
  { glyph: "i", ms: 125, d: "M219 23 Q218 37 220 49 M219 12 L221 9" },
  { glyph: "a", ms: 210, d: "M247 31 C244 22 238 22 234 28 C228 35 230 48 236 48 C243 49 247 38 248 30 Q249 43 253 49" },
  { glyph: "n", ms: 190, d: "M266 25 Q267 39 269 49 C271 32 277 24 283 25 C290 25 292 41 292 49" },
  { glyph: "n", ms: 190, d: "M303 24 Q303 39 306 49 C309 32 314 25 320 26 C328 26 329 41 330 49" },
  { glyph: "a", ms: 210, d: "M356 31 C351 22 345 23 342 30 C337 39 340 48 346 48 C352 49 356 37 357 31 Q357 43 362 48" },
  { glyph: "M", ms: 285, gap: 95, d: "M388 49 Q386 30 386 11 C390 8 399 32 405 35 C410 27 417 10 423 8 Q423 28 427 49" },
  { glyph: "o", ms: 225, d: "M451 27 C444 23 438 29 438 37 C437 48 446 51 454 47 C464 43 462 32 451 27" },
];

let elapsed = 160;
const strokes = letters.map(({ glyph, ms, gap = 24, d }) => {
  elapsed += gap;
  const delay = elapsed;
  elapsed += ms;
  return { glyph, d, ms, delay };
});

export function HeroSignature() {
  return (
    <h1 aria-label="I'm Vivianna Mo">
      <svg className={styles.signature} viewBox="4 1 465 66" aria-hidden="true">
        {strokes.map(({ glyph, d, ms, delay }) => (
          <path
            key={delay}
            data-letter={glyph}
            d={d}
            pathLength={1}
            style={{ animationDuration: `${ms}ms`, animationDelay: `${delay}ms` }}
          />
        ))}
      </svg>
    </h1>
  );
}
