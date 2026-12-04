#!/bin/sh
# Linux Clinic installer — mirrors the install.sh in the linux-clinic repository
# (https://github.com/sudoRmMyLife/linux-clinic). Served from the website so the
# one-liner works without a GitHub account:
#   curl -fsSL https://linux-clinic.vercel.app/install.sh | sh
#
# What it does: downloads the latest Linux Clinic release for your CPU,
# installs the `clinic` binary into ~/.local/bin. No sudo, no account.
set -eu

REPO="sudoRmMyLife/linux-clinic"
INSTALL_DIR="${CLINIC_INSTALL_DIR:-$HOME/.local/bin}"
BIN_NAME="clinic"

say() { printf '%s\n' "$*"; }
die() { printf 'clinic install: %s\n' "$*" >&2; exit 1; }

command -v curl >/dev/null 2>&1 || die "curl is required but not found."
command -v tar >/dev/null 2>&1 || die "tar is required but not found."

case "$(uname -s)" in
  Linux) ;;
  *) die "Linux Clinic currently supports Linux only (detected: $(uname -s))." ;;
esac

case "$(uname -m)" in
  x86_64|amd64) ARCH="x86_64" ;;
  aarch64|arm64) ARCH="aarch64" ;;
  *) die "Unsupported CPU architecture: $(uname -m). Please build from source: https://github.com/$REPO" ;;
esac

say "Linux Clinic — fetching the latest release for $ARCH..."

API_URL="https://api.github.com/repos/$REPO/releases/latest"
RELEASE_JSON="$(curl -fsSL "$API_URL")" || die "Could not reach GitHub to find the latest release."

# Find the tarball asset for this architecture.
ASSET_URL="$(printf '%s' "$RELEASE_JSON" \
  | grep -o '"browser_download_url": *"[^"]*"' \
  | sed 's/.*"\(https[^"]*\)"/\1/' \
  | grep -i "clinic" \
  | grep -i "$ARCH" \
  | grep -i '\.tar\.gz$' \
  | head -n 1 || true)"

if [ -z "$ASSET_URL" ]; then
  die "No release asset found for $ARCH yet. Check https://github.com/$REPO/releases or build from source."
fi

TMPDIR_WORK="$(mktemp -d)"
trap 'rm -rf "$TMPDIR_WORK"' EXIT INT TERM

say "Downloading: $ASSET_URL"
curl -fsSL "$ASSET_URL" -o "$TMPDIR_WORK/clinic.tar.gz" || die "Download failed."
tar -xzf "$TMPDIR_WORK/clinic.tar.gz" -C "$TMPDIR_WORK" || die "Could not extract the release archive."

# Locate the clinic binary inside the archive.
BIN_PATH="$(find "$TMPDIR_WORK" -type f -name "$BIN_NAME" | head -n 1 || true)"
[ -n "$BIN_PATH" ] || die "The release archive did not contain a '$BIN_NAME' binary."

mkdir -p "$INSTALL_DIR"
cp "$BIN_PATH" "$INSTALL_DIR/$BIN_NAME"
chmod +x "$INSTALL_DIR/$BIN_NAME"

say ""
say "Linux Clinic installed to $INSTALL_DIR/$BIN_NAME"

case ":$PATH:" in
  *":$INSTALL_DIR:"*)
    say "Run your first checkup:  clinic"
    ;;
  *)
    say "Note: $INSTALL_DIR is not on your PATH yet."
    say "Add it with:  export PATH=\"$INSTALL_DIR:\$PATH\""
    say "Then run your first checkup:  clinic"
    ;;
esac

say "The first checkup only examines and explains. Nothing changes until you approve it."
