export type PenguinMood = "sick" | "better" | "thriving";

type PenguinProps = {
  mood?: PenguinMood;
  className?: string;
};

const altText: Record<PenguinMood, string> = {
  sick: "A penguin patient feeling unwell, thermometer in beak, wearing a stethoscope",
  better: "A penguin patient feeling better, with a bandage on its forehead",
  thriving: "A thriving penguin patient waving, surrounded by sparkles",
};

/**
 * Watercolor clinic penguin. The mood swaps the illustration so the mascot
 * acts as the page's progress indicator. mix-blend-mode: multiply (set in
 * CSS via .penguin-art) melts the cream artwork background into the paper.
 */
export default function Penguin({ mood = "sick", className }: PenguinProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={`penguin-art ${className ?? ""}`}
      src={`/penguin/${mood}.webp`}
      alt={altText[mood]}
      width={1024}
      height={1024}
      loading={mood === "sick" ? "eager" : "lazy"}
      draggable={false}
    />
  );
}

export function PenguinMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4c-9 1-14 9-13 20 1 11 6 19 13 19s12-8 13-19c1-11-4-19-13-20Z" fill="#263b36" stroke="#34251d" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 18c-6 1-8 7-8 13 0 6 3 10 8 10s8-4 8-10c0-6-2-12-8-13Z" fill="#fff7e6" />
      <circle cx="20" cy="17" r="1.6" fill="#34251d" />
      <circle cx="28" cy="17" r="1.6" fill="#34251d" />
      <path d="M21 21c2-1.4 4-1.4 6 0-1 2.4-5 2.4-6 0Z" fill="#e7a13d" stroke="#34251d" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M17 28c2 5 4 7 7 7s5-2 7-7" fill="none" stroke="#0e7c6b" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="27" cy="36" r="2.6" fill="#fffdf7" stroke="#0e7c6b" strokeWidth="1.6" />
    </svg>
  );
}
