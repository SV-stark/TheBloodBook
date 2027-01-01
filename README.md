# TheBloodBook

A Flow-inspired, local-first **M4B & MP3 audiobook player** powered by a tiny **Blood WebAssembly** binary (`docs/bloodbook.wasm`, **~49 KB**) and a zero-framework installable **Progressive Web App (PWA)** hosted directly from `/docs` (GitHub Pages ready).

> **Zero uploads. Zero backend. Zero tracking.**  
> Your audiobooks stay on your device or stream directly from your own CORS-enabled HTTP Range URL.

---

## Features

- **100% Local & Private**
  - Open local `.m4b` or `.mp3` files via file picker or drag-and-drop.
  - Audio streams via `URL.createObjectURL(file)` — never uploaded to any server.
  - Optionally caches books in the browser's **Origin Private File System (OPFS)** for full offline playback.
- **Blood WebAssembly Binary Parser (`src/bloodbook.blood`)**
  - `bb_parse_atom_header`: walks top-level MP4 boxes (`ftyp`, `moov`, `mdat`, 32-bit and 64-bit extended sizes).
  - `bb_parse_moov`: extracts `mvhd` duration (v0/v1), `ilst` metadata (`©nam`, `©ART`, `aART`, `©alb`, `©wrt`/`©nrt`, `©day`), `covr` cover art offset/MIME (`image/jpeg`, `image/png`), **Nero `chpl` chapters**, and **QuickTime `chap` / `text` / `sbtl` chapter tracks** (`tref` + `stts` + `stsc` + `stsz` + `stco`/`co64`).
  - `bb_decode_qt_text`: decodes UTF-8 and UTF-16 QuickTime chapter title samples from `mdat`.
  - `bb_parse_id3`: extracts MP3 ID3v2.3/2.4 metadata (`TIT2`, `TPE1`, `TALB`, `TYER`/`TDRC`) and embedded `APIC` cover art.
- **Resumable HTTP Range URLs**
  - Streams remote `.m4b` / `.mp3` files directly in `<audio>`.
  - Probes `206 Partial Content`, `ETag`, and CORS headers.
  - Parses metadata, cover art, and chapters via byte-range requests (reads only the `moov` atom + chapter samples instead of downloading the entire audiobook).
  - Pause/resume offline download into **OPFS** using `Range: bytes=<offset>-` and `If-Range: <etag>`.
- **Full-Screen Library Grid View**
  - Cover-art shelf with progress bars, source badges (`LOCAL` / `OPFS` / `URL`), live search (title/author), source filter pills, sort (`Recently Added`, `Title A–Z`, `Progress`), and per-book delete (cleans up IndexedDB + bookmarks + OPFS cache).
- **Audiobook Listening Experience**
  - Dual **book-wide** and **chapter-relative** progress scrubbers.
  - **Custom speed selector**: slider + numeric input (`0.50×`–`4.00×`, step `0.05×`, `preservesPitch = true`), `−`/`+` nudge buttons, quick presets (`0.75×`–`2.5×`), saved per book.
  - Filterable chapter list, timestamped **bookmarks & notes**, and portable **JSON backup export/import**.
  - **Sleep timer** (`15m`, `30m`, `45m`, `60m`, or **End of chapter**).
  - **Media Session API** for OS lock-screen / headset controls & cover art.
  - **Keyboard shortcuts**: `Space` (play/pause), `←` (−15s), `→` (+30s), `[` (previous chapter), `]` (next chapter).
- **Installable Offline PWA**
  - Zero external JS frameworks or CDN fonts.
  - Service Worker (`docs/sw.js`) caches the app shell with stale-while-revalidate while never intercepting cross-origin audio/Range requests.

---

## Architecture

```text
  Local File (File.slice) ──┐
  OPFS Offline Cache      ──┼──▶ JS Byte-Range Adapter ──▶ bloodbook.wasm (Blood)
  HTTP 206 Range URL      ──┘                                     │
                                                                  ▼
                                               <audio> + IndexedDB + MediaSession
```

- **State & metadata** live in IndexedDB (`thebloodbook-db`: `books` & `bookmarks` stores).
- **Audio binaries** live in OPFS (for offline listening) or stream directly via `ObjectURL` / HTTP Range.
- **Parsing** runs purely inside `docs/bloodbook.wasm` using `blood_alloc` / `blood_free` over Wasm linear memory.

---

## Project Layout

```text
package.blood            # Pure-std Blood manifest (declares Wasm @export symbols)
src/
  bloodbook.blood        # MP4/M4B (Nero chpl + QuickTime chap) & ID3v2 parser
  bloodbook_tests.blood  # Unit tests
docs/                    # GitHub Pages root (landing page + live PWA)
  index.html             # Fast-loading landing page
  player.html            # Full audiobook player PWA
  bloodbook.wasm         # Compiled Blood WebAssembly (~49 KB)
  app.js                 # Thin JS host shim (byte ranges, OPFS, IndexedDB, UI)
  styles.css             # Dark-editorial CSS (zero frameworks)
  sw.js                  # Offline Service Worker
  manifest.webmanifest   # PWA manifest
  icon.svg               # App icon
build.ps1                # Run Blood tests + rebuild docs/bloodbook.wasm
LICENSE                  # MIT License
README.md
```

---

## Requirements & Local Development

- [Blood](https://github.com/anomalyco/blood) toolchain (tested with `blood 0.0.30`) to modify/rebuild the Wasm parser.
- Any static HTTP server to run `/docs` locally (required for WebAssembly & Service Workers; `file://` will not work).

```powershell
# Run Blood unit tests and rebuild docs/bloodbook.wasm
.\build.ps1

# Serve /docs locally
python -m http.server 8080 -d docs
```

Then open:
- Landing page: `http://localhost:8080/`
- Player PWA: `http://localhost:8080/player.html`

You can also pre-load a URL via query parameter:
`http://localhost:8080/player.html?url=https%3A%2F%2Fexample.com%2Fbook.m4b`

---

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/docs`
4. Save — both the landing page and the installable PWA player will be live with zero CI build step.

---

## URL Hosting Requirements (CORS & Range)

For a remote `.m4b` or `.mp3` URL to support client-side chapter parsing and resumable OPFS downloads, the server must:
1. Respond with **`206 Partial Content`** to `Range: bytes=...` requests (`Accept-Ranges: bytes`).
2. Send CORS headers:
   - `Access-Control-Allow-Origin: *` (or your origin)
   - `Access-Control-Allow-Headers: Range, Content-Type, If-None-Match, If-Range`
   - `Access-Control-Expose-Headers: Content-Length, Content-Range, Content-Disposition, ETag, Accept-Ranges`
3. Provide a stable `ETag` (recommended) so interrupted OPFS downloads safely verify the file before appending.

---

## Limitations

- **DRM-free files only:** Standard `.m4b` and `.mp3` work; encrypted formats (e.g., Audible `.aax`) are not supported.
- **Browser storage quotas:** OPFS handles large files well on desktop Chromium/Firefox; iOS Safari is stricter about evicting cached site storage unless installed to the Home Screen.
- **Non-CORS URLs:** Can still play via plain `<audio src="...">`, but browser security blocks `fetch()` Range chapter parsing and offline OPFS caching.

---

## License

Released under the [MIT License](./LICENSE).
