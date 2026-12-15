"use client";

import { useEffect, useRef, useState } from "react";
import Penguin, { type PenguinMood } from "./Penguin";

const INSTALL_COMMAND = "curl -fsSL https://linux-clinic.vercel.app/install.sh | sh";

type InstallMethod = {
  id: string;
  label: string;
  command: string;
  note: string;
};

const INSTALL_METHODS: InstallMethod[] = [
  {
    id: "oneliner",
    label: "One-liner",
    command: INSTALL_COMMAND,
    note: "Prefer to look first? The script is short, readable, and only installs the binary.",
  },
  {
    id: "cargo",
    label: "Cargo",
    command: "cargo install clinic",
    note: "Builds from crates.io. Needs a Rust toolchain, nothing else.",
  },
  {
    id: "packages",
    label: ".deb / .rpm",
    command: "sudo apt install ./linux-clinic.deb",
    note: "Native packages ship with the weekly release on GitHub. Grab the file for your distro, then install it like this.",
  },
  {
    id: "aur",
    label: "AUR",
    command: "git clone https://github.com/sudoRmMyLife/linux-clinic",
    note: "The AUR package is ready in packaging/aur and will be submitted when AUR registration reopens. Until then, build the PKGBUILD from the repo.",
  },
];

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
  const [methodId, setMethodId] = useState("oneliner");
  const method = INSTALL_METHODS.find((m) => m.id === methodId) ?? INSTALL_METHODS[0];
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
      await navigator.clipboard.writeText(method.command);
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
      <section className="hero2" aria-labelledby="page-title">
        <div className="visit-meta" aria-label="Visit details">
          <span>Patient chart</span>
          <span>First checkup</span>
        </div>

        <p className="hero2-kicker">the vet for your linux, est. 2026</p>
        <h1 id="page-title" className="hero2-title">
          <span className="hero2-line1">Your penguin is</span>
          <span className="hero2-underline">
            not feeling well.
            <svg viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d="M4 13 C 60 6, 120 15, 180 9 S 290 7, 316 11" fill="none" stroke="#c24936" strokeWidth="5" strokeLinecap="round" />
              <path d="M10 17 C 90 12, 210 16, 300 14" fill="none" stroke="#c24936" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
            </svg>
          </span>
        </h1>
        <p className="hero2-lead">
          A gentle health check for Linux: 63 checks, a plain-words diagnosis, and
          fixes that always ask first. Nothing changes without your okay.
        </p>

        <div className="rx2-wrap" id="prescription">
          <span className="tape tape-a" aria-hidden="true" />
          <span className="tape tape-b" aria-hidden="true" />
          <p className="rx2-annot" aria-hidden="true">
            start here, takes a minute
            <svg viewBox="0 0 70 44" focusable="false">
              <path d="M4 6 C 26 4, 48 12, 60 32 M60 32 l-13 -3 M60 32 l-3 -13" fill="none" stroke="#c24936" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </p>
          <p className="rx2-stamp" aria-hidden="true">100% FREE</p>

          <div className="rx2-pad">
            <div className="rx2-bar">
              <div className="rx2-tabs" role="tablist" aria-label="Install method">
                {INSTALL_METHODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={m.id === methodId}
                    className={`rx2-tab${m.id === methodId ? " is-on" : ""}`}
                    onClick={() => setMethodId(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <span className="rx2-mark" aria-hidden="true">Rx</span>
            </div>

            <div className="rx2-term">
              <span className="rx2-prompt" aria-hidden="true">$</span>
              <code className="rx2-command" ref={commandRef}>{method.command}</code>
              <span className="rx2-caret" aria-hidden="true" />
              <button className="rx2-copy" type="button" onClick={copyCommand}>
                {copyStatus === "copied" ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="copy-status rx2-status" role="status" aria-live="polite">
              {copyStatus === "copied" && "Copied. Paste it in a terminal when you are ready."}
              {copyStatus === "manual" && "Copy did not work here, so the command is selected for you."}
            </p>

            <div className="rx2-notes">
              <span><span className="tick-mark" aria-hidden="true">✓</span>Single static binary</span>
              <span><span className="tick-mark" aria-hidden="true">✓</span>No account, no telemetry</span>
              <span><span className="tick-mark" aria-hidden="true">✓</span>Works offline</span>
            </div>
            <p className="rx2-method-note">{method.note}</p>
            <p className="rx2-small">
              <a href="https://crates.io/crates/clinic">crates.io</a>
              {" · "}
              <a href="https://github.com/sudoRmMyLife/linux-clinic/releases">GitHub releases</a>
              {" · "}
              <a href="/install.sh">read the install script</a>
            </p>
          </div>

          <div className="hero2-patient">
            <p className="hero2-bubble" aria-live="polite">{SPEECH[count]}</p>
            <svg className="hero2-ring" viewBox="0 0 260 260" aria-hidden="true" focusable="false">
              <path d="M130 8 C 200 10, 252 62, 250 130 C 248 200, 196 250, 128 252 C 60 250, 10 198, 10 128 C 10 60, 62 10, 130 8" fill="none" stroke="#b07d2b" strokeWidth="3" strokeDasharray="7 9" strokeLinecap="round" />
            </svg>
            <Penguin mood={mood} className="hero2-penguin" />
          </div>
        </div>

        <ul className="hero2-chips" aria-label="Highlights">
          <li><strong>63</strong> checks</li>
          <li><strong>0–100</strong> health score</li>
          <li>Dry-run first</li>
          <li>Undo always</li>
          <li>Free &amp; open source</li>
        </ul>

        <p className="hero2-strip">
          <span>Runs on <strong>Arch · Debian · Ubuntu · Fedora · openSUSE · Alpine</strong></span>
          <a className="text-link" href="#symptoms">Try a checkup below</a>
          <a className="text-link" href="/docs">Read the handbook</a>
        </p>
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
