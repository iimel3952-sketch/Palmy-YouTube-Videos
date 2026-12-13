# Palmy YouTube Videos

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
