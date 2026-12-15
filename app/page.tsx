import ClinicVisit from "@/components/ClinicVisit";
import Penguin, { PenguinMark } from "@/components/Penguin";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Linux Clinic",
  alternateName: "clinic",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Linux",
  description:
    "A gentle Linux health check and system cleaner that diagnoses disk bloat, slow boot, failed services, and risky settings, explains each finding in plain words, and fixes it with dry-run previews and undo.",
  url: "https://linux-clinic.vercel.app",
  downloadUrl: "https://github.com/sudoRmMyLife/linux-clinic/releases",
  installUrl: "https://linux-clinic.vercel.app/install.sh",
  license: "https://opensource.org/license/mit",
  isAccessibleForFree: true,
  softwareVersion: "1.0.1",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "Mehdi Rajabi",
    url: "https://github.com/sudoRmMyLife",
  },
  publisher: {
    "@type": "Organization",
    name: "LOOMDEV",
  },
  sameAs: ["https://github.com/sudoRmMyLife/linux-clinic"],
  featureList: [
    "Linux health score with named reasons",
    "Disk cleanup for journals, caches, Docker, and build artifacts",
    "Boot-time diagnosis with plain-language verdicts",
    "Failed systemd service diagnosis",
    "SSH permission and listening-port hygiene checks",
    "Dry-run fixes with trash-based deletion and undo",
  ],
};


const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Linux Clinic safe to run on my system?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Looking changes nothing: the checkup only reads. Every fix is previewed first with the exact command it would run, files go to the trash instead of being deleted, and fixes are undoable, with the few permanent ones, like vacuuming old journal entries, labeled and warned about first. Nothing is removed without your approval.",
      },
    },
    {
      "@type": "Question",
      name: "Which Linux distributions does it support?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Arch, Debian, Fedora, SUSE, and Alpine families get full coverage, including Ubuntu, Linux Mint, Manjaro, openSUSE, and their relatives. Other distros still get the generic checks for disk, boot, services, and hygiene.",
      },
    },
    {
      "@type": "Question",
      name: "Does it send my data anywhere?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Linux Clinic has no telemetry, no account, and no network calls. Your health chart is stored only on your own machine.",
      },
    },
    {
      "@type": "Question",
      name: "How do I install and remove it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Run the one-line installer; it places a single binary in ~/.local/bin with no sudo. To remove it, delete that one file. There is no daemon and nothing else to clean up.",
      },
    },
  ],
};

const steps = [
  {
    number: "1",
    title: "Examine",
    text: "Clinic looks at disk, boot, services, hygiene, and what changed since last time. Looking changes nothing.",
  },
  {
    number: "2",
    title: "Explain",
    text: "Every finding says what it is, why it matters, and what it costs you in space, seconds, or risk.",
  },
  {
    number: "3",
    title: "Treat gently",
    text: "You approve each fix after seeing the exact command. If you change your mind, undo puts it back, and permanent fixes warn you first.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to the checkup
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="page">
        <header className="topbar">
          <a className="wordmark" href="#main" aria-label="Linux Clinic home">
            <PenguinMark className="wordmark-mark" />
            <span>linux clinic</span>
          </a>
          <nav className="docs-topnav" aria-label="Site">
            <a className="docs-topnav-current" href="/docs">
              Docs
            </a>
            <a className="github-link" href="https://github.com/sudoRmMyLife/linux-clinic">
              GitHub
            </a>
          </nav>
        </header>

        <main className="chart-sheet" id="main">
          <div className="chart-inner">
            <ClinicVisit />

            <section className="demo-visit" aria-labelledby="demo-title">
              <div className="section-heading">
                <p className="section-kicker">See a visit</p>
                <h2 id="demo-title">Watch the score climb</h2>
              </div>
              <figure className="demo-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/demo.gif"
                  width={956}
                  height={762}
                  loading="lazy"
                  alt="Linux Clinic demo: the checkup at 54 out of 100, two fixes previewed with their exact commands and applied so the score climbs to 56, then 58, one fix undone, then the tools browser"
                />
                <figcaption>
                  Demo data, real clinic. Every fix shows its exact commands
                  first, and undo puts it back. Try it yourself with{" "}
                  <code>clinic demo</code>.
                </figcaption>
              </figure>
            </section>

            <section className="checkup" aria-labelledby="checkup-title">
              <div className="section-heading">
                <p className="section-kicker">Doctor&apos;s notes</p>
                <h2 id="checkup-title">How a checkup goes</h2>
              </div>

              <ol className="steps">
                {steps.map((step) => (
                  <li className="step" key={step.number}>
                    <span className="step-number" aria-hidden="true">
                      {step.number}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="safety-note">
                <p>
                  Every fix is previewed first. Deleted files go to the trash, not the
                  void. Fixes are undoable, and the few permanent ones say so
                  before they run. Your documents are never touched.
                </p>
                <p className="margin-note" aria-hidden="true">
                  this part is my favorite
                  <svg viewBox="0 0 72 34" focusable="false">
                    <path d="M68 5C48 8 28 15 10 27M10 27l12-2M10 27l3-11" />
                  </svg>
                </p>
              </div>
            </section>

            <section className="good-to-know" aria-labelledby="good-to-know-title">
              <div className="section-heading">
                <p className="section-kicker">Small print</p>
                <h2 id="good-to-know-title">Good to know</h2>
              </div>
              <ul className="known-list">
                <li>
                  <strong>Distros:</strong> Arch, Debian, Fedora, SUSE, and Alpine
                  families, with generic checks elsewhere.
                </li>
                <li>
                  <strong>Root:</strong> requested only for the specific fix that needs
                  it, never for the whole checkup.
                </li>
                <li>
                  <strong>Price:</strong> nothing, ever. Linux Clinic is fully free
                  and open source under the MIT license. No paid tier, no account,
                  no catch.
                </li>
                <li>
                  <strong>Privacy:</strong> no telemetry, no account, and no phoning
                  home. The chart stays on your machine.
                </li>
              </ul>
            </section>


            <section className="faq" aria-labelledby="faq-title">
              <div className="section-heading">
                <p className="section-kicker">Questions</p>
                <h2 id="faq-title">Before you book the checkup</h2>
              </div>
              <div className="faq-list">
                <div className="faq-item">
                  <h3>Is Linux Clinic safe to run on my system?</h3>
                  <p>
                    Yes. Looking changes nothing: the checkup only reads. Every fix
                    is previewed first with the exact command it would run, files go
                    to the trash instead of being deleted, and fixes are
                    undoable, with the few permanent ones labeled and warned
                    about first. Nothing is removed without your approval.
                  </p>
                </div>
                <div className="faq-item">
                  <h3>Which Linux distributions does it support?</h3>
                  <p>
                    Arch, Debian, Fedora, SUSE, and Alpine families get full
                    coverage, including Ubuntu, Linux Mint, Manjaro, openSUSE, and
                    their relatives. Other distros still get the generic checks
                    for disk, boot, services, and hygiene. The{" "}
                    <a href="/docs#distros">handbook</a> lists what each family
                    gets.
                  </p>
                </div>
                <div className="faq-item">
                  <h3>Does it send my data anywhere?</h3>
                  <p>
                    No. Linux Clinic has no telemetry, no account, and no network
                    calls. Your health chart is stored only on your own machine.
                  </p>
                </div>
                <div className="faq-item">
                  <h3>How do I install and remove it?</h3>
                  <p>
                    Run the one-line installer above; it places a single binary in
                    ~/.local/bin with no sudo. To remove it, delete that one file.
                    There is no daemon and nothing else to clean up.
                  </p>
                </div>
              </div>
            </section>

            <footer className="footer">
              <div className="footer-peek" aria-hidden="true">
                <Penguin mood="thriving" className="footer-penguin" />
              </div>
              <div className="footer-copy">
                <p>
                  Linux Clinic: free and open source (MIT). Built by Mehdi Rajabi under
                  LOOMDEV.
                </p>
                <p>
                  <a href="/docs">Read the handbook</a> ·{" "}
                  <a href="https://github.com/sudoRmMyLife/linux-clinic">
                    Star or follow along on GitHub
                  </a>
                </p>
              </div>
              <svg className="footer-prints" viewBox="0 0 180 34" aria-hidden="true" focusable="false">
                <ellipse cx="28" cy="20" rx="11" ry="6" transform="rotate(-18 28 20)" />
                <ellipse cx="72" cy="12" rx="11" ry="6" transform="rotate(14 72 12)" />
                <ellipse cx="116" cy="21" rx="11" ry="6" transform="rotate(-14 116 21)" />
                <ellipse cx="156" cy="12" rx="11" ry="6" transform="rotate(16 156 12)" />
              </svg>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
