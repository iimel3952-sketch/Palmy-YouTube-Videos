# Backend

Zero-dependency Node 18+ server. It serves the website and a JSON API, and
saves new video/Short entries into `../data/videos.json`.

```bash
node backend/server.js
# open http://localhost:8080
```

## API

- `GET /api/health` — counts
- `GET /api/videos` — videos only
- `GET /api/shorts` — Shorts only
- `GET /api/folders` — folders
- `POST /api/videos` — add/update an entry `{url|youtubeId, title, type, channel, folder, description, tags}`
- `POST /api/upload/prepare` — validate an entry and return the upload checklist (does not upload to YouTube)

GitHub Pages is static hosting, so the backend does not run there — Pages
serves the site, and this backend runs anywhere you host Node. Real YouTube
uploads happen in YouTube Studio signed in as the channel; the Upload page
and `/api/upload/prepare` get everything ready for that.
