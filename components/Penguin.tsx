export type PenguinMood = "sick" | "better" | "thriving";

type PenguinProps = {
  mood?: PenguinMood;
  className?: string;
};

/**
 * Hand-drawn-feeling clinic penguin. The mood changes the eyes, cheeks,
 * thermometer, bandage, and sparkles so the mascot can act as the page's
 * progress indicator.
 */
export default function Penguin({ mood = "sick", className }: PenguinProps) {
  const cheekOpacity = mood === "sick" ? 0.28 : mood === "better" ? 0.48 : 0.68;

  return (
    <svg
      className={className}
      viewBox="0 0 380 430"
      role="img"
      aria-label={
        mood === "sick"
          ? "A penguin patient feeling unwell, wearing a stethoscope"
          : mood === "better"
            ? "A penguin patient feeling better, with a bandage"
            : "A thriving penguin patient with sparkles"
      }
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="190" cy="394" rx="108" ry="16" fill="#34251d" opacity="0.1" />

      {/* feet */}
      <path
        d="M132 380c-24-2-39 10-29 20 9 10 43 9 55-2 9-9-3-17-26-18Z"
        fill="#e7a13d"
        stroke="#34251d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M248 380c24-2 39 10 29 20-9 10-43 9-55-2-9-9 3-17 26-18Z"
        fill="#e7a13d"
        stroke="#34251d"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* flippers */}
      <path
        d="M94 188c-35 28-46 92-23 141 10 21 35 16 43-11 9-36 2-93-20-130Z"
        fill="#243b36"
        stroke="#34251d"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M286 188c35 28 46 92 23 141-10 21-35 16-43-11-9-36-2-93 20-130Z"
        fill="#243b36"
        stroke="#34251d"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* body */}
      <path
        d="M190 36c-79 4-115 75-113 169 2 96 40 183 113 185 73-2 111-89 113-185 2-94-34-165-113-169Z"
        fill="#263b36"
        stroke="#34251d"
        strokeWidth="5"
        strokeLinejoin="round"
      />

      {/* belly */}
      <path
        d="M190 148c-49 4-69 56-65 121 4 67 29 105 65 105 36 0 61-38 65-105 4-65-16-117-65-121Z"
        fill="#fff7e6"
        stroke="#34251d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M142 326c14 22 31 33 48 33s34-11 48-33"
        fill="none"
        stroke="#dcc7a4"
        strokeWidth="3"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />

      {/* face */}
      <path
        d="M190 72c-41 2-59 31-55 64 4 31 26 50 55 50s51-19 55-50c4-33-14-62-55-64Z"
        fill="#fff7e6"
        stroke="#34251d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <ellipse cx="147" cy="152" rx="14" ry="8" fill="#d95d50" opacity={cheekOpacity} />
      <ellipse cx="233" cy="152" rx="14" ry="8" fill="#d95d50" opacity={cheekOpacity} />

      {mood === "sick" && (
        <g fill="none" stroke="#34251d" strokeWidth="5" strokeLinecap="round">
          <path d="M142 115l26-8" />
          <path d="M238 115l-26-8" />
          <path d="M145 130c8 7 18 7 26 0" />
          <path d="M209 130c8 7 18 7 26 0" />
        </g>
      )}
      {mood === "better" && (
        <g>
          <path d="M144 112c8-6 18-6 26 0M210 112c8-6 18-6 26 0" fill="none" stroke="#34251d" strokeWidth="4" strokeLinecap="round" />
          <circle cx="157" cy="130" r="6.5" fill="#34251d" />
          <circle cx="223" cy="130" r="6.5" fill="#34251d" />
          <circle cx="159" cy="127" r="2" fill="#fffdf7" />
          <circle cx="225" cy="127" r="2" fill="#fffdf7" />
        </g>
      )}
      {mood === "thriving" && (
        <g fill="none" stroke="#34251d" strokeWidth="5" strokeLinecap="round">
          <path d="M144 132c8-10 18-10 26 0" />
          <path d="M210 132c8-10 18-10 26 0" />
        </g>
      )}

      {/* beak */}
      <path
        d="M175 146c9-6 21-6 30 0-5 12-25 12-30 0Z"
        fill="#e7a13d"
        stroke="#34251d"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {mood === "sick" && (
        <g>
          <path
            d="M252 82c8 13 12 21 12 29a12 12 0 1 1-24 0c0-8 4-16 12-29Z"
            fill="#9fc9bd"
            stroke="#0e7c6b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <g transform="rotate(-16 222 158)">
            <rect x="202" y="151" width="60" height="13" rx="6.5" fill="#fffdf7" stroke="#34251d" strokeWidth="3.5" />
            <rect x="232" y="155" width="24" height="5" rx="2.5" fill="#d95d50" />
            <circle cx="269" cy="157" r="11" fill="#d95d50" stroke="#34251d" strokeWidth="3.5" />
          </g>
        </g>
      )}

      {/* stethoscope */}
      <path
        d="M141 185c8 42 27 63 49 63s41-21 49-63"
        fill="none"
        stroke="#0e7c6b"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M141 185c8 42 27 63 49 63s41-21 49-63"
        fill="none"
        stroke="#34251d"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="140" cy="183" r="8" fill="#0e7c6b" stroke="#34251d" strokeWidth="3" />
      <circle cx="240" cy="183" r="8" fill="#0e7c6b" stroke="#34251d" strokeWidth="3" />
      <path
        d="M228 238c21 25 13 55-13 70"
        fill="none"
        stroke="#0e7c6b"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle cx="205" cy="313" r="18" fill="#fffdf7" stroke="#0e7c6b" strokeWidth="6" />
      <circle cx="205" cy="313" r="6" fill="#d95d50" />

      {mood !== "sick" && (
        <g transform="rotate(-14 239 287)">
          <rect x="205" y="272" width="68" height="30" rx="15" fill="#f4c99b" stroke="#34251d" strokeWidth="4" />
          <rect x="228" y="277" width="22" height="20" rx="6" fill="#fff3df" stroke="#34251d" strokeWidth="2.5" />
          <circle cx="217" cy="287" r="2.4" fill="#34251d" opacity="0.55" />
          <circle cx="261" cy="287" r="2.4" fill="#34251d" opacity="0.55" />
        </g>
      )}

      {mood === "thriving" && (
        <g fill="#d95d50">
          <path d="M91 66c2 10 4 12 14 14-10 2-12 4-14 14-2-10-4-12-14-14 10-2 12-4 14-14Z" />
          <path d="M296 54c2 9 3 11 12 13-9 2-11 3-12 12-2-9-3-10-12-12 9-2 10-4 12-13Z" fill="#0e7c6b" />
          <path d="M322 146c1.6 8 3 9.4 11 11-8 1.6-9.4 3-11 11-1.6-8-3-9.4-11-11 8-1.6 9.4-3 11-11Z" />
        </g>
      )}
    </svg>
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
