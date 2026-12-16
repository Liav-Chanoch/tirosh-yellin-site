# STATUS

Last updated: 2026-12-16

## Done

- 2026-12-16: Repo created. Homepage from the design phase committed as the starting point (`index.html`, two hero videos, two posters).
- 2026-12-16: README with local server instructions and branch workflow.
- 2026-12-16: GitHub Pages preview from `main` (see README for the link).

- 2026-12-16 (branch `claude/project-thread-7d8z8b`, PR open): full-screen menu overlay (Designers, About, Press, Contact) linked to the hamburger on every page; stepped stop-motion open/close; Esc closes.
- 2026-12-16 (same PR): Instagram icon linked to https://www.instagram.com/titi_the_agent/.
- 2026-12-16 (same PR): inner-page design system (`assets/css/site.css`) and four draft pages with placeholder text: `designers/`, `about/` (with LinkedIn), `press/`, `contact/` (form).
- 2026-12-16 (same PR): favicon from the hand-tinted gerbera (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`); share image `assets/img/og-image.jpg` from the homepage poster, Open Graph tags on all pages.

## In progress

- PR review by Liav.
- Contact form: needs the destination email and a Web3Forms access key (see Open questions).

## Decisions

- 2026-12-16: Static site, plain HTML/CSS/JS, no build step.
- 2026-12-16: Preview host is GitHub Pages from `main`. One branch per page or feature, merged on Liav's approval.
- Design direction (from the design phase): minimal, black and white with hand-tinted flowers, stepped stop-motion transitions, Bodoni Moda wordmark, Montserrat small text, champagne #E6D5B8.
- The wordmark is burned into the hero videos for the colour sync. Keep the homepage as it is if other pages need a live HTML wordmark.
- Domain stays disconnected until Liav says so. Never touch MX records.

- 2026-12-16 (Liav's answers): menu pages are Contact, About/Services (agency), Press/Collabs, Designers. Menu is a full-screen overlay.
- 2026-12-16: about 6 designers, names and maybe selected images. No page per designer. Layout of the Designers page still open.
- 2026-12-16: site is English only. No copy exists yet; Tirosh will supply it. Squarespace content is not copied.
- 2026-12-16: contact by a form that sends to email. Form service: Web3Forms (free tier, static-friendly, destination email stays hidden behind an access key).
- 2026-12-16: About links to LinkedIn https://www.linkedin.com/in/tiroshyellin/.
- 2026-12-16: favicon from the coloured flower; share image like the homepage.
- 2026-12-16: GitHub Pages is the working preview of the final site; the domain is connected later.

## Open questions

- Contact form: destination is agency@tiroshyellin.com (2026-12-16). Waiting on the Web3Forms access key. The inbox owner creates the access key at web3forms.com, then it replaces `YOUR_WEB3FORMS_ACCESS_KEY` in `contact/index.html`.
- Designers page layout (grid of 6 with images, or names only).
- Copy for all pages (Tirosh).
- When the domain is connected, update the absolute URLs in the Open Graph and canonical tags.

## Known issues

- Desktop video: a faint smear for about 0.25 s on photo 1 where the hand held the gerbera.
