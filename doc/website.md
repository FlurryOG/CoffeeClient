# Coffee Client welcome page

The GitHub Pages site introduces Coffee Client and links to official downloads,
the GitHub wiki, and community spaces. It is separate from the launcher's bundled
offline guide. The existing #installation URL opens the download section.
Former guide hashes route to matching wiki pages through app.js.

## Presentation

The product catchphrase is “A little coffee. A lot of Minecraft. ☕”. Use it in
the main welcome heading and page/social titles.

Warm cream, coffee brown, and the existing copper accent (#C07A3C) carry the
branding. Local product screenshots show the actual launcher with sample profiles;
they are derived from the public repository's PNG screenshots. The hero uses a
1920px WebP and feature images use 1120px WebP to reduce transfer size.
The cup icon and display font are existing site assets.

Keep feature descriptions grounded in the launcher and current player guides.
Keep detailed setup, compatibility, and troubleshooting instructions in the wiki.
Update platform requirements and download links when release support changes.
macOS is labeled preview with manual updates and its signing limitation.

## Preview and checks

Serve this directory with a static HTTP server, for example python -m http.server
4173, and check desktop and mobile layouts, keyboard navigation, local assets,
download links, and legacy hash redirects. Use Prettier for HTML/CSS/JS/Markdown,
ESLint with browser globals for app.js, and node --check app.js.
Update CSS and JS query hashes in index.html when those files change so cached
assets refresh alongside the page.

Publishing requires pushing the reviewed files to the public repository's
gh-pages branch. Do not push without the user's permission.

## Discord communities

The community section retains the original Coffee Client and ZorixMC card stack,
live member lists, join links, and animated server switch. The hidden rear card
is inert and marked aria-hidden. Reduced-motion preferences skip the animation.
Public Discord widget requests time out after 12 seconds; static join links remain
usable if member lists are unavailable. Only Discord HTTPS hosts are accepted for
avatar and invite URLs, and member names are inserted as text.

## Theme preference

The header's color theme control offers System, Light, and Dark. System is the
default and follows device appearance changes. Explicit choices persist in this
browser using localStorage under coffee-client-theme and synchronize across tabs.
Selecting System restores device-based appearance. No cookies are used to save
this setting. If storage is blocked, switching still works for the current page.
The small blocking theme.js runs before the stylesheet to apply the saved choice
before the first paint; update its content hash alongside CSS and app.js.
