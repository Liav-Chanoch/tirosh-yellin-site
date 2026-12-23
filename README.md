# Tirosh Yellin Agency

Static website: plain HTML, CSS and JS. GitHub Pages builds it with Jekyll, only to put the editable texts and photos into the pages.

## Editing texts and photos

The site owner edits at https://app.pagescms.org (Pages CMS, free plan), signing in with an invited email address; no GitHub account needed. A save is a commit to `main`, live within a minute or two.

- `_data/agency.yml`, `_data/designers.yml`, `_data/contact.yml`: every editable text and photo choice. Change words here, not in the page templates.
- `assets/photos/`: photos the owner can replace. `.github/workflows/photos.yml` shrinks new uploads to 1600px and strips metadata.
- `.pages.yml`: what the editor shows. A new field goes here, in `_data/` and in the page template.
- Not editable there: homepage film, menu, contact links, layout.

## Files

- `index.html`: homepage (full-screen looping hero video, menu and Instagram icons)
- `hero-desktop.mp4` / `hero-mobile.mp4`: background videos, chosen by screen orientation
- `poster-desktop.jpg` / `poster-mobile.jpg`: still frames shown while a video loads
- `agency/`, `designers/`, `contact/`: inner pages (each an `index.html`)
- `assets/css/site.css`: inner-page design system (type, colours, layouts)
- `assets/css/menu.css` + `assets/js/menu.js`: a-frame style menu (hero shrinks into a frame, links beside it), used on every page. Menu items live in `menu.js`.
- `assets/img/`: share image, About portrait, icons
- `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`: tab and home-screen icons
- `STATUS.md`: living project status (done, in progress, decisions, open questions)

## Run it locally

The inner pages are templates, so run Jekyll (Ruby needed) and open the address it prints:

```sh
gem install github-pages webrick
jekyll serve
```

Open the page through the server, not by double-clicking `index.html`: some browsers will not autoplay video from `file://`.

To check the phone version, open the browser dev tools and switch to a portrait device size. The page swaps to `hero-mobile.mp4` when the window is taller than it is wide.

## Preview

GitHub Pages publishes `main`: https://liav-chanoch.github.io/tirosh-yellin-site/

Setup (once): Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.

## Workflow

1. One branch per page or feature, for example `page/designers` or `feature/menu-overlay`.
2. Check it locally, then open a pull request into `main`.
3. Liav reviews. On approval the branch is merged and the Pages preview updates within a minute or two.

Keep every asset web-sized. The two hero videos together are about 5 MB.

## Domain

Not connected yet, on purpose. Do not touch DNS or MX records until Liav says so.

## Caching

GitHub Pages lets browsers cache files for 10 minutes. Every page loads CSS and JS with a `?v=` stamp; bump it in all HTML files when CSS or JS changes, so visitors get the new version at once.
