"use client";

import { useEffect, useRef, useState } from "react";
import Penguin, { type PenguinMood } from "./Penguin";

const INSTALL_COMMAND = "curl -fsSL https://linux-clinic.vercel.app/install.sh | sh";

type Symptom = {
  id: string;
  complaint: string;
  treatment: string;
};

const SYMPTOMS: Symptom[] = [
  {
    id: "boot",
    complaint: "Boot takes forever",
    treatment:
      "We read the boot blame, name the slow service in plain words, and ask before disabling anything.",
  },
  {
    id: "disk",
    complaint: "Disk always full",
    treatment:
      "We find the journals, caches, and old build folders taking the room, show the sizes first, and send removals to the trash.",
  },
  {
    id: "docker",
    complaint: "Docker ate 11 GB again",
    treatment:
      "We measure dangling images and build cache. Running containers and named volumes stay untouched.",
  },
  {
    id: "service",
    complaint: "A service keeps failing",
    treatment:
      "We read the last error, explain the likely cause, and suggest the smallest fix that addresses it.",
  },
  {
    id: "ssh",
    complaint: "My SSH key is exposed",
    treatment:
      "We check the key permissions and offer the one-command lock-down to 600, with the command shown first.",
  },
  {
    id: "updates",
    complaint: "Updates piling up",
    treatment:
      "We list the pending packages, including security fixes, and let your own package manager do the installing.",
  },
];

const SPEECH = [
  "my boot takes forever…",
  "oh. that helped.",
  "still a bit wobbly…",
  "getting warmer.",
  "my disk can breathe again.",
  "almost myself again.",
  "I feel like a new penguin.",
];

function moodFor(count: number): PenguinMood {
  if (count >= SYMPTOMS.length) return "thriving";
  if (count >= 1) return "better";
  return "sick";
}

function feelingFor(count: number): string {
  if (count >= SYMPTOMS.length) return "thriving";
  if (count >= 3) return "better";
  if (count >= 1) return "a little better";
  return "rough";
}

function Tick() {
  return (
    <svg className="tick" viewBox="0 0 28 24" aria-hidden="true" focusable="false">
      <path d="M4 13.5c3.2 2.4 5.8 5 7.6 7.8C15 15.4 19.4 8.6 25 3.4" />
    </svg>
  );
}

export default function ClinicVisit() {
  const [treated, setTreated] = useState<string[]>([]);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const commandRef = useRef<HTMLElement | null>(null);

  const count = treated.length;
  const mood = moodFor(count);
  const complete = count === SYMPTOMS.length;

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  function toggleSymptom(id: string) {
    setTreated((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopyStatus("copied");
    } catch {
      const node = commandRef.current;
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyStatus("manual");
    }
  }

  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <div className="visit-meta" aria-label="Visit details">
          <span>Patient chart</span>
          <span>First checkup</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">The vet for your Linux</p>
            <h1 id="page-title">Your penguin is not feeling well.</h1>
            <p className="lead">
              Linux Clinic gives your system a checkup, explains what&apos;s wrong in
              plain words, and fixes it gently. Nothing changes without your okay.
            </p>
            <p className="stamp" aria-label="Dry-run first. Undo always.">
              Dry-run first · Undo always
            </p>
            <p className="stamp stamp-teal" aria-label="Fully free and open source.">
              100% free · Fully open source
            </p>
            <p className="hero-link-row">
              <a className="text-link" href="#prescription">
                See the prescription
              </a>
              <a className="text-link" href="/docs">
                Read the handbook
              </a>
            </p>
          </div>

          <div className="patient-scene">
            <div className="exam-ring" aria-hidden="true" />
            <p className="speech-bubble" aria-live="polite">
              {SPEECH[count]}
            </p>
            <Penguin mood={mood} className="hero-penguin" />
            <svg className="footprints" viewBox="0 0 180 34" aria-hidden="true" focusable="false">
              <ellipse cx="28" cy="20" rx="11" ry="6" transform="rotate(-18 28 20)" />
              <ellipse cx="72" cy="12" rx="11" ry="6" transform="rotate(14 72 12)" />
              <ellipse cx="116" cy="21" rx="11" ry="6" transform="rotate(-14 116 21)" />
              <ellipse cx="156" cy="12" rx="11" ry="6" transform="rotate(16 156 12)" />
            </svg>
          </div>
        </div>
      </section>

      <section className="prescription" id="prescription" aria-labelledby="prescription-title">
        <div className="rx-pad">
          <div className="rx-head">
            <span className="rx-mark" aria-hidden="true">
              Rx
            </span>
            <div>
              <h2 id="prescription-title">The prescription</h2>
              <p>Take one checkup, daily as needed:</p>
            </div>
            <span className="rx-for">for one Linux system</span>
          </div>

          <div className="command-row">
            <code className="install-command" ref={commandRef}>
              {INSTALL_COMMAND}
            </code>
            <button className="copy-stamp" type="button" onClick={copyCommand}>
              {copyStatus === "copied" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="copy-status" role="status" aria-live="polite">
            {copyStatus === "copied" &&
              "Copied. Paste it in a terminal when you are ready."}
            {copyStatus === "manual" &&
              "Copy did not work here, so the command is selected for you."}
          </p>

          <div className="rx-notes">
            <p className="doctor-note">
              no account, no sudo, no telemetry. Read the script first if you like.
            </p>
            <p className="signature">Dr. Clinic, LOOMDEV</p>
          </div>

          <p className="rx-small">
            Also:{" "}
            <a href="https://crates.io/crates/clinic">cargo install clinic</a>
            {" "}·{" "}
            <a href="https://github.com/sudoRmMyLife/linux-clinic/releases">
              GitHub releases
            </a>{" "}
            · <a href="/install.sh">read the install script</a>
          </p>
        </div>
      </section>

      <section className="symptoms" id="symptoms" aria-labelledby="symptoms-title">
        <div className="section-heading">
          <p className="section-kicker">Patient complaints</p>
          <h2 id="symptoms-title">Symptoms we treat</h2>
          <p>
            Tap a complaint to treat it. This is the short version of a checkup: the
            real one reads your actual machine.
          </p>
        </div>

        <div className="symptom-widget">
          <aside className="patient-panel" aria-label="Patient status">
            <Penguin mood={mood} className="patient-penguin" />
            <p className="feeling" aria-live="polite">
              Patient feeling: <strong>{feelingFor(count)}</strong>
            </p>
            <div className="feeling-track" aria-hidden="true">
              <span
                className="feeling-fill"
                style={{ transform: `scaleX(${count / SYMPTOMS.length})` }}
              />
            </div>
            <div className="feeling-labels" aria-hidden="true">
              <span>rough</span>
              <span>better</span>
              <span>thriving</span>
            </div>
            <p className="treated-count">
              {count} of {SYMPTOMS.length} complaints treated
            </p>
            {count > 0 && (
              <button className="reset-visit" type="button" onClick={() => setTreated([])}>
                Start the visit over
              </button>
            )}
          </aside>

          <div>
            <ul className="symptom-list">
              {SYMPTOMS.map((symptom) => {
                const isTreated = treated.includes(symptom.id);
                return (
                  <li className={`symptom-row${isTreated ? " is-treated" : ""}`} key={symptom.id}>
                    <button
                      className="symptom-button"
                      type="button"
                      aria-pressed={isTreated}
                      aria-describedby={isTreated ? `treatment-${symptom.id}` : undefined}
                      onClick={() => toggleSymptom(symptom.id)}
                    >
                      <span className="checkbox" aria-hidden="true">
                        {isTreated && <Tick />}
                      </span>
                      <span className="symptom-name">{symptom.complaint}</span>
                      <span className="symptom-action">{isTreated ? "Treated" : "Treat"}</span>
                    </button>
                    {isTreated && (
                      <p className="treatment" id={`treatment-${symptom.id}`}>
                        <span>Treatment:</span> {symptom.treatment}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>

            {complete && (
              <div className="visit-complete" role="status">
                <p>That&apos;s a checkup. The real one takes ten seconds.</p>
                <a className="text-link" href="#prescription">
                  Get the prescription
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
