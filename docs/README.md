# Palmy YouTube Videos

![Pickup trucks](../assets/truck-photo.jpg)

![Truck edit](../assets/truck-edit.gif)

*Pickup trucks and a truck edit from Palmy.*

Videos + Shorts website for Palmy — video page, Shorts page, folders,
upload preparation, and a backend. Full multi-page website, mobile + desktop.

- Repo: https://github.com/iimel3952-sketch/Palmy-YouTube-Videos
- GitHub Pages (once the workflow runs): https://iimel3952-sketch.github.io/Palmy-YouTube-Videos/

## Pages

- `index.html` — home: latest videos + Shorts
- `pages/videos.html` — all videos, search + folder filter
- `pages/shorts.html` — all Shorts, search + folder filter
- `pages/watch.html?id=VIDEO_ID` — watch page (YouTube embed)
- `pages/folders.html` — folders
- `pages/upload.html` — prepare an upload: paste a YouTube link, get the
  entry JSON, copy/download it, or save it through the backend

## Folders

- `data/videos.json` — channels, folders, and every video/Short entry
- `videos/`, `shorts/`, `thumbnails/`, `uploads/` — media prep folders
- `backend/` — Node backend (see `backend/README.md`)
- `css/`, `js/`, `pages/` — site code

## CSS files (7)

- `css/tokens.css` — colors, radius, focus ring, scrollbar
- `css/styles.css` — base layout, nav, cards, buttons, forms
- `css/components.css` — card hover/badge, favorite star, toolbar, toast, back-to-top
- `css/theme.css` — light theme
- `css/forms.css` — Upload page form states (upload page only)
- `css/player.css` — Watch page player + related (watch page only)
- `css/responsive.css` — phone layout, reduced motion, print

## JS files (10)

- `js/app.js` — loads `data/videos.json`, renders home/lists/folders/watch
- `js/toast.js` — toast messages
- `js/theme.js` — dark/light toggle in the nav (saved on the device)
- `js/ui.js` — back-to-top button, footer year
- `js/favorites.js` — star a video/Short, saved on the device
- `js/search.js` — sort, favorites-only filter, result count (videos + Shorts pages)
- `js/share.js` — share / copy links (watch page)
- `js/related.js` — tags + more to watch (watch page)
- `js/upload.js` — build the entry JSON on the Upload page
- `js/upload-tools.js` — title/description character counts, field checks (upload page)

## Add a video or Short

1. Open the Upload page, paste the YouTube link, fill in title/folder/tags.
2. Copy the entry into `data/videos.json` (or run the backend and use
   "Save via backend", which writes the file for you).
3. Push — GitHub Pages redeploys automatically.

Seeded with the 3 live Truck Hour Ram 1500 videos. Shorts start empty —
add the first one on the Upload page. No fake videos.

## Backend

```bash
node backend/server.js   # http://localhost:8080
```

API: `/api/health`, `/api/videos`, `/api/shorts`, `/api/folders`,
`POST /api/videos`, `POST /api/upload/prepare`.

## GitHub Pages

`.github/workflows/pages.yml` deploys the static site on every push to
`main`. If Pages is not on yet: repo Settings → Pages → Source:
"GitHub Actions". Pages is static only — the backend runs on a Node host,
and real YouTube uploads happen in YouTube Studio signed in as the channel.

## Channels

- Gabe Farrell Productions — https://youtube.com/@gabefarrellproductions
- Truck Hour — https://www.youtube.com/@TruckHour
- Palmy Flask — https://www.youtube.com/@JacksonAll-l5o

## Website

Live site: https://iimel3952-sketch.github.io/Palmy-YouTube-Videos/

This is a full multi-page website, not a landing page. Home, Videos,
Shorts, Folders, Watch and Upload are separate pages, and the layout
adapts to phone and desktop in one responsive site.

### Home page

- Galaxy-gradient hero with counts of videos, Shorts and folders
- Channel cards: Gabe Farrell Productions, Truck Hour, Palmy Flask
- Latest videos grid with real players / YouTube embeds
- Shorts grid
- Dark/light theme toggle, favorites, back-to-top

### Videos and Shorts pages

- Search by title and tags
- Folder filter
- Sort options and favorites-only filter
- Result count so you know how many matched
- Star any video or Short; favorites save on your device

### Watch page

- YouTube embed for channel videos, local player for repo files
- Share / copy link
- Tags and related videos
- Open the original on YouTube

### Upload page

- Paste a YouTube link, fill title/folder/tags/description
- Character counts and field checks while you type
- Copy or download the entry JSON, or save through the backend

## Markdown files in this repo

- `README.md` — this file
- `LICENSE.md` — license
- `FEATURES.md` — every feature, page by page
- `PRIVACY.md` — what the site does and does not collect
- `TERMS.md` — channel ownership and AI-label rules
- `CHANGELOG.md` — dated changes
- `CONTRIBUTING.md` — how to add a real video correctly
- `SECURITY.md` — secrets stay server-side, never in the repo
- `SUPPORT.md` — where to get help
- `ROADMAP.md` — what is planned next
- `docs/UPLOAD-GUIDE.md` — step-by-step upload prep
- `docs/FOLDERS.md` — what every folder is for
- `docs/CHANNELS.md` — the three channels and their rules
- `backend/README.md` — backend API guide
- `videos/README.md`, `shorts/README.md`, `thumbnails/README.md`,
  `uploads/README.md` — media folder guides

## Rules this site follows

- Real videos only. No fake entries, no invented links or counts.
- AI-made edits are labeled AI-made, never presented as real footage.
- Other creators' videos are never claimed as Gabe Farrell Productions'.
- Every button and link works; no static demo buttons.
- Secrets never go in the repo or the browser; they stay on the server.

## Run it locally

```bash
cd Palmy-YouTube-Videos
python3 -m http.server 8000
# open http://localhost:8000
```

Backend (optional):

```bash
node backend/server.js   # http://localhost:8080
```

## Project structure

```text
index.html          home
404.html            not-found page
pages/              videos, shorts, folders, watch, upload
css/                7 stylesheets
js/                 10 scripts
data/videos.json    channels, folders, every entry
videos/             long-form files
shorts/             Shorts files
thumbnails/         poster images
uploads/            waiting files
backend/            Node API
docs/               guides
*.md                readme, license, features, privacy, terms, more
```
