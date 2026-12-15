# Repository presentation

The README is the public introduction and download guide for Coffee Client.
Keep its wording focused on players; build and maintenance details belong here
in `doc/`.

## Artwork

`assets/coffee-cup.png` is the existing Coffee Client launcher icon, copied from
the launcher's `src/icon.png`. The banner reuses it against a warm coffee palette.
No launcher screenshot or gameplay claim is implied by the artwork.

Regenerate `assets/coffee-client-banner.png` with Python and Pillow:

```powershell
python doc/build-banner.py
```

The script uses the Segoe UI fonts included with Windows. Run from the repository
root. Keep the banner's meaningful text in the README image's alt text.

## Screenshots

The gallery shows the server-cards preview of Coffee Client 2.1.91, captured
from the native Electron launcher with isolated sample profiles. Steve and Alex
are local default skin examples imported from Mojang's official templates. Catalog
results came from live Modrinth searches; no listed content was installed and no
game was launched. The console contains the launcher's own startup message.
See [capture provenance and verification](screenshot-refresh.md).

Keep screenshot captions accurate and screen captures free of personal account
details, private logs, and local paths. Use a full-width launcher image followed
by paired gallery images, each linking to its full-size file. Capture lossless
PNGs at device scale factor 2: use a 1440 × 1080 Home viewport (2880 × 2160 PNG)
to show all three server tiles and Launch, and a 1440 × 900 viewport
(2880 × 1800 PNG) for the other screens. Do not change app CSS or hide real
scrollbars to make a capture appear to fit. Browser-tool JPEG captures visibly
softened text; do not use them as publication assets. A screenshot preview does
not authorize publication.

## Download links and platform notes

The Windows installer uses a stable filename through GitHub's `releases/latest`
redirect. Linux and macOS filenames contain version numbers, so the README sends
readers to the latest release rather than pinning them to an old version.

Check the published release assets before changing platform availability.
Retain the unsigned macOS preview and manual-update notes until signed releases
and automatic updates are actually available. Linux automatic updates require a
writable AppImage. Avoid promising compatibility with every mod or modpack.

## Validation

Format the Markdown with Prettier, lint it with markdownlint (allow HTML, a
branded image before the first heading, and long links/table rows), and run
`git diff --check`. Preview using GitHub's Markdown renderer and check the banner
at both desktop and narrow widths before publishing.
