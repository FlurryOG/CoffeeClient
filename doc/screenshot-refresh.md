# Server-cards screenshot refresh

## What changed and why

The nine gallery images in `assets/screenshots/` were recaptured from the
server-cards preview of Coffee Client **2.1.91** (source revision `290b283`).
This refresh shows the upcoming Home server shortcuts and revised cosmetics
layout instead of the older interface. README captions explicitly label this
as a preview, not a promise that these controls are already in the latest release.

The wiki embeds these same filenames from the public repository, so replacing
the assets refreshes both the README and wiki without changing the wiki links.
Download links, installers, workflows, launcher source, and releases are unchanged.

## Capture provenance

- Native Electron 41.2.1 ran the actual launcher source using isolated sample data.
  No mocked preload bridge, fabricated catalog, or replacement interface was used.
- Home shows three explicitly labeled example server entries with reserved
  `example.org` addresses. Their status remains **Not checked**; no server was
  probed or joined.
- Steve and Alex were downloaded from Mojang's official SkinTemplates assets,
  imported through the real skin-library UI, and labeled Classic and Slim.
  The real WebGL preview was rendered and rotated; no account was signed in and
  no skin or cape was applied to an account.
- Mod, shader, and texture-pack listings and details came from live Modrinth
  requests. No listed content was installed and Minecraft was not launched.
- Profile creation and import images show the real dialogs without creating
  another profile or importing a pack. Console shows its real startup message.
- PNGs are lossless at device scale 2: Home is **2880 × 2160** from a
  **1440 × 1080** viewport; the other eight are **2880 × 1800** from
  **1440 × 900**. The taller Home view keeps all three server tiles and Launch
  visible without modifying the app's styling or hiding scrollbars. This is
  not a claim that the full Home fits at every smaller window size.

## Verification and remaining work

All nine filenames, PNG dimensions, unique inventory, and content hashes were
checked locally. Visual review covered the complete gallery, all three server
tiles and actions, loaded catalog details, the angled 3D preview, and private-data
exposure. Catalog version controls were scrolled fully into view before capture.
The source checkout was not modified.

Publish only the reviewed assets and related captions/documentation. Any later
launcher redesign requires a fresh native capture; these images do not establish
an authenticated game launch, installed-pack compatibility, or a new release.
