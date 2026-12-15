import type { Metadata } from "next";
import CopyLine from "@/components/CopyLine";
import Penguin, { PenguinMark } from "@/components/Penguin";

export const metadata: Metadata = {
  title: "Linux Clinic docs: install, commands, safety, configuration, JSON",
  description:
    "The Linux Clinic handbook: install the Linux health check, run your first checkup, learn every command including space, boot, services, packages, users, hardware, history, jobs, env, startup, bundle and shell completions, the safety model, the health score, all 63 checks, configuration, and the JSON contract for scripts and CI.",
  alternates: { canonical: "/docs" },
  openGraph: {
    type: "article",
    url: "https://linux-clinic.vercel.app/docs",
    siteName: "Linux Clinic",
    title: "Linux Clinic docs: the clinic handbook",
    description:
      "Install, commands, safety model, health score, checks, configuration, and JSON for scripts. The handbook for the Linux doctor in your terminal.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Linux Clinic: Your penguin is not feeling well. A gentle health check for Linux.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Linux Clinic docs: the clinic handbook",
    description:
      "Install, commands, safety, score, checks, configuration, and JSON. The handbook for Linux Clinic.",
    images: ["/og.png"],
  },
};

const REPO = "https://github.com/sudoRmMyLife/linux-clinic";
const JSON_CONTRACT = `${REPO}/blob/main/docs/JSON.md`;
const CHECKS_GUIDE = `${REPO}/blob/main/CHECKS.md`;
const TOOLS_GUIDE = `${REPO}/blob/main/docs/tools.md`;
const MAN_PAGE = `${REPO}/blob/main/docs/clinic.1`;
const PACKAGING = `${REPO}/blob/main/packaging/README.md`;
const CHANGELOG = `${REPO}/blob/main/CHANGELOG.md`;

const CONTENTS = [
  { id: "install", num: "01", label: "Install" },
  { id: "first-checkup", num: "02", label: "Your first checkup" },
  { id: "commands", num: "03", label: "Commands" },
  { id: "safety", num: "04", label: "The safety model" },
  { id: "score", num: "05", label: "The health score" },
  { id: "checks", num: "06", label: "What it checks" },
  { id: "tools", num: "07", label: "Vitals, logs, net" },
  { id: "configuration", num: "08", label: "Configuration" },
  { id: "json", num: "09", label: "JSON for scripts" },
  { id: "distros", num: "10", label: "Distros and requirements" },
  { id: "troubleshooting", num: "11", label: "Troubleshooting" },
  { id: "files", num: "12", label: "Files and exit codes" },
];

const COMMANDS: { cmd: string; what: string; flags?: string }[] = [
  {
    cmd: "clinic",
    what: "Opens the interactive checkup on a terminal. When output is piped, the text report prints instead.",
  },
  {
    cmd: "clinic check",
    what: "Runs a checkup and prints the report. Looking changes nothing; a local snapshot is saved so the next run can show what changed.",
    flags: "--json · --flex · --demo",
  },
  {
    cmd: "clinic fix <id>",
    what: "Previews one fix with its exact commands, asks, then applies it and rescans so you see the score before and after. An unknown id suggests the closest current one.",
    flags: "--dry-run · --yes",
  },
  {
    cmd: "clinic fix --all-safe",
    what: "Applies every fix marked safe. All previews print before anything runs, and irreversible steps are never part of a safe plan.",
    flags: "--dry-run · --yes",
  },
  {
    cmd: "clinic undo",
    what: "Reverses the last applied fix from the undo log: trashed files come back, permissions return, and steps that cannot be reversed say so plainly.",
  },
  {
    cmd: "clinic card",
    what: "Writes a shareable SVG report card with your penguin mood, category bars, and top findings. With --badge it writes a small two-segment score badge for a README or dotfiles repository instead, and prints the Markdown embed line for you. New in 0.7.0.",
    flags: "--term · --badge · --out <path> · --demo",
  },
  {
    cmd: "clinic vitals",
    what: "How the machine is doing right now: processor, memory, load, pressure, temperatures, and top processes, with a plain-language overall read.",
    flags: "--json · --top <n> · --sample-ms <n>",
  },
  {
    cmd: "clinic logs",
    what: "Recent system errors from the journal, grouped so repeats count once, each group with a sample line, a hint, and a suggested command that is printed, never run.",
    flags: '--json · --since "7 days ago" · --unit <unit> · --limit <n>',
  },
  {
    cmd: "clinic net",
    what: "Listening ports and active connections explained by process, each listener with an expected or worth-a-look read, plus whether the host firewall guards the ports, whether name lookups (DNS) are configured to work, and whether the SSH server door is guarded. Sends no traffic and sends no test queries.",
    flags: "--json · --all · --limit <n>",
  },
  {
    cmd: "clinic space",
    what: "Where the disk space went: filesystem totals, the biggest folders explained, the largest files, and bytes grouped by kind. A whole-filesystem scan that falls far short of the used figure points at the space no folder walk can find. Read-only, links unfollowed, one filesystem unless you ask for more. New in 0.4.0.",
    flags: "--json · --top <n> · --cross-filesystems",
  },
  {
    cmd: "clinic boot",
    what: "How the last boot went and where the time went: the phase split with shares, the slowest units explained in plain words, the critical chain, failed units, and whether the startup mount list still names drives that exist. Partial totals are called partial in containers and virtual machines. New in 0.4.0.",
    flags: "--json · --top <n>",
  },
  {
    cmd: "clinic services",
    what: "What is running, and what each service does: running services explained in plain words, memory and processor use where systemd accounting reports it, enabled-but-stopped services read as on-demand rather than broken, and failed services named. New in 0.4.0.",
    flags: "--json · --top <n>",
  },
  {
    cmd: "clinic packages",
    what: "What is installed, and what it takes up: package count and total size, how many you chose directly, the biggest packages explained by kind, orphans with their combined size, and updates waiting in the local lists. It also names any package source that accepts unsigned packages, with its setting and file. Reads local records only and refreshes nothing. New in 0.4.0; the trust and package state summaries are new in 0.8.0.",
    flags: "--json · --top <n>",
  },
  {
    cmd: "clinic users",
    what: "Who can log in, and who holds the keys: personal accounts with password status and administrator rights, last logins, system accounts with login shells, recent failed logins, and faults the account files prove, like an empty password on an account that can sign in. Password hashes are never read into the report, only whether a password is set, locked, or empty. New in 0.4.0.",
    flags: "--json",
  },
  {
    cmd: "clinic hardware",
    what: "What this machine is made of, and how its parts are holding up: system model and firmware, processor cores and threads, memory and swap, every storage device by kind with the system disk marked, the graphics devices with the driver in use, and the health sections: drive wear, battery health, temperatures and fans, memory errors, and graphics load. Serial numbers are never read. Health sections new in 0.5.0.",
    flags: "--json",
  },
  {
    cmd: "clinic history",
    what: "How this machine's health has moved across recorded checkups: the score trend with a fixed-scale sparkline, best, worst, and average, which score areas moved, home folders that grew or shrank, and services and ports that appeared or went away. New in 0.4.0.",
    flags: "--json · --flex · --top <n>",
  },
  {
    cmd: "clinic jobs",
    what: "What runs on a schedule: systemd timers in both scopes with exact next runs, cron entries from the system table, cron.d, your crontab, and the run-parts folders, anacron entries, and the at queue. Every schedule is translated into plain words, and quietly broken jobs are named. New in 0.4.0.",
    flags: "--json",
  },
  {
    cmd: "clinic env",
    what: "Your shell and search path, explained: PATH folders in order with the risky entries named (empty or relative entries search the current folder; a folder writable by everyone lets anyone plant a command), shadowed commands with the copy that wins, startup files by size, and the standard variables. Only named variables are ever shown; the full environment is never dumped. New in 0.4.0.",
    flags: "--json · --top <n>",
  },
  {
    cmd: "clinic startup",
    what: "What starts when you log in: the autostart entries in your folder and the system ones, what each one runs, which are switched off or belong to another desktop, and the dead entries whose program is gone. Your folder wins file by file, and a Hidden=true copy is how desktops record switching an entry off. Entry files are read, never run. New in 0.4.0.",
    flags: "--json",
  },
  {
    cmd: "clinic bundle",
    what: "One paste-ready support report for a forum post or an issue: the health score with its reasons, the machine, the last boot, failed services, updates waiting, accounts as counts only, and the recent error groups. Private details stay out by construction: no account names, no process command lines, no log message text, no network addresses. New in 0.4.0.",
    flags: "--json · --out <path> · --top <n>",
  },
  {
    cmd: "clinic completions",
    what: "Prints a shell completion script for bash, zsh, or fish, generated from the binary's own command definition. The native packages install the same scripts where each shell looks for them.",
    flags: "bash · zsh · fish",
  },
  {
    cmd: "clinic config",
    what: "Shows the effective configuration: files loaded, ignored checks, trash directory, scaled score weights, and thresholds.",
    flags: "--init writes a starter file",
  },
  {
    cmd: "clinic demo",
    what: "The full interactive checkup with demo data. Nothing on your disk is scanned or changed. Good for a first look and for screenshots.",
  },
];

const SCORE_ROWS: { area: string; weight: number; covers: string }[] = [
  { area: "Disk pressure", weight: 25, covers: "Filesystem and inode fullness, drive health" },
  { area: "Boot time", weight: 20, covers: "Slow boot units with safe-to-disable verdicts" },
  { area: "Failed services", weight: 20, covers: "Failed units, timers that never fire, programs closed for memory" },
  { area: "Reclaimable junk", weight: 15, covers: "Space that safe fixes can free" },
  { area: "Hygiene", weight: 10, covers: "Permissions, exposed ports, firewall state, PATH hygiene, battery, time settings" },
  { area: "Package freshness", weight: 10, covers: "Pending updates, orphans, reboot pending" },
];

const CHECK_GROUPS: { family: string; checks: { id: string; what: string }[] }[] = [
  {
    family: "Disk",
    checks: [
      { id: "disk-pressure", what: "Filesystem and inode fullness, per mount." },
      { id: "deleted-open", what: "Deleted files that running programs still hold open: the disk space no folder walk can find, with the holding programs named and the exact restart command for services. Report only. New in 0.4.0." },
      { id: "journal-size", what: "systemd journal size, with a vacuum fix that asks first." },
      { id: "logrotate", what: "Log rotation rules judged against the files that exist: stale paths, missing includes, duplicate log entries, rotate scripts whose helper is gone. Log contents are never read. Report only, and clinic logs carries the same summary. New in 1.0.0." },
      { id: "docker-space", what: "Dangling images, build cache, and unused volumes. Running containers and named volumes stay untouched." },
      { id: "dev-artifacts", what: "Idle node_modules, target, and .venv graveyards in projects nobody has touched." },
      { id: "cache-hogs", what: "Oversized folders under ~/.cache, sized before anything moves." },
      { id: "old-kernels", what: "Old kernels with their module and header packages. The running kernel and a fallback always stay; a newer kernel waiting for a reboot is never removed." },
      { id: "smart-health", what: "Drive health from SMART data: failing verdicts, bad sectors, SSD wear, temperature. Report only, with backup guidance." },
      { id: "raid-health", what: "Software RAID arrays judged by their redundancy: an array running with a member disk missing scores High, naming the disk to replace and any rebuild already running. A whole array under a resync or check stays quiet. Report only, backup first. New in 0.8.0." },
      { id: "fs-errors", what: "The error records filesystems keep about themselves: an ext4 error count no e2fsck repair has cleared, a btrfs device listed as missing, and btrfs corruption errors, each named by its mount point with the repair route. Report only. New in 0.8.0." },
      { id: "trash", what: "Trash size and age. Emptying old items asks first and says it is permanent." },
      { id: "core-dumps", what: "systemd core dumps taking space." },
      { id: "giant-files", what: "Giant untouched files. Report only; your files are yours to judge." },
    ],
  },
  {
    family: "Boot and services",
    checks: [
      { id: "boot-blame", what: "Slow boot units translated into verdicts, like a printer service on a machine with no printer." },
      { id: "failed-units", what: "Failed systemd units, system and user, with the last error line and a likely fix." },
      { id: "timers", what: "Timers that will never fire: broken unit files, enabled but not running, no next run, or firing a missing service." },
      { id: "oom-kills", what: "Programs closed because memory ran out in the last 7 days: how often, which programs, and when last. One kill is a heads-up, repeated kills score higher. Report only, with swap and workload guidance. New in 0.4.0." },
      { id: "reboot-required", what: "A kernel or library update is installed and a reboot is still pending." },
      { id: "fstab", what: "The startup mount list judged against the drives and folders that exist: a boot drive missing without nofail, missing swap, a mount folder that does not exist, duplicate mount points. nofail entries may name drives that are not plugged in. Report only, because a wrong fstab edit can stop the machine from booting. New in 0.6.0." },
      { id: "boot-entries", what: "The firmware boot entries judged against the loader files on their EFI system partitions: an entry pointing at a loader that is not there scores by its place in the boot order, worst when no entry the firmware would try points at a loader that exists. Report only, with the efibootmgr and boot loader reinstall routes. New in 0.7.0." },
      { id: "autostart", what: "Login programs that never start: an autostart entry whose program no longer exists, read through the same classification clinic startup reports, so the tool and the checkup never disagree. A dead entry in your own autostart folder can move to the trash with undo; system entries stay manual, with the per-account off switch named. New in 0.7.0." },
      { id: "dead-jobs", what: "Scheduled jobs that never run: a cron or anacron command whose program does not exist, so the backup or cleanup quietly never happens, and schedule lines cron will skip, named with file, line, and the reason in plain words. Read through the same classification clinic jobs reports. New in 0.8.0." },
      { id: "kernel-modules", what: "Kernel drivers that cannot load: a DKMS driver with no build for the newest installed kernel, a running kernel with no module folder, modules present with no index. Report only, with the exact dkms and depmod routes. New in 0.9.0." },
      { id: "initramfs", what: "Every kernel in /boot paired with its early-boot image: a missing, empty, or truncated image scores only on proven evidence, High when the running or newest kernel is affected. Report only, with the rebuild route per family, and clinic boot carries the same summary. New in 0.9.0." },
      { id: "unit-programs", what: "Enabled systemd services whose program was uninstalled or moved, whose program cannot run, or whose enable link points at a unit file that is gone, scored before the failure lands at the next boot, login, or restart. Masked and condition-guarded services stay quiet. Report only, and clinic services carries the same summary. New in 0.9.0." },
      { id: "sysctl-config", what: "Kernel settings written for boot that never take effect: a line naming a setting this kernel does not have, a malformed line the loader skips, a settings file whose name does not end in .conf so the loader never reads it. Report only, and clinic boot carries the same summary. New in 0.9.0." },
      { id: "modules-load", what: "The kernel modules requested at boot judged against the running kernel's own module index: a request naming a module this kernel does not have, and a request file the loader never reads, named instead of failing in silence at every boot. Report only, and clinic boot carries the same summary. New in 0.9.0." },
      { id: "crypttab", what: "The encrypted drives set to unlock at boot judged against the devices and key paths that exist: a replaced drive's stale UUID, a deleted key file, a moved detached header, caught before the next boot stalls at a passphrase prompt. Key file contents are never read. A key file other accounts can read scores by its real exposure, with a tightening fix and undo. The list itself is report only, and clinic boot carries the same summary. New in 0.9.0, key permissions in 1.0.0." },
      { id: "tmpfiles", what: "The rules that create runtime folders and files at boot judged the way systemd reads them: unknown types, missing or relative paths, bad modes and ages, accounts that do not exist. Report only, and clinic boot carries the same summary. New in 1.0.0." },
    ],
  },
  {
    family: "Hygiene",
    checks: [
      { id: "ssh-perms", what: "SSH key and config permissions, including a home directory writable by group or others, which silently breaks SSH key login. The lock-down fix is shown first, with undo." },
      { id: "gnupg-perms", what: "GnuPG private keys and revocation certificates must not be readable by others: a loose .gnupg directory or key file is flagged and tightened with undo, symlinks never followed. New in 0.5.0." },
      { id: "world-writable", what: "World-writable paths under your home directory." },
      { id: "ports", what: "Listening ports inventory with risky-exposure warnings, TCP and UDP." },
      { id: "firewall", what: "Whether a host firewall (ufw, firewalld, nftables, iptables) actually guards the exposed ports. Installed but off, or no tool found, while ports listen on all interfaces. Report only, with the safe enable commands. New in 0.4.0." },
      { id: "env-path", what: "PATH hygiene: PATH unset or empty, empty or relative entries that search the current folder, and PATH folders writable by everyone. Tightening a writable folder in your home is offered as a reversible fix; the rest is report only. New in 0.4.0." },
      { id: "battery-health", what: "Full-charge capacity against design capacity. Worn batteries below 80 percent are flagged in plain words. Report only." },
      { id: "hardware-heat", what: "Processor and graphics temperatures: a hot part scores Medium, a warm part Low, one finding per part class from its worst sensor. Drive sensors stay with the drive health check, so one hot drive is never counted twice. Report only: cooling is physical work. New in 0.5.0." },
      { id: "memory-errors", what: "The memory controller's error counters: errors it could not correct score High (back up, test, replace the stick), corrected errors score Low and Medium from 1,000 up. Machines without counters skip with that reason. Report only. New in 0.5.0." },
      { id: "time-locale", what: "Broken timezone links, an unsynchronized clock with NTP off, locales that were never generated." },
      { id: "accounts", what: "Faults the local account files prove: an empty password on an account that can sign in, a second root-power account, shared user ids, a login shell that does not exist, a machine no account can administer. Deliberate states like passwordless sudo stay unscored and explained. Report only. New in 0.6.0." },
      { id: "name-lookups", what: "DNS configuration judged from the settings alone, no test queries sent: a dangling resolv.conf, no usable nameserver, the systemd-resolved stub configured while resolved is stopped, localhost missing from the hosts file. Starting an enabled-but-stopped resolved is a reversible fix. New in 0.6.0." },
      { id: "ssh-server", what: "The SSH server settings read the way sshd reads them: empty passwords permitted, root password sign-in, key sign-in switched off, host key files readable by other accounts. Host keys get a tightening fix with undo; settings stay report only. New in 0.6.0." },
      { id: "suid-binaries", what: "Privileged programs (setuid and setgid) that other users can replace because the file is writable by its group or by everyone, and privileged programs granting another account's rights from a home or temp folder. The fix removes only the write bits, with undo. New in 0.6.0." },
      { id: "system-files", what: "The files that decide who is root, judged by permissions: password files readable by every local account, sudo rules writable by group or everyone, files owned by someone other than root. Tightening fixes carry undo; ownership stays report only. New in 0.6.0." },
      { id: "root-jobs", what: "The files root runs on its own: systemd unit files, cron tables and scheduled scripts, and their folders, scored when other accounts can change them or when they are not owned by root. Tightening fixes carry undo. New in 0.6.0." },
      { id: "kernel-settings", what: "The kernel's own safety switches, scored only when left open: the kernel log readable by everyone, kernel addresses printed for all, same-user program attachment open, privileged core dumps allowed, the connection flood guard off, routing redirects accepted on a machine that does not forward packets. The fix writes the safe values with undo and prints the lines that make them survive a reboot. New in 0.6.0." },
      { id: "credential-perms", what: "Files whose documented purpose is holding secrets (.netrc, .pgpass, AWS credentials, Kubernetes configs, git credential stores, and more) judged by permissions alone, contents never read. A file other accounts can reach is tightened to owner-only with undo; a loose .pgpass is named as ignored by PostgreSQL itself. New in 0.7.0." },
      { id: "secure-boot", what: "Whether the UEFI firmware verifies the boot chain: switched off, or setup mode with no keys enrolled so nothing is enforced, each score Medium. Report only, with the firmware setup route and the MOK enrollment route for self-built kernels. New in 0.7.0." },
      { id: "disk-encryption", what: "Whether anyone who takes the drive can read what is on it, proven by tracing the storage chain under the root and home filesystems to a LUKS layer or a plain disk. Plain swap scores Low, because it can hold copies of memory. Report only, with the honest limits stated. New in 0.7.0." },
      { id: "temp-folders", what: "The shared temp folders (/tmp, /var/tmp, /dev/shm) judged by permissions alone: writable by everyone without the sticky bit means any local account can delete or replace other accounts' temp files. The fix adds the sticky bit and keeps every other permission, with undo. New in 0.8.0." },
      { id: "cert-expiry", what: "The TLS certificates your services present, read through openssl for their validity dates: expired or inside three weeks of expiry means renewal has already been failing, so the check flags it before visitors hit browser warnings. Report only, with the commands that show why renewal is failing. New in 0.8.0." },
      { id: "swap-perms", what: "Swap files judged by permissions alone, contents never read: a swap file other accounts can read is readable memory, passwords and keys included. The fix tightens it to owner-only with undo, safe while the file is in use. New in 0.8.0." },
      { id: "sudo-config", what: "The sudo rules judged the way sudo reads them, with visudo run read-only: a syntax error locks the owner out of sudo while the machine otherwise looks fine, named by file and line, plus a missing rules file and the permission gap sudo rejects. Report only, and clinic users carries the same verdict. New in 0.9.0." },
      { id: "pam-config", what: "The PAM sign-in stacks judged the way PAM reads them: a required module that no longer exists, a missing included file, or a stack with no module left that could pass scores High, because sign-in then fails even with a correct password. Report only, and clinic users carries the same summary. New in 0.9.0." },
      { id: "udev-rules", what: "Admin-written device rules judged for helper programs that no longer exist or cannot run, and rule files the loader never reads because the name does not end in .rules. Vendor rules stay quiet, since they ship for hardware a machine may not have. Report only, and clinic hardware carries the same summary. New in 0.9.0." },
      { id: "sysusers", what: "The rules that create system users and groups judged the way systemd-sysusers reads them: bad names, ids, ranges, memberships, and shells that do not exist. Report only, and clinic users carries the same summary. New in 1.0.0." },
      { id: "login-config", what: "Account lookup sources and new-account defaults judged against this machine: doubled database lines, missing NSS modules, unreadable action clauses, and login.defs values their readers cannot honor. Report only, and clinic users carries the same summary. New in 1.0.0." },
    ],
  },
  {
    family: "Packages",
    checks: [
      { id: "packages", what: "Package cache, orphaned packages, and pending updates, per distro family." },
      { id: "app-packages", what: "Old snap revisions, unused flatpak runtimes, and leftover flatpak app data." },
      { id: "distro-eol", what: "A release past its support end date, or within 90 days of it, so the upgrade can be planned instead of rushed." },
      { id: "package-trust", what: "Package sources that accept unsigned packages, read from the source configuration of your distro family: apt trusted=yes, dnf or zypper gpgcheck=0, pacman SigLevel Never. Report only, with the exact setting, file, and the key-first repair: install the repository's signing key instead of bypassing it. New in 0.8.0." },
      { id: "package-state", what: "A package manager left unable to work by an interrupted upgrade, scored from the manager's own audit: dpkg bad states, a pacman lock with no pacman running, dnf dependency problems. Report only, with the exact repair per state, and clinic packages carries the same summary. New in 0.8.0." },
    ],
  },
];

function SectionHead({ num, kicker, title, id }: { num: string; kicker: string; title: string; id: string }) {
  return (
    <div className="docs-section-head">
      <p className="docs-section-num" aria-hidden="true">
        {num}
      </p>
      <div>
        <p className="section-kicker">{kicker}</p>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
    </div>
  );
}

export default function Docs() {
  return (
    <>
      <a className="skip-link" href="#docs-main">
        Skip to the handbook
      </a>
      <div className="page">
        <header className="topbar">
          <a className="wordmark" href="/" aria-label="Linux Clinic home">
            <PenguinMark className="wordmark-mark" />
            <span>linux clinic</span>
          </a>
          <nav className="docs-topnav" aria-label="Site">
            <a className="docs-topnav-current" href="/docs" aria-current="page">
              Docs
            </a>
            <a className="github-link" href={REPO}>
              GitHub
            </a>
          </nav>
        </header>

        <main className="chart-sheet" id="docs-main">
          <div className="chart-inner docs-inner">
            <div className="visit-meta" aria-label="Handbook details">
              <span>Clinic handbook</span>
              <span>clinic 1.0.1</span>
            </div>

            <section className="docs-hero" aria-labelledby="docs-title">
              <p className="eyebrow">The handbook</p>
              <h1 id="docs-title" className="docs-h1">
                How the clinic works.
              </h1>
              <p className="lead">
                Everything a patient, or a script, needs to know: install, commands,
                the safety model, the score, all 63 checks, configuration, and the
                JSON contract. The short version lives in <code>clinic --help</code>;
                the full manual page ships with the native packages as{" "}
                <code>man clinic</code>.
              </p>
              <p className="stamp" aria-label="Dry-run first. Undo always.">
                Dry-run first · Undo always
              </p>
            </section>

            <div className="docs-layout">
              <aside className="docs-rail" aria-label="Handbook contents">
                <p className="docs-rail-title">Chart contents</p>
                <ol className="docs-rail-list">
                  {CONTENTS.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>
                        <span className="docs-rail-num">{item.num}</span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
                <p className="docs-rail-note">
                  Looking for the field-by-field JSON contract? It lives in{" "}
                  <a href={JSON_CONTRACT}>docs/JSON.md</a> in the repository and is
                  the canonical version.
                </p>
              </aside>

              <div className="docs-body">
                <section className="docs-section" id="install" aria-labelledby="install-title">
                  <SectionHead num="01" kicker="The prescription" title="Install" id="install" />
                  <p>
                    The one-line installer downloads the right static build for your
                    machine (x86_64 or aarch64), verifies its SHA-256 checksum, and
                    puts a single binary in <code>~/.local/bin</code>. No sudo, no
                    account, no GitHub login. The script is short;{" "}
                    <a href="/install.sh">read it first</a> if you like. It never
                    calls the GitHub API, so rate limits cannot break an install.
                  </p>
                  <CopyLine command="curl -fsSL https://linux-clinic.vercel.app/install.sh | sh" />
                  <h3>Other routes</h3>
                  <ul className="docs-list">
                    <li>
                      <strong>Cargo:</strong> <code>cargo install clinic</code> builds
                      from crates.io. Needs a Rust toolchain.
                    </li>
                    <li>
                      <strong>GitHub releases:</strong> tarballs for both
                      architectures on the{" "}
                      <a href={`${REPO}/releases`}>releases page</a>, each with a
                      checksum file. Release builds also attach the .deb and .rpm
                      next to the tarballs.
                    </li>
                    <li>
                      <strong>Native packages:</strong> definitions for Debian and
                      Ubuntu (.deb), Fedora and RHEL (.rpm), and Arch (a PKGBUILD
                      under <code>packaging/aur/</code>) live in the repository. The
                      AUR submission itself is still pending the maintainer account,
                      so Arch users build from the PKGBUILD for now. Build steps
                      are in <a href={PACKAGING}>packaging/README.md</a>.
                    </li>
                  </ul>
                  <p>
                    To remove the clinic, delete the one binary. There is no daemon
                    and nothing else to clean up. Your config, trash, and undo log
                    stay in your home directory until you remove them.
                  </p>
                  <div className="docs-note">
                    <span className="docs-note-label">doctor&apos;s note</span>
                    <p>
                      A checkup needs no root. Individual fixes that touch system
                      areas ask for sudo at that moment, with the exact command
                      shown first. The clinic itself always runs as you.
                    </p>
                  </div>
                </section>

                <section className="docs-section" id="first-checkup" aria-labelledby="first-checkup-title">
                  <SectionHead num="02" kicker="First visit" title="Your first checkup" id="first-checkup" />
                  <CopyLine command="clinic" />
                  <p>
                    On a terminal, <code>clinic</code> opens the interactive
                    checkup: your penguin, the health score with its category
                    breakdown, findings grouped by family, and a diagnosis pane for
                    each one. Looking changes nothing. A fix is always previewed
                    first, and after applying one the clinic rescans and shows the
                    score before and after.
                  </p>
                  <div className="docs-table-wrap">
                    <table className="docs-table">
                      <caption className="sr-only">Keys in the interactive checkup</caption>
                      <thead>
                        <tr>
                          <th scope="col">Key</th>
                          <th scope="col">What it does</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><th scope="row"><code>↑↓</code> or <code>jk</code></th><td>Move through findings</td></tr>
                        <tr><th scope="row"><code>Tab</code></th><td>Switch panes</td></tr>
                        <tr><th scope="row"><code>Enter</code></th><td>Preview the fix for the selected finding</td></tr>
                        <tr><th scope="row"><code>u</code></th><td>Undo the last applied fix</td></tr>
                        <tr><th scope="row"><code>r</code></th><td>Rescan</td></tr>
                        <tr><th scope="row"><code>t</code></th><td>Tools browser</td></tr>
                        <tr><th scope="row"><code>?</code></th><td>Help</td></tr>
                        <tr><th scope="row"><code>q</code></th><td>Quit</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Press <code>t</code> and the interface opens the tools
                    browser: the fourteen read-only tools (vitals, logs, net,
                    space, boot, services, packages, users, hardware,
                    history, jobs, env, startup, bundle), each with a one-line explanation
                    and a fuller note for the selected one. Enter runs the
                    selected tool with the same defaults as its subcommand:
                    the interface hands the terminal back while the report
                    prints, waits for Enter, and returns to the browser, so
                    several tools can run in one visit. The demo interface
                    lists the tools but runs none of them, naming the command
                    to use in a terminal instead. New in 0.4.0.
                  </p>
                  <p>
                    The header also draws your score trend: a sparkline of
                    the recorded checkups ending at the score on screen, the
                    movement since the previous checkup with its date, and
                    your best score in the window. A first checkup says so
                    plainly instead of drawing a trend from one point. The
                    trend line is new in 0.7.0.
                  </p>
                  <p>
                    Prefer text? <code>clinic check</code> prints the same report
                    and saves a local snapshot, so the next run can tell you what
                    changed: disk growth, newly enabled services, new listeners,
                    score movement. Want to look without scanning your machine at
                    all? <code>clinic demo</code> runs the full interface on demo
                    data, and <code>clinic check --demo</code> prints the demo
                    report.
                  </p>
                  <CopyLine command="clinic check" />
                  <CopyLine command="clinic fix <id> --dry-run" label="Copy command: clinic fix, dry run" />
                  <p>
                    The dry run prints the exact commands a fix would run and
                    changes nothing. It is the safest way to meet a finding you do
                    not recognize yet.
                  </p>
                </section>

                <section className="docs-section" id="commands" aria-labelledby="commands-title">
                  <SectionHead num="03" kicker="The instrument tray" title="Commands" id="commands" />
                  <p>
                    One global flag works everywhere: <code>--config &lt;path&gt;</code>{" "}
                    picks a specific config file instead of the default locations.
                    Every command answers <code>--help</code> with its flags.
                  </p>
                  <div className="docs-table-wrap">
                    <table className="docs-table docs-commands">
                      <caption className="sr-only">All clinic commands</caption>
                      <thead>
                        <tr>
                          <th scope="col">Command</th>
                          <th scope="col">What it does</th>
                        </tr>
                      </thead>
                      <tbody>
                        {COMMANDS.map((row) => (
                          <tr key={row.cmd}>
                            <th scope="row">
                              <code>{row.cmd}</code>
                              {row.flags && <span className="docs-flags">{row.flags}</span>}
                            </th>
                            <td>{row.what}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Two sharing shortcuts: <code>clinic check --flex</code> prints a
                    one-line score summary made for posts and chat, and{" "}
                    <code>clinic card --term</code> prints a compact text card.
                    For a README, <code>clinic card --badge</code> writes a small
                    score badge (penguin, score, and mood, with the movement
                    since your last recorded checkup) and prints the Markdown
                    line to paste. A badge is a snapshot from the run that made
                    it, not a live feed. New in 0.7.0.
                    Need a PNG from the SVG card?{" "}
                    <code>rsvg-convert clinic-card.svg -o clinic-card.png</code>.
                  </p>
                </section>

                <section className="docs-section" id="safety" aria-labelledby="safety-title">
                  <SectionHead num="04" kicker="House rules" title="The safety model" id="safety" />
                  <p>
                    A tool that removes files and disables services has to earn
                    trust on every run. These rules are enforced by the fix
                    executor, not just promised in prose, and each one is covered
                    by tests.
                  </p>
                  <ul className="docs-stamps" aria-label="Safety rules at a glance">
                    <li className="stamp">Preview first</li>
                    <li className="stamp stamp-teal">Trash, not delete</li>
                    <li className="stamp">Undo recorded</li>
                  </ul>
                  <ul className="docs-list">
                    <li>
                      <strong>Dry-run first.</strong> Every fix shows the exact
                      commands before anything runs. Bulk fixes print every
                      preview before asking. <code>--yes</code> skips the prompt,
                      never the preview.
                    </li>
                    <li>
                      <strong>Deletions go to trash</strong> with restore metadata,
                      in the freedesktop trash layout. The one exception is
                      emptying trash items older than 30 days, which asks first
                      and says it is permanent.
                    </li>
                    <li>
                      <strong>Undo what can be undone, say so when it cannot.</strong>{" "}
                      Each applied fix lands in an undo log before it is needed.
                      A few treatments are permanent by nature (vacuuming old
                      journal entries, cleaning package caches, removing old
                      kernels); those always ask first, carry a warning, and are
                      recorded honestly. If a step fails mid-fix, completed steps
                      roll back.
                    </li>
                    <li>
                      <strong>Safe means reversible.</strong> The executor refuses
                      a plan marked safe if it contains an irreversible step, so{" "}
                      <code>fix --all-safe</code> can never smuggle one in.
                    </li>
                    <li>
                      <strong>Your documents are off limits.</strong> Fixes only
                      treat caches, logs, build artifacts, packages, and services.
                      Paths you list as protected in the config are refused
                      outright, and trash and permission targets are validated
                      against canonical locations so symlinks and dot-dot segments
                      cannot smuggle a system path in.
                    </li>
                    <li>
                      <strong>Sudo per command, never whole-process root.</strong>{" "}
                      The clinic runs as you and asks for sudo only for the
                      specific step that needs it.
                    </li>
                    <li>
                      <strong>No safe home, no work.</strong> If HOME is missing,
                      relative, or points at the filesystem root, the clinic
                      refuses to scan or change anything until a real home
                      directory is known.
                    </li>
                    <li>
                      <strong>No telemetry, no account, no network.</strong> A
                      single local binary. The tools make no network calls and no
                      name lookups.
                    </li>
                  </ul>
                </section>

                <section className="docs-section" id="score" aria-labelledby="score-title">
                  <SectionHead num="05" kicker="Reading the chart" title="The health score" id="score" />
                  <p>
                    Your score starts at 100. Six areas share the deductions, and
                    every deducted point names its reason, like{" "}
                    <em>Journal is 4.2 GB (cap 500 MB), minus 6.0</em>. Reasons
                    always add up to the category deduction after the cap, and the
                    total is floored, so any real deduction moves the score below
                    100. If a point cannot explain itself, it does not exist.
                  </p>
                  <div className="docs-ledger" role="table" aria-label="Default score weights">
                    <div className="docs-ledger-head" role="row">
                      <span role="columnheader">Area</span>
                      <span role="columnheader">Weight</span>
                    </div>
                    {SCORE_ROWS.map((row) => (
                      <div className="docs-ledger-row" role="row" key={row.area}>
                        <span role="cell">
                          <strong>{row.area}</strong>
                          <span className="docs-ledger-covers">{row.covers}</span>
                          <span className="docs-weight-bar" aria-hidden="true">
                            <span style={{ width: `${(row.weight / 25) * 100}%` }} />
                          </span>
                        </span>
                        <span role="cell" className="docs-weight-num">
                          {row.weight}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p>
                    When a check cannot run (a missing tool, a container without
                    systemd, no battery on a desktop), the report says so and
                    counts it as skipped with the reason, never as a silent pass
                    or a fake zero. Skipped checks deduct nothing. You can
                    rebalance the weights in the config; see{" "}
                    <a href="#configuration">Configuration</a>.
                  </p>
                  <p>
                    The reclaimable figure in the headline counts only findings
                    that carry an offered fix, so the number always means space a
                    fix can actually free.
                  </p>
                </section>

                <section className="docs-section" id="checks" aria-labelledby="checks-title">
                  <SectionHead num="06" kicker="The examination" title="What it checks" id="checks" />
                  <p>
                    Sixty-three checks in four families, all shipping
                    in the current release, 1.0.1. The newest read
                    configuration that
                    quietly stops working:
                    kernel drivers that cannot load, sudo rules sudo
                    itself refuses, sign-in stacks naming missing
                    pieces, kernels without a working early-boot
                    image, enabled services that cannot start, kernel
                    settings that never take effect, boot module
                    requests that never load, device rules that never
                    take effect, and encrypted drives that will not
                    unlock. Each one is read-only,
                    explains itself in plain words, states its cost in space,
                    seconds, or risk, and either offers a safe fix or says
                    honestly that there is none. The catalog below is the short
                    version; the full guide, including how to write a check of
                    your own, is <a href={CHECKS_GUIDE}>CHECKS.md</a>.
                  </p>
                  {CHECK_GROUPS.map((group) => (
                    <div className="docs-check-group" key={group.family}>
                      <h3>{group.family}</h3>
                      <div className="docs-table-wrap">
                        <table className="docs-table">
                          <caption className="sr-only">{group.family} checks</caption>
                          <tbody>
                            {group.checks.map((check) => (
                              <tr key={check.id}>
                                <th scope="row">
                                  <code>{check.id}</code>
                                </th>
                                <td>{check.what}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                  <div className="docs-note">
                    <span className="docs-note-label">worth knowing</span>
                    <p>
                      Check ids are stable. You can reference them in the config
                      ignore list, and a fix id from <code>clinic check</code>{" "}
                      output is what <code>clinic fix</code> takes. Findings that
                      are report only explain why no automatic fix is safe and
                      name the exact command or decision that is yours to make.
                    </p>
                  </div>
                </section>

                <section className="docs-section" id="tools" aria-labelledby="tools-title">
                  <SectionHead num="07" kicker="Between visits" title="Vitals, logs, net" id="tools" />
                  <p>
                    Six read-only tools answer the questions a checkup does not.
                    None of them changes the system, sends traffic, or looks names
                    up. The long guide is <a href={TOOLS_GUIDE}>docs/tools.md</a>.
                  </p>
                  <h3>clinic vitals</h3>
                  <p>
                    How the machine is doing right now. Processor busy split into
                    programs, system, and storage wait; load read against the
                    core count; memory shown as available, the number that
                    matters; pressure where the kernel reports it; temperatures
                    where sensors exist; and top processes by processor and
                    memory. The report opens with an overall read (Comfortable,
                    Busy but coping, or Worth a look) computed from the same
                    numbers shown below it.
                  </p>
                  <CopyLine command="clinic vitals --top 5" />
                  <h3>clinic logs</h3>
                  <p>
                    Recent system errors, grouped so the same failure repeated
                    400 times counts once. Each group carries a sample line,
                    first and last seen times, a plain-language hint, and a
                    suggested command for digging deeper. Suggested commands are
                    printed for you; the clinic never runs them. Sources run in
                    order: the systemd journal, plain log files, then the kernel
                    log. In containers with none of these, the digest says so.
                  </p>
                  <CopyLine command='clinic logs --since "7 days ago"' />
                  <h3>clinic net</h3>
                  <p>
                    What is listening, what is connected, and whether that looks
                    expected. Loopback services and recognized servers read as
                    expected; databases, Redis, Telnet, and file sharing
                    reachable from the network read as worth a look, with the
                    reason and what would make it fine. Addresses stay numeric.
                    Sockets owned by other users cannot be named without sudo;
                    the report says when that happens. The report also carries
                    the host firewall state: whether ufw, firewalld, nftables,
                    or iptables guards the ports, its default incoming policy,
                    and the ports it lists as open. When an active firewall
                    likely blocks a listener missing from its open list, net
                    says so, so a shielded service does not read as exposed.
                    New in 0.4.0.
                  </p>
                  <CopyLine command="clinic net --all" />
                  <h3>clinic space</h3>
                  <p>
                    Where the disk space went, folder by folder. The report
                    opens with the filesystem totals from <code>df</code>, then
                    walks one folder tree: the biggest places explained, the
                    largest files, and bytes grouped by kind so every byte
                    lands in exactly one group. Links are never followed, hard
                    links count once, and mounted drives inside the folder
                    stay out unless you pass <code>--cross-filesystems</code>.
                    When a scan covers a whole filesystem and the counted
                    bytes fall far short of the space the filesystem reports
                    as used, the report names the gap and points at its best
                    known resident: files deleted while a program still holds
                    them open, which the deleted-open check identifies with
                    the restart command that frees their space. It reads and
                    reports; it deletes nothing. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic space ~/Downloads" />
                  <h3>clinic boot</h3>
                  <p>
                    How the last boot went, and where the time went. The phase
                    split (firmware, loader, kernel, userspace) with shares,
                    the slowest units explained in plain words from the same
                    knowledge base the boot check uses, the critical chain
                    that held the boot up, and any failed units. In containers
                    and virtual machines the totals are partial, and the
                    report says so instead of inventing the rest. New on
                    0.4.0.
                  </p>
                  <CopyLine command="clinic boot --top 25" />
                  <h3>clinic services</h3>
                  <p>
                    What is running, and what each service does. Running
                    services explained in plain words, with memory and
                    processor use from systemd accounting where it is
                    reported, and honestly missing where accounting is off.
                    A service that is enabled but stopped reads as on-demand,
                    not broken. Failed services are named, including unit
                    files systemd refused to load. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic services --top 30" />
                  <h3>clinic packages</h3>
                  <p>
                    What is installed, and what it takes up. The count and
                    total size from the package manager's own figures, how
                    many packages you chose directly and how many arrived as
                    dependencies, the biggest packages with a note on what
                    kind of package each is, orphan packages with their
                    combined size, and updates waiting in the local lists,
                    with the security count where apt marks it. Nothing is
                    refreshed, so the counts are as fresh as your last list
                    refresh, and the report says so. Where a manager does not
                    mark what you chose, or keeps no orphan list, the gap is
                    named instead of guessed. The cleanup commands stay with{" "}
                    <code>clinic check</code>. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic packages --top 30" />
                  <h3>clinic users</h3>
                  <p>
                    Who can log in, and who holds the keys. Every personal
                    account with its shell, password status, administrator
                    rights and how they arrive, last login, sessions open
                    now, and home folder state, plus system accounts whose
                    shell allows a login, members of the container-runtime
                    groups that can control the machine without sudo, and
                    recent failed login attempts. Password hashes are never
                    read into the report: only whether a password is set,
                    locked, or empty. An empty password, another root-power
                    account, and passwordless sudo are named as worth a
                    look, with the fixing commands printed, never run. New
                    in 0.4.0.
                  </p>
                  <CopyLine command="clinic users --json" />
                  <h3>clinic hardware</h3>
                  <p>
                    What this machine is made of. The system maker and
                    model, board, form factor, and firmware version and
                    date; the processor with physical cores, threads, and
                    the highest reported clock; total memory and swap;
                    every storage device with its model, size, and kind
                    (NVMe, SSD, spinning hard drive, flash, or virtual
                    disk), with the disk that holds the system marked; and
                    the graphics devices with the kernel driver in use and
                    a plain note on what that driver means. The read names
                    the parts that decide how the machine feels: a spinning
                    system disk, a tight memory size, firmware older than
                    five years, a graphics device on a basic framebuffer
                    driver. Memory type, speed, and slot layout need
                    administrator access, so that gap is named instead of
                    guessed, and serial numbers are never read. New in
                    0.4.0.
                  </p>
                  <p>
                    Since 0.5.0 the same report also says how the parts
                    are holding up. Each drive gets a verdict (Healthy,
                    Watch, or Replace soon) with the numbers behind it:
                    rated write life used or remaining (an SSD or NVMe
                    drive past 90 percent wants its replacement on the
                    calendar; past 100 it is living on borrowed time),
                    total bytes written, hours powered on, temperature,
                    and defect sectors (reallocated and pending sectors
                    are the classic early warning: a healthy drive
                    reports zero, and a count that grows between
                    checkups means replace sooner). Battery health is
                    full-charge capacity against design capacity: below
                    80 percent the battery is worn, below 60 it can shut
                    down without warning under load. Temperatures read
                    normal, warm, or hot against the maker's critical
                    limit when the sensor reports one (hot is 5 degrees
                    under it); a hot processor slows itself down to stay
                    safe, so the machine feels slower than its hardware
                    should, and months of heat shorten part life.
                    Memory health shows how much memory is available,
                    whether swap is under pressure, and the memory
                    controller's error counters where they exist
                    (mostly ECC machines): corrected errors mean the
                    controller caught and fixed faults, so the data
                    stayed correct, but a count in the thousands means
                    a stick is failing steadily; an uncorrected error
                    means wrong data already reached a program, so back
                    up now and replace the stick. Graphics health shows
                    temperature and busy percentage where the driver
                    exposes them. Every verdict names its reasons, a
                    section appears only when its readings exist, and
                    the gaps are named instead of guessed: drive health
                    needs <code>smartctl</code> and usually
                    administrator access, and containers expose no
                    sensors. The checkup scores the serious cases from
                    the same readings, so the report and the checkup
                    never disagree.
                  </p>
                  <CopyLine command="clinic hardware" />
                  <h3>clinic history</h3>
                  <p>
                    How this machine's health has moved across recorded
                    checkups. The score trend with a block sparkline on a
                    fixed 0 to 100 scale, the best, worst, and average
                    scores, each checkup with its change against the
                    previous one, which score areas gained or lost points
                    between the first and latest checkup in the window,
                    the home folders that grew or shrank the most, and
                    the enabled services and listening ports that
                    appeared or went away. The read names the trend in
                    plain words: improving, declining, or holding steady.
                    Snapshots are recorded by text checkups, the
                    interactive interface, and fix runs; JSON, flex, and
                    card runs do not record one, so scripts stay fast and
                    free of side effects. Only the last 20 checkups are
                    kept. Home folders compare only where tracked at
                    both ends; a folder tracked at one end is listed as
                    entering or leaving the tracked set, never as growing
                    from zero. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic history --flex" />
                  <h3>clinic jobs</h3>
                  <p>
                    What runs on a schedule, and whether any of it is
                    quietly broken. Systemd timers in the system and
                    user scopes come first, soonest next run first:
                    what each timer runs, its schedule in plain words,
                    its exact next and last runs, and its state. Then
                    cron entries from the system table, /etc/cron.d,
                    your own crontab, and the run-parts folders, each
                    schedule translated into plain words: "every day
                    at 03:30", "every 15 minutes", "on Mondays at
                    04:00", "at boot". Anacron entries carry their
                    period in plain words and their start delay, and
                    the one-off at queue is counted when atq is
                    installed. The read names the jobs worth a look: a
                    timer enabled but not running, a timer whose unit
                    file systemd refused to load, a timer firing a
                    service that is missing or masked, a schedule line
                    cron will skip, and a scheduled command whose
                    program does not exist. Deliberate states stay
                    quiet: disabled, static, and masked timers are
                    listed, not flagged. Cron next-run times are not
                    computed, because cron runs on local time, so cron
                    schedules are translated instead while systemd
                    timers carry exact next runs. Other users' crontabs
                    need administrator access and are not read. New on
                    0.4.0.
                  </p>
                  <CopyLine command="clinic jobs" />
                  <h3>clinic env</h3>
                  <p>
                    Your shell and search path, explained: why a
                    command is not found, runs the wrong copy, or
                    works in one terminal and not another. The PATH
                    folders come first, in search order, each with
                    its command count and state. The risky entries
                    are named: an empty entry (a leading, trailing,
                    or doubled colon) and a relative entry both
                    search the folder you happen to be in, so a
                    planted program can run under a trusted name,
                    and a folder writable by everyone lets anyone
                    plant one. Commands found in more than one
                    folder are listed with the copy that wins;
                    folders that are the same folder through links
                    (the merged /bin and /usr/bin) never shadow
                    themselves. Then your shell against the login
                    shell in the account record, the startup files
                    your shell reads by size (contents are never
                    read, and no shell code is ever run), the
                    standard variables, the XDG folders with their
                    resolved paths and permissions, and the umask
                    translated into the permissions new files and
                    folders actually get. Only a fixed list of
                    standard variables is ever shown, by name: the
                    full environment is never dumped, because
                    environments routinely carry tokens. The report
                    judges the environment the clinic was started
                    from; sudo and cron use their own. The scored
                    PATH findings stay with the checkup. New on
                    0.4.0.
                  </p>
                  <CopyLine command="clinic env" />
                  <h3>clinic startup</h3>
                  <p>
                    What starts when you log in, explained: why
                    login feels slow, where a tray program comes
                    from, or why an app stopped starting by itself.
                    Every desktop runs autostart entries at login:
                    small .desktop files in your autostart folder
                    (~/.config/autostart) and the system ones
                    (/etc/xdg). Startup reads them the way the
                    desktop does. Your folder wins file by file
                    over the system folders: a file with the same
                    name replaces the system one, and a copy
                    marked Hidden=true is the standard way
                    desktops record switching an entry off, so
                    deleting your copy would switch the system
                    entry back on. Entries limited to another
                    desktop (OnlyShowIn, NotShowIn) do not start
                    here; when the current desktop cannot be read,
                    as over a bare SSH connection, limited entries
                    are judged as starting and the report says so.
                    An entry whose program no longer exists, or
                    whose TryExec check program is missing, starts
                    nothing, silently, at every login; those dead
                    entries are named with the entry file to
                    remove. Login delays an entry asks for are
                    reported. Startup reads the entry files only:
                    it never runs the programs they name and
                    changes nothing. Switching an entry off stays
                    a desktop settings choice; systemd user
                    services also start at login and are listed by
                    clinic services, and work on a schedule is
                    clinic jobs. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic startup" />
                  <h3>clinic bundle</h3>
                  <p>
                    One paste-ready support report, assembled from the
                    checkup and the tools above. Asking for help usually
                    means pasting facts: the distro, the kernel, the
                    hardware, what failed, what the logs say. The bundle
                    gathers those facts in one Markdown report with the
                    diagnosis on top: the health score with its
                    category table and top findings, the machine and
                    its kernel, how the machine is doing right now,
                    the last boot, the services with failures named,
                    the packages with updates waiting, the accounts as
                    counts only, the scheduled jobs worth a look, the
                    recent error groups, and the score trend across
                    recorded checkups. Private details stay out by
                    construction: no account names or full names, no
                    process command lines, no log message text, no
                    network addresses, and no hardware serial numbers
                    (the clinic never reads them). Home paths are
                    shortened to ~ (including /var/home paths on
                    atomic Fedora) and personal user names in the
                    remaining text, finding ids included, are
                    replaced, because finding titles can name
                    files. The bundle's privacy
                    section lists what is left out, and the bundle
                    says to review it before posting. It runs a fresh
                    checkup but records no snapshot, like the card and
                    flex runs, so the trend comes from checkups
                    recorded earlier. New in 0.4.0.
                  </p>
                  <CopyLine command="clinic bundle --out bundle.md" />
                  <h3>Shell completions</h3>
                  <p>
                    <code>clinic completions bash</code> (or zsh, or fish)
                    prints a completion script generated from the binary's own
                    command definition, so it cannot drift from the real
                    flags. The native packages install the same scripts where
                    each shell looks for them, and release tarballs carry
                    them too.
                  </p>
                  <CopyLine command="clinic completions bash" />
                </section>

                <section className="docs-section" id="configuration" aria-labelledby="configuration-title">
                  <SectionHead num="08" kicker="Patient preferences" title="Configuration" id="configuration" />
                  <CopyLine command="clinic config --init" />
                  <p>
                    The starter file explains every option and refuses to
                    overwrite an existing one. The config lives at{" "}
                    <code>~/.config/linux-clinic/config.toml</code>. The older{" "}
                    <code>~/.config/clinic/config.toml</code> location is still
                    read when present: the legacy file loads first and the new
                    file layers on top, so existing setups keep working.{" "}
                    <code>--init</code> migrates legacy settings instead of
                    replacing them. A malformed file is skipped with a warning
                    while the other file still applies; with an explicit{" "}
                    <code>--config</code>, a missing or malformed file is an
                    error, because you named that file.
                  </p>
                  <pre className="docs-code" aria-label="Example configuration">
{`# Checks to skip entirely, by id.
ignored_checks = ["ports"]

# Paths no fix may ever touch.
protected_paths = ["/home/me/important"]

# Where trashed files go. Default: ~/.local/share/Trash
# trash_dir = "~/.local/share/Trash"

[thresholds]
journal_cap_mb = 500
artifact_age_days = 90
giant_file_bytes = 1073741824
giant_age_days = 180
trash_age_days = 30
cache_hog_min_bytes = 524288000
journal_min_report_bytes = 104857600

[score_weights]
# Relative shares, scaled to add up to 100.
# A weight of 0 stops that area from affecting the score;
# its findings still show with their reasons.
disk-pressure = 25
boot = 20
failed-services = 20
reclaimable-junk = 15
hygiene = 10
package-freshness = 10`}
                  </pre>
                  <ul className="docs-list">
                    <li>
                      <strong>ignored_checks</strong> skips checks by id. Skipped
                      checks are named in the report with the reason
                      &ldquo;ignored in config&rdquo;.
                    </li>
                    <li>
                      <strong>protected_paths</strong> are refused outright by
                      every fix, on top of the built-in critical-path refusal.
                    </li>
                    <li>
                      <strong>trash_dir</strong> moves where fixes put trashed
                      files; the trash check reads the same directory. A leading{" "}
                      <code>~/</code> expands, and undo works the same.
                    </li>
                    <li>
                      <strong>score_weights</strong> rebalances the health score.
                      Unknown keys are named in a warning and ignored.{" "}
                      <code>clinic config</code> prints the scaled weights that
                      scoring will use.
                    </li>
                    <li>
                      <strong>thresholds</strong> tune when a finding counts as a
                      problem. Implausible values are rejected with a plain
                      message instead of being silently accepted.
                    </li>
                  </ul>
                </section>

                <section className="docs-section" id="json" aria-labelledby="json-title">
                  <SectionHead num="09" kicker="For scripts and CI" title="JSON for scripts" id="json" />
                  <p>
                    Fifteen commands print JSON: <code>check</code>,{" "}
                    <code>vitals</code>, <code>logs</code>, <code>net</code>,{" "}
                    <code>space</code>, <code>boot</code>,{" "}
                    <code>services</code>, <code>packages</code>,{" "}
                    <code>users</code>, <code>hardware</code>,{" "}
                    <code>history</code>, <code>jobs</code>,{" "}
                    <code>env</code>,{" "}
                    <code>startup</code>, and{" "}
                    <code>bundle</code> (the last eleven arrived in 0.4.0).
                    Standard output carries exactly one pretty-printed document,
                    so piping it into a parser is always safe; warnings go to
                    standard error. Each document carries{" "}
                    <code>schema_version</code> (currently 1 for all fifteen) and
                    versions independently.
                  </p>
                  <CopyLine
                    command="clinic check --json | jq -e '.score.total >= 80'"
                    label="Copy command: CI score gate with jq"
                  />
                  <p>
                    A checkup that finds problems still exits 0; findings are a
                    report, not a failure. Read the score for automation, as in
                    the gate above. Timestamps come in pairs:{" "}
                    <code>generated_at_unix</code> for machines and{" "}
                    <code>generated_at</code> as RFC 3339 UTC text for people.
                  </p>
                  <h3>Missing versus null</h3>
                  <p>
                    The checkup report omits optional fields when they have no
                    value (a finding without a fix has no <code>fix</code> key).
                    The other reports always carry their fields
                    and use null for no value. Test for presence in the first,
                    for null in the others. Prose is not part of the contract:
                    titles and explanations may be reworded in any release, so
                    key on ids, enum values, and numbers, never on wording.
                  </p>
                  <p>
                    The full contract, field by field, with enum values, sort
                    orders, and what counts as a breaking change, lives in{" "}
                    <a href={JSON_CONTRACT}>docs/JSON.md</a>. Contract tests pin
                    the exact key set of every object, so a shape change fails
                    loudly until the contract page and the tests move together.
                    JSON written before a field existed still loads in a newer
                    clinic.
                  </p>
                </section>

                <section className="docs-section" id="distros" aria-labelledby="distros-title">
                  <SectionHead num="10" kicker="Where we practice" title="Distros and requirements" id="distros" />
                  <p>
                    Five families get full coverage, with the package manager,
                    kernel layout, and locale route of each one handled on its
                    own terms. CI runs the full test suite plus a live checkup in
                    containers for Debian, Ubuntu, Arch, Fedora, openSUSE
                    Tumbleweed, and Alpine, asserting the detected family each
                    time. Other distros still get the generic checks for disk,
                    boot, services, and hygiene, and say so plainly.
                  </p>
                  <div className="docs-table-wrap">
                    <table className="docs-table">
                      <caption className="sr-only">Distro families and package tools</caption>
                      <thead>
                        <tr>
                          <th scope="col">Family</th>
                          <th scope="col">Package tool</th>
                          <th scope="col">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><th scope="row">Arch</th><td><code>pacman</code></td><td>Extra kernel flavors reported, never chosen for you</td></tr>
                        <tr><th scope="row">Debian, Ubuntu</th><td><code>apt</code>, <code>dpkg</code></td><td>Old kernels purged with module and header packages</td></tr>
                        <tr><th scope="row">Fedora, RHEL</th><td><code>dnf</code>, <code>rpm</code></td><td>Removable kernels mirror dnf oldinstallonly, running kernel protected</td></tr>
                        <tr><th scope="row">SUSE</th><td><code>zypper</code>, <code>rpm</code></td><td>multiversion.kernels pins honored in kernel cleanup</td></tr>
                        <tr><th scope="row">Alpine</th><td><code>apk</code></td><td>musl locale handling respected; kernel flavors reported</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Service, boot, timer, and journal checks read systemd. On a
                    system without systemd those checks skip with the reason
                    instead of guessing. The drive health check reads SMART data
                    through <code>smartctl</code> (the smartmontools package,
                    recommended by the native packages); reading drive data
                    usually needs administrator access, and without it the check
                    skips with that exact reason. Virtual disks have no SMART
                    diary and are not examined.
                  </p>
                </section>

                <section className="docs-section" id="troubleshooting" aria-labelledby="troubleshooting-title">
                  <SectionHead num="11" kicker="When something feels off" title="Troubleshooting" id="troubleshooting" />
                  <ul className="docs-list">
                    <li>
                      <strong>A check says it was skipped.</strong> That is the
                      clinic being honest, not broken. The report names the
                      reason: a missing tool, no battery on a desktop, drive
                      data that needs administrator access, a kernel the package
                      database does not manage in a VM. Skipped checks deduct
                      nothing.
                    </li>
                    <li>
                      <strong>The score dropped and I do not know why.</strong>{" "}
                      Every point names its reason in the report, and the change
                      lines at the top compare against your last checkup. For
                      the machine-readable version, run{" "}
                      <code>clinic check --json</code> and read the reasons under
                      each category.
                    </li>
                    <li>
                      <strong>A fix id is not recognized.</strong> Finding ids
                      come from the current checkup. Run <code>clinic check</code>{" "}
                      again and use the id it prints; the clinic suggests the
                      closest match when you mistype one.
                    </li>
                    <li>
                      <strong>I regret a fix.</strong> Run{" "}
                      <code>clinic undo</code>. Trashed files return from the
                      trash, permission changes revert, and service changes run
                      their recorded inverse. Steps that were permanent say so
                      and name the exact command that ran.
                    </li>
                    <li>
                      <strong>Nothing opens on my terminal.</strong> With{" "}
                      <code>TERM=dumb</code> or piped output the clinic prints
                      the text report instead of the interactive interface.{" "}
                      <code>NO_COLOR</code> keeps output plain.
                    </li>
                    <li>
                      <strong>The clinic refuses to run.</strong> A missing,
                      relative, or root HOME stops the clinic before it scans
                      anything. Set HOME to your real home directory and run it
                      again.
                    </li>
                    <li>
                      <strong>Still stuck?</strong> Open an issue with your
                      clinic version, distro, and the JSON report. The{" "}
                      <a href={`${REPO}/issues`}>issue templates</a> ask for
                      exactly the pieces that make a report reproducible,
                      including a safety checkbox for anything involving a fix
                      or undo.
                    </li>
                  </ul>
                </section>

                <section className="docs-section" id="files" aria-labelledby="files-title">
                  <SectionHead num="12" kicker="The chart cabinet" title="Files and exit codes" id="files" />
                  <div className="docs-table-wrap">
                    <table className="docs-table">
                      <caption className="sr-only">Files the clinic keeps</caption>
                      <thead>
                        <tr>
                          <th scope="col">Path</th>
                          <th scope="col">What it is</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><th scope="row"><code>~/.config/linux-clinic/config.toml</code></th><td>Primary configuration file</td></tr>
                        <tr><th scope="row"><code>~/.config/clinic/config.toml</code></th><td>Legacy configuration, layered under the primary one</td></tr>
                        <tr><th scope="row"><code>~/.local/share/Trash</code></th><td>Default trash directory; fixes land here with restore metadata</td></tr>
                        <tr><th scope="row"><code>~/.local/share/clinic/undo.jsonl</code></th><td>Undo log, one record per applied fix</td></tr>
                        <tr><th scope="row"><code>~/.local/share/clinic/snapshots.json</code></th><td>Checkup snapshots for change tracking and clinic history; the last 20 are kept</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p>
                    Machine-facing runs (JSON, flex, card) do not write snapshots,
                    so scripts never disturb your change history.{" "}
                    <code>XDG_CONFIG_HOME</code> and <code>XDG_DATA_HOME</code>{" "}
                    move the config and data directories per the XDG base
                    directory specification.
                  </p>
                  <h3>Exit codes</h3>
                  <ul className="docs-list">
                    <li>
                      <strong>0:</strong> success. A checkup that finds problems
                      still exits 0.
                    </li>
                    <li>
                      <strong>1:</strong> an error stopped the command: a bad
                      config file named with <code>--config</code>, an unknown
                      fix id, a failed fix, or no safe home directory. The
                      reason prints to standard error as{" "}
                      <code>clinic: ...</code>.
                    </li>
                  </ul>
                  <h3>Going deeper</h3>
                  <ul className="docs-list">
                    <li>
                      The <a href={MAN_PAGE}>manual page</a> covers every command
                      and flag, the safety model, configuration, files,
                      environment variables, examples, and exit statuses. With
                      the native packages it is simply <code>man clinic</code>.
                    </li>
                    <li>
                      The <a href={CHANGELOG}>changelog</a> is written for
                      humans, release by release.
                    </li>
                    <li>
                      Want to add a check? Each check is one self-contained
                      module. Start with the{" "}
                      <a href={CHECKS_GUIDE}>check authoring guide</a>; issues
                      labeled <em>good first check</em> are ready to pick up.
                    </li>
                  </ul>
                  <div className="docs-note">
                    <span className="docs-note-label">last note</span>
                    <p>
                      Linux Clinic is free and open source under the MIT license.
                      No account, no telemetry, no premium tier. If it saves
                      your disk one day, a{" "}
                      <a href={REPO}>GitHub star</a> is thanks enough.
                    </p>
                  </div>
                </section>
              </div>
            </div>

            <footer className="footer">
              <div className="footer-peek" aria-hidden="true">
                <Penguin mood="thriving" className="footer-penguin" />
              </div>
              <div className="footer-copy">
                <p>
                  Linux Clinic: free and open source (MIT). Built by Mehdi Rajabi
                  under LOOMDEV.
                </p>
                <p>
                  <a href="/">Back to the checkup</a> ·{" "}
                  <a href={REPO}>Star or follow along on GitHub</a>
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
