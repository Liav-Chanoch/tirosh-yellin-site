# STATUS

Last updated: 2026-12-29

## Done

- 2026-12-16: Repo created. Homepage from the design phase committed as the starting point (`index.html`, two hero videos, two posters).
- 2026-12-16: README with local server instructions and branch workflow.
- 2026-12-16: GitHub Pages preview live from `main`: https://liav-chanoch.github.io/tirosh-yellin-site/ (checked: page loads, desktop video autoplays, all four media files serve).

- 2026-12-16 (branch `claude/project-thread-7d8z8b`, PR open): menu in the a-frame style: a tap anywhere on the homepage (or the hamburger) shrinks and freezes the hero into a centred frame, with the links agency, designers, contact on its left (below it on phones). Inner pages open the same layout with the homepage still in the frame. Stepped motion; Esc or a tap outside the links closes it.
- 2026-12-16 (same PR): Instagram icon linked to https://www.instagram.com/titi_the_agent/.
- 2026-12-16 (same PR): inner-page design system (`assets/css/site.css`) and three draft pages with placeholder text: `agency/` (about and services, with LinkedIn), `designers/`, `contact/` (form).
- 2026-12-16 (same PR): favicon from the hand-tinted gerbera (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`); share image `assets/img/og-image.jpg` from the homepage poster, Open Graph tags on all pages.

- 2026-12-16 (branch `claude/project-thread-7d8z8b`, PR open): thinner, more elegant menu: links in Jost Light, grey, wide tracking; hairline dashes; thinner hamburger, close mark and Instagram outline.

- 2026-12-16: Agency page, three directions for review at `agency/a/`, `agency/b/`, `agency/c/` (a switcher at the bottom moves between them; not linked from the menu, marked noindex). A: chapters with a big title over a centred picture, closest to a-frame. B: split screen, sticky picture that changes per section. C: one statement line, a small flower picture, three short columns.

- 2026-12-16: open menu, option 4 of the mockups: grey wash over the framed picture (like a-frame), a thin hand-tinted bleed (rose, coral, leaf from the bouquet) behind the frame drifting slowly in small steps, and each menu dash in one flower colour. Same on inner pages. Waiting on Liav's feedback.

- 2026-12-16: smooth motion for the menu: the hero now scales into the frame (GPU transform plus crop, one easing curve) instead of stepping; grey wash, colour bleed and links fade and glide in smoothly; inner-page frame settles in from slightly larger. Page reveals and scrolling are smooth too.

- 2026-12-16: open menu always shows the flowers in full colour: a baked still (`assets/img/menu-d1/d2/m1/m2.jpg`, grey wash everywhere except the flowers) fades in over the paused film, matched to the photo on screen. Inner pages show the same still. Stills are made by `bake.py` logic: wash = 42% toward mid grey, flowers masked by colour.

- 2026-12-16: menu hover: the still is washed all over (flowers in colour but under the wash). Hovering agency / designers / contact slowly lifts the wash off the flower in that link's dash colour (rose gerbera / coral alstroemeria / green stems and leaves), via one transparent layer per flower (`assets/img/menu-*-rose|coral|leaf.webp`). Same on inner pages.

- 2026-12-16: colour bleed around the menu frame removed (Liav). Coloured dashes and the hover flower reveal stay.

- 2026-12-16: menu still changed (Liav): the whole frame is black and white under the grey wash, flowers included; the wordmark is champagne, not white. Hovering a link brings colour into its flower only (gerberas / alstroemerias / stems). Flower heads are split into gerbera and alstroemeria by blob, not by hue alone, so each link lights one kind.

- 2026-12-17: wordmark keeps its full homepage size in menu state (like a-frame). The menu stills are now logo-free (wordmark inpainted out, B&W wash); a separate cut-out layer `menu-logo-d|m.webp` (champagne wordmark + soft dark oval + two-layer shadow for contrast) is placed with cover math in `menu.js` (`placeLogo`) and swapped in just before the hero shrinks. Assets baked with `bake4.py` (outside the repo). On mobile the wordmark is wider than the frame by design.
- 2026-12-17: menu wordmark is now vector (`menu-logo-d|m.svg`): Bodoni Moda / Montserrat glyph outlines placed exactly where the video burns them, with the dark oval and shadow as SVG gradient and filter, so it is sharp at any size and the N's hairline shows. The menu stills are re-rendered by the video pipeline with no wordmark at all (no ghost). Scripts outside the repo: make_svg.py, bake5.py (with ova.py, glyphs.py). 
- 2026-12-17: homepage wordmark is vector too. Hero videos re-rendered by the pipeline with no wordmark (posters too); two inline SVGs in index.html (`.wm-d` / `.wm-m`, picked by orientation like the video) carry the letters and the film's soft shadow. `assets/js/wordmark.js` colours them frame by frame from the pipeline's own colour timeline (champagne when the flowers are grey, white when in colour), synced with requestVideoFrameCallback. Videos and posters now load with `?v=2`.
- 2026-12-17: menu move is faster (`--dur` .6s, no start delay) and the colour drains to black and white during the shrink itself (still and wordmark crossfade over the same duration; reverse on close). Menu wordmark is white. The homepage wordmark now sits in a fixed `.wmbox` outside the hero, so it fades rather than shrinks.
- 2026-12-17: menu state is light, like the a-frame reference: white around the frame (homepage background and inner-page overlay), black icons, links and wordmark (plain black SVG, no oval or shadow), and a lighter, low-contrast black and white still (bake5: L*.5+100). Dashes keep their flower colours, without the glow.
- 2026-12-17: homepage film overlay (Liav picked soft focus from the mockups): `.soft` in index.html, a 4px backdrop blur masked to the edges (centre sharp) plus a very light vignette. The vector wordmark and the menu still sit above it, so neither is blurred.
- 2026-12-17: homepage tone closer to a-frame: `filter:brightness(.82) contrast(.88)` on the film (wordmark unaffected). New opening, as on a-frame: on load the wordmark alone fades in on black with a soft focus-pull (1.6s), then the film and icons fade up (`body.intro`, ends after ~1.9s once the film can play, max 4s, instantly with reduced motion; any click ends it).
- 2026-12-27: Menu on iPhone fixed: the wordmark shrinks to fit narrow screens (no clipped N), the links always start below AGENCY, and the flower colour layers were rebaked with tight edges (no glow) and lifted to the light still's tone.
- 2026-12-23: on phones and portrait screens the open menu shows all three flowers in colour (no hover there); desktop keeps colour on hover. Flower layers rebaked so the near-black blooms and dark flower centres are part of the colour layer instead of showing as grey patches.

- 2026-12-17: real photos from Tirosh's shoot (same session as the homepage film, Drive folder "TIROSH - Pro Shots") on Agency A-D and Contact, baked black and white with only the flowers in colour: agency-0955 (who we are), agency-1072 (what we do, statement in C), agency-0942 (press, wide), agency-1065 (draft D portrait), contact-0831 (on the phone, B's contact section and the Contact page). Old video-frame images removed. Bake script kept outside the repo (bake_photos.py: colour kept only inside a hand-set flower box). The old "Raw Edges" Brand Package in Drive is ignored; there is a new brand.

- 2026-12-22: Designers page, three directions with the six real names (Lee Petra Grebenau, Amarel Couture, Shira Amsallem, Ronalina, Daniel Elbaz, Noy Eliyahu), in the language of Agency draft A. `designers/` = A (names pass over one still picture of the dress rack, no designer images needed), `designers/b/` = a chapter per designer, `designers/c/` = one-screen index whose picture changes with the name. Styles in `assets/css/designers.css`, motion in `assets/js/designers.js`. B and C use crops of Tirosh's shoot as stand-ins, marked "image to come": the gowns in them are not attributed to any designer, so replace them with one real image per designer (3:4).
- 2026-12-22: Designers draft A (Liav): the title stays pinned under the header while scrolling, and the names are set in the menu's light sans (Jost, sentence case, smaller) so title and names read differently. Names fade out before they reach the title.
- 2026-12-22: fixed: on the Designers drafts the open menu covered only 74% of the screen, because `designers.css` styled a class named `open`, which the shared menu layer also uses. Renamed to `dhead`. Agency and Contact were not affected.
- 2026-12-22: fixed: on phones, the open menu on every inner page cut the first letter of the wordmark (`img{max-width:100%}` in site.css squeezed it). `.mlogo` now has `max-width:none`.
- 2026-12-22: Designers: Liav chose draft A. Drafts B and C, their stand-in photos and the switcher are removed (still in git history, PR #38). The photo now drifts gently out of focus as the page scrolls (`SOFT` in `assets/js/designers.js`); frame, title and names stay sharp.
- 2026-12-22: Contact page, three directions in the grey language of Agency and Designers, with a switcher. `contact/` = A (title over the photo of Tirosh on the phone, the form rises across it while the photo dims and softens), `contact/b/` = B (the form is a short letter with blanks, the flowers come into focus as it fills), `contact/c/` = C (photo and form side by side, colour comes into the bouquet as the form fills). Styles in `assets/css/contact.css`, behaviour in `assets/js/contact.js`. No field lines or boxes. English wording is draft, for Tirosh to confirm. The Web3Forms key is still missing: replace `YOUR_WEB3FORMS_ACCESS_KEY` in every Contact version that remains.
- 2026-12-22: Designers: the photo's edges also soften into the grey with the scroll (`EDGE` in `assets/js/designers.js`, lowered from .06 to .02 after Liav's review); crisp at the top of the page.
- 2026-12-22: Designers: softness has a ceiling (Liav's screenshot): blur and soft edges peak as the first name comes in (`PEAK`, about a third of a screen of scroll), at `SOFT` .003 and `EDGE` .0074, and hold while the other names pass. The fade at the end of the page is unchanged.
- 2026-12-23: homepage opening starts in colour (Liav): white wordmark on black, then the film fades up with coloured flowers and a white wordmark, and from there the colour drains and the wordmark turns champagne, continuing as before. The films are the same ones, rotated: desktop starts at the old 16.67 s (lossless), mobile at the old 1.77 s. `wordmark.js` colour timeline, the still picker in `menu.js` and the posters are shifted to match. Media at `?v=3`.
- 2026-12-23: Contact: Liav chose draft B, the letter. It is now `contact/`; drafts A and C, their photos and the switcher are removed (git history, PR #55), `contact/b/` and `contact/c/` redirect. The blanks are now soft champagne patches (strong while empty, quiet once filled, rose when something is missing), each on its own line, full width on phones. The browser's own "Please fill out this field" bubble is replaced by a line of our own. Web3Forms key still missing: replace `YOUR_WEB3FORMS_ACCESS_KEY` in `contact/index.html`.
- 2026-12-23: site editor for Tirosh (texts and photos only, agreed and priced with Tirosh): Pages CMS on the free plan, sign-in by email. Texts and photo choices of Agency, Designers and Contact moved to `_data/*.yml`, editable photos to `assets/photos/`; the pages are now Jekyll templates (`.nojekyll` removed) and render exactly as before. New photos on Designers show in black and white. Uploads are shrunk by a GitHub Action.
- 2026-12-23: `edit/`: demo of our own editor (Liav: Pages CMS still looks like GitHub). The real pages in a frame, click a text or photo to change it, one Publish button. The demo saves nothing. The templates mark editable parts with `data-e`, `data-photo`, `data-list`. Pages CMS stays the working editor until Liav decides.
- 2026-12-28: Designers on phones: the photo is about a third smaller (62% of the screen width, was 92%) and the first name is in view on opening. The softness peak now follows the first name's place on the photo (`PEAK`), so phones and desktop reach it at the same moment. Desktop looks the same.
- 2026-12-27: Contact: the SEND button is a solid coral block (`#C8472B`, from the bouquet), full width on phones, so it reads as a button. Rose stays the colour of a missing blank.
- 2026-12-29: Instagram is now https://www.instagram.com/tirosh_the_agent/ on every page (was titi_the_agent). Contact topics capitalised: Representation, Press, Collaboration, Something Else.
- 2026-12-29: Agency: the real copy from Liav's spec doc replaces every placeholder (Who I am, What we do, four services: Brand Direction, Sales & Business Development, Marketing & Visibility, Orders & Bride Care). The first title is now "Who I am" (was "Who we are"). Not in the doc, still our wording: the tagline, the short press lines, the Contact letter, the search descriptions.
- 2026-12-29: Fonts are served from the site (`assets/fonts/`, `assets/css/fonts.css`), no requests to Google any more. Accessibility fixes: a small pause / play button on the homepage film, which also starts paused when the device asks for reduced motion; Agency labels and footer, and the receding Designers names (`FAR` in `designers.js`), lightened just enough to read; an open menu keeps the keyboard out of the page behind it; the blank being typed in on Contact gets a champagne underline. Checked with axe-core and keyboard, not with a screen reader. No privacy or accessibility statement is live yet (drafts wait for Tirosh's details).
- 2026-12-29: accessibility button at the bottom left of every page (Liav, as on bonbontlv.co.il), our own, no outside service: text size, high contrast, simpler letters, underlined links, less motion (on by itself when the device asks for it), reset. `assets/js/access.js` (panel, remembers the choices in localStorage only after one is made) and `assets/css/access.css` (what each choice does). New text styles should be added to its lists. No analytics or paid ads planned (Liav), so no cookie popup.
- 2026-12-29: screen reader pass over the code, no visible change: main heading for screen readers on the homepage and Agency (`.vh` in `access.css`); opening the menu moves the keyboard into it and closing returns it to the button; Contact ties the error line to the blanks it is about, announces it, and keeps the keyboard's place while sending and after. Checked with axe-core, the browser's accessibility tree and keyboard; still not with a real screen reader.
- 2026-12-29: Designers: the photo's blur and soft edges now build slowly and evenly over the whole scroll, reaching the same maximum as before only at the end, as the photo starts to dissolve. Replaces the early ceiling of 2026-12-22. The blur is a still, softened copy under the crisp photo (`.soft`), and the scroll only cross-fades them, so phones do not redraw a blur on every frame.
- 2026-12-29: Designers: each name is now the designer's own logo, a white SVG in `assets/img/logos/` (sizes in `_data/logos.yml`, key = the name in lower case with dashes; no entry means the name shows as text). Amarel and Lee Petra Grebenau are their original vectors; Shira Amsallem, Noy Eliyahu and the Daniel Elbaz lettering are traced from the files Liav sent; Ronalina (source only 286px, last letter cut at the edge) and the Daniel Elbaz monogram were redrawn over the source. Names stay as real text for screen readers, for the editor and for the "simpler letters" choice.

- 2026-12-29: inner pages in colour (Liav chose "deep"): Agency `#742449`, Designers `#683415`, Contact `#414608`. Each page opens on the grey and turns smoothly into its colour (`assets/css/tones.css`, `--ground`; the browser bar follows in `assets/js/tone.js`). The switcher and the grey and bright versions are removed. Reduced motion: in colour from the start; high contrast: black. Opening the menu drains the colour to grey (.35 s) as the white comes in; closing it brings the colour back (.6 s).

- 2026-12-29: choosing a page in the menu no longer cuts (Liav's reference: a-frame, where the items rise and disappear). The links rise and fade one after another, picture and wordmark lift and fade with them, white turns to grey (0.63 s, `.menu-leave` in `menu.css`, `LEAVE` in `menu.js`), and the page fades in on that grey (`arrive` in `tones.css`). The back button brings the menu back whole. The bloom / focus / veil try-out was dropped (git history, PR #87).
- 2026-12-29: Designers: the dress-rack photo and its blur are gone (Liav), with its field in the editor and the file itself (in git history before this change). The page is the title, the logos and the page colour. The title opens higher, with the first logo in view under it, and logos away from the middle recede more (`FAR` in `designers.js`).
- 2026-12-30: shorter black opening on the homepage (Liav: it felt like a slow site). It ran 1.9 s by design and up to 4 s when the film was late; now 0.7 s, and the picture fades up on the poster (the film's first frame, preloaded) without waiting for the film. Menu stills load only once the film is running.

## In progress


- Own editor: waiting for Liav's yes. Then it needs a small free Cloudflare Worker (login, saving to the repo) under an account of Liav's, and a GitHub token limited to this repo.

- Pages CMS is connected and saving works (two test saves by Liav, 2026-12-23).

- Liav to pick an Agency direction (A, B or C); then it replaces `agency/` and the drafts are removed.
- Contact form: needs the destination email and a Web3Forms access key (see Open questions).

## Decisions

- 2026-12-16: Static site, plain HTML/CSS/JS, no build step. (2026-12-23: Jekyll build on GitHub Pages added for the editor.)
- 2026-12-16: Preview host is GitHub Pages from `main`. One branch per page or feature, merged on Liav's approval.
- 2026-12-16: motion rule: interface movement (scrolling, shrinking, expanding, fades) is smooth and modern. Only the hero film keeps its stepped, stop-motion colour.
- Design direction (from the design phase): minimal, black and white with hand-tinted flowers, stepped stop-motion transitions, Bodoni Moda wordmark, Montserrat small text, champagne #E6D5B8.
- The wordmark is burned into the hero videos for the colour sync. Keep the homepage as it is if other pages need a live HTML wordmark.
- Domain stays disconnected until Liav says so. Never touch MX records.

- 2026-12-16 (Liav's answers): menu pages are Contact, About/Services (agency), Press/Collabs, Designers. Menu is a full-screen overlay.
- 2026-12-16: Liav's standing rule during development: Claude merges its own PRs and sends the live link. Domain and DNS still off-limits.
- 2026-12-16: menu links use Jost Light (close to the reference's thin geometric sans); Montserrat stays for other small text.
- 2026-12-16 (update): menu has three items only: Agency, Designers, Contact. Direction is mainly a-frameagency.com. The black full-screen overlay was replaced; the Press page was removed.
- 2026-12-16: about 6 designers, names and maybe selected images. No page per designer. Layout of the Designers page still open.
- 2026-12-16: site is English only. No copy exists yet; Tirosh will supply it. Squarespace content is not copied.
- 2026-12-16: contact by a form that sends to email. Form service: Web3Forms (free tier, static-friendly, destination email stays hidden behind an access key).
- 2026-12-16: About links to LinkedIn https://www.linkedin.com/in/tiroshyellin/.
- 2026-12-16: favicon from the coloured flower; share image like the homepage.
- 2026-12-16: GitHub Pages is the working preview of the final site; the domain is connected later.

## Open questions

- Contact form: destination is agency@tiroshyellin.com (2026-12-16). Waiting on the Web3Forms access key. The inbox owner creates the access key at web3forms.com, then it replaces `YOUR_WEB3FORMS_ACCESS_KEY` in `contact/index.html`.
- Whether Press/Collabs returns, as a section of Agency or its own page.
- Tirosh to confirm the wording that is not in the doc: Agency tagline, Contact letter, search descriptions.
- When the domain is connected, update the absolute URLs in the Open Graph and canonical tags.

## Known issues

- Desktop video: a faint smear for about 0.25 s on photo 1 where the hand held the gerbera.
- 2026-12-22: Agency page decided: draft A is now the page at `agency/` (chapters, scroll-dimmed B&W photos, side flowers that come into focus with the scroll). Drafts A2, B, C, D removed; `agency/a/` redirects to `agency/`.
