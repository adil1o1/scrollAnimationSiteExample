# HofHelden GmbH – one-page marketing site

Astro static site with a pinned, scroll-driven story (GSAP ScrollTrigger + Lenis). German copy throughout, built from the HofHelden flyer.

| | |
|---|---|
| Stack | Astro 7 (static output), GSAP 3 + ScrollTrigger, Lenis, self-hosted Poppins + Manrope |
| Pages | `/`, `/impressum/`, `/datenschutz/`, `404` |
| Third parties at page load | None. No cookies, no trackers, no font CDN. |
| Lighthouse (mobile, local build) | Performance 96–99, Accessibility 100, Best Practices 100, SEO 100 |

## Quick start

Needs Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
npm run preview  # serves dist/ locally
```

## Editing content

**Everything editable lives in [`src/data/site.ts`](src/data/site.ts).** Change text there, save, rebuild.

| You want to change | Where in `site.ts` |
|---|---|
| Phone, e-mail, contact person | `contact` |
| Hero headline, intro, the three pillar captions | `hero.headline`, `hero.intro`, `hero.frames[].pillar / .text` |
| A service's name, description, bullet points | `services[]` (`titleLines`, `lead`, `points`) |
| Order of services | Reorder the entries in `services[]` |
| Add or remove a service | Add or delete an entry in `services[]`; the form's dropdown updates itself |
| Chapter background / image animation | `services[].theme` (`paper`, `pale`, `fir`, `snow`) and `.effect` (`zoom`, `wipe`, `compare`) |
| Trust statement and badges | `trust` |
| YouTube / TikTok videos | `videos.youtube.videos`, `videos.tiktok.videos` (paste full URLs) |
| Form endpoint and form texts | `form` |
| Impressum details | `legal` |

`titleLines` holds one entry per line so long German compounds break where you want. A soft hyphen (`­`, U+00AD) inside a word marks an allowed break on narrow phones.

### Replacing the placeholder images

1. Put the new file in `src/assets/img/`.
2. Either keep the existing file name, or enter the new name in `site.ts`.
3. Set `placeholder: false` on that entry. The "Platzhalter" tag on the image disappears.

Astro generates AVIF, WebP and JPEG in several widths at build time, so deliver one large source per image (2400 px wide is plenty).

| File | Used for | Source | Notes for the real photo |
|---|---|---|---|
| `hero-1-verwildert.jpg` … `hero-4-winter.jpg` | Hero sequence | AI-generated (Gemini) | All four frames must share **exactly the same camera position**, otherwise the wipe transitions jump. Tripod, same spot, four visits. Landscape, subject centred (phones crop the sides). |
| `terrasse-vorher.jpg`, `terrasse-nachher.jpg` | Before/after slider | AI-generated (Gemini) | Same rule: identical framing before and after. |
| `gartenbau.jpg` | Garten- & Landschaftsbau | [Unsplash](https://unsplash.com/photos/NvApISBMvXY) | Any ratio; shown as a tall crop on desktop, wide crop on phones. |
| `gruenflaeche.jpg` | Grünflächenpflege | [Unsplash](https://unsplash.com/photos/zXH4Y7bRu3Y) | |
| `entruempelung.jpg` | Entrümpelung | [Unsplash](https://unsplash.com/photos/SP4oH94qOCU) | |
| `wohnanlage.jpg` | Wohnanlagen / Gewerbe | [Unsplash](https://unsplash.com/photos/_9ibZDxwhS8) | Current placeholder is visibly not a German building. |
| `winterdienst.jpg` | Winterdienst | [Unsplash](https://unsplash.com/photos/JY3C1ZEoJoo) | |
| `logo.png` | Header, favicon | Cropped from the flyer PDF | Replace with the original logo file (SVG or large PNG) when available. |

The AI images are **stand-ins, not HofHelden's work**. They carry the tag "Symbolbild (KI-generiert)". Do not launch with them presented as real before/after results.

### Videos

`YouTubeGrid.astro` and `TikTokEmbeds.astro` take a list of URLs. With an empty list they render placeholder tiles. With URLs they render a "Video laden" button; the iframe (and with it the connection to YouTube/TikTok) is only created after that click. The TikTok row always spans the full content width (6 tiles on desktop, 3 on tablets, a swipeable row on phones); `videos.tiktok.slots` sets the tile count, and slots without a video show a "Video folgt" tile. The grid does not pull "latest videos" from the channel automatically, because that needs the YouTube API or a build-time fetch; add links by hand or wire that up later.

### Enquiry form

- `form.endpoint` empty: submitting opens the visitor's mail client with the enquiry pre-filled. Works with zero setup.
- `form.endpoint` set (e.g. `https://formspree.io/f/xxxx`): the form posts with `fetch` and shows a success or error message in place.

The consent checkbox is required, and a hidden honeypot field (`_gotcha`) filters simple bots. If you use Formspree or a similar service, HofHelden needs a data processing agreement with that provider and a matching paragraph in the Datenschutzerklärung (Formspree is a US company). On IONOS a small PHP mail script on the same webspace avoids the third party entirely.

## The scroll experience

- **Layout first, motion second.** Without the `motion` class on `<html>` the page is an ordinary static document. A one-line inline script adds `motion` only if the visitor has not asked for reduced motion; without JavaScript the class is never added. That static layout *is* the fallback.
- **Pinning is CSS `position: sticky`** inside tall sections. ScrollTrigger only scrubs timelines; it never pins. This avoids pin-spacer jumps when the mobile address bar collapses.
- **Lenis runs for mouse/trackpad only.** Touch devices keep native scrolling.
- GSAP, ScrollTrigger and Lenis are loaded as a separate chunk after first paint.

| To change | File |
|---|---|
| How long the hero / a chapter stays pinned | `src/styles/global.css` → `.motion .hero { height }`, `.motion .chapter { height }` |
| Timing of the hero beats, wipes, captions | `src/scripts/main.ts` → "Hero" block (positions are fractions of the hero's scroll length) |
| Chapter image effects | `src/scripts/main.ts` → "Leistungs-Kapitel" block |
| Colours, type, the leaf radius | `src/styles/global.css` → `:root` tokens |

## Deploying to IONOS (live site)

1. `npm run build`
2. Upload the **contents** of `dist/` (not the folder itself) to the webspace directory the domain points to, by SFTP or the IONOS Webspace Explorer.
3. Make sure the hidden file `.htaccess` is uploaded too (enable "show hidden files" in your SFTP client). It forces HTTPS, sets long-lived caching for the hashed files in `/_astro/`, enables compression and points 404s to `404.html`.
4. In the IONOS control panel, check that an SSL certificate is active for the domain.

A plain build is indexable and uses `https://www.hofhelden.net` for canonical URLs. To deploy under a different address, set `SITE_URL` (see below). The site expects to live at the root of a (sub)domain; for a subfolder, add `base: '/folder'` in `astro.config.mjs`.

## Demo on Hostinger via GitHub (noindex)

Hostinger's Git feature copies a branch into a folder; it does not run a build. So the build happens in GitHub Actions:

1. Push to `main`.
2. `.github/workflows/deploy.yml` builds with `SITE_URL=https://scrollanimationexampleinastro.codeskglobal.com` and `NOINDEX=true`, then commits the result to the **`deploy`** branch.
3. Hostinger is connected to the `deploy` branch and pulls it into the subdomain's folder.

One-time setup in hPanel:

1. **Domains → Subdomains**: create `scrollanimationexampleinastro` under `codeskglobal.com`. Note its folder (usually `public_html/scrollanimationexampleinastro`).
2. **Websites → Manage → Advanced → Git**: connect GitHub, choose this repository, branch **`deploy`**, and set the directory to the subdomain's folder. The folder must be empty for the first deployment.
3. Click **Deploy**. Leave auto-deployment on so later pushes arrive by themselves.

What `NOINDEX=true` does:

- adds `<meta name="robots" content="noindex, nofollow">` to every page,
- appends `Header set X-Robots-Tag "noindex, nofollow"` to `.htaccess`,
- leaves `robots.txt` permissive on purpose: a `Disallow` would stop crawlers from ever seeing the noindex signal.

Setting the variables by hand:

```bash
# macOS / Linux
NOINDEX=true SITE_URL=https://example.com npm run build
```
```powershell
# Windows PowerShell
$env:NOINDEX="true"; $env:SITE_URL="https://example.com"; npm run build
```

## Before going live

- [ ] Replace every `[bracketed]` value in `site.ts → legal` and have Impressum and Datenschutz checked. Both pages are placeholder drafts and say so in a visible warning box.
- [ ] Replace placeholder and AI images with real photos; set `placeholder: false`.
- [ ] Get the client's sign-off on the service descriptions. The flyer only contains the six service names; lead texts and bullet points were drafted for this site.
- [ ] "Höchste Kundenzufriedenheit" and "Bester Service" are superlative claims taken from the flyer. In Germany, unsubstantiated "best" claims can draw competition-law warnings (UWG); the client should confirm they can back them or soften them.
- [ ] Set `form.endpoint` or confirm the mail-client fallback is acceptable.
- [ ] Add real YouTube/TikTok links or remove the section in `src/pages/index.astro`.
- [ ] Build **without** `NOINDEX` for the live domain.

## Project structure

```
src/
  data/site.ts          all content
  assets/img/           source images (optimised at build time)
  components/           Hero, ServiceChapter, Trust, YouTubeGrid, TikTokEmbeds, Contact, …
  layouts/Base.astro    <head>, header, footer, sticky mobile CTA
  pages/                index, impressum, datenschutz, 404, robots.txt
  scripts/main.ts       form, slider, video consent, scroll timelines
  styles/global.css     tokens and all styles
public/.htaccess        Apache rules (IONOS and Hostinger both honour it)
.github/workflows/      build → deploy branch
```
