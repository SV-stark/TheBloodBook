<div align="center">
  <img src="docs/icon.svg" alt="TheBloodBook logo" width="84" height="84">
  <h1>TheBloodBook</h1>
  <p><strong>A privacy-first, offline-capable M4B &amp; MP3 audiobook player powered by Blood WebAssembly.</strong></p>
  <p>
    <a href="https://sv-stark.github.io/TheBloodBook/">Live Site</a> ·
    <a href="https://sv-stark.github.io/TheBloodBook/player.html">Launch Player</a> ·
    <a href="#features">Features</a> ·
    <a href="#architecture">Architecture</a> ·
    <a href="#development">Development</a>
  </p>
  <p>
    <a href="https://github.com/SV-stark/TheBloodBook/actions/workflows/check.yml"><img src="https://github.com/SV-stark/TheBloodBook/actions/workflows/check.yml/badge.svg" alt="Check PWA &amp; Wasm"></a>
    <a href="https://github.com/SV-stark/TheBloodBook/actions/workflows/pages.yml"><img src="https://github.com/SV-stark/TheBloodBook/actions/workflows/pages.yml/badge.svg" alt="Deploy GitHub Pages"></a>
    <img src="https://img.shields.io/badge/wasm_core-~62_KB-e85d4a" alt="Wasm core size">
    <img src="https://img.shields.io/badge/PWA-offline_ready-38b87c" alt="PWA offline ready">
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
  </p>
</div>

---

TheBloodBook runs entirely inside your browser with **zero server uploads, zero backend dependencies, and zero tracking**. Inspired by local-first readers like [Flow](https://www.flowoss.com/), it pairs a **~62 KB Blood WebAssembly** parser with a zero-framework Progressive Web App hosted directly from `/docs`.

## Features

- **Local-First & Private** — Open local `.m4b`, `.mp3`, or `.zip` archives via drag-and-drop or file picker, or link a folder directly without copying on Chromium desktop (`showDirectoryPicker`). Audio never leaves your device.
- **Full Chapter, Metadata & Lyrics Parsing (in Blood Wasm)** — Parses MP4/M4B (`mvhd`, `ilst`, `covr`), **Nero `chpl` chapters**, **QuickTime `chap` / `text` / `sbtl` chapter tracks**, MP3 **ID3v2.3/2.4** tags (`TIT2`, `TPE1`, `TALB`, `TYER`/`TDRC`, `APIC`, **`CHAP`**, **`SYLT`/`USLT`**), and **Xing / Info / VBRI / CBR MP3 durations**.
- **YouTube Music-Style Live Transcript & EPUB Immersion Reading** — Tap the cover art to toggle auto-scrolling synced text from inbuilt MP3 `SYLT`/`USLT` frames or attached **`.srt` / `.vtt` / `.lrc` / `.epub`** files. Supports exact **EPUB3 Media Overlays (`.smil`)**, **3-tier per-chapter speech-aware sync** (words, digits, punctuation, headings, and scene-break pauses), **custom chapter mapping** with sequential auto-fill, and **live tap-to-recalibrate (`◎ Re-sync`)**.
- **Free-Flow Reader Mode** — Full-screen distraction-free reading with **Dark / AMOLED / Sepia / Paper** themes, **in-book full-text search** (`↑`/`↓` match navigation), **Screen Wake Lock**, font sizing, saved scroll position, **one-tap quote highlights** into Bookmarks, and a sticky **bottom mini play/pause ribbon**.
- **Multi-File MP3 & ZIP Audiobooks** — Drop multiple `.mp3` files to auto-group them (natural sort) with per-book OPFS folders, or open local/remote **`.zip`** archives (zero-dependency EOCD tail parsing + `STORE` / native `DecompressionStream('deflate-raw')`) and **`.m3u`/`.m3u8`** playlists.
- **Resumable HTTP Range URLs** — Paste any CORS-enabled `206 Partial Content` URL (`.m4b`, `.mp3`, or `.zip`) to stream or lazily fetch one track at a time, parse `moov`/ZIP headers via byte ranges (with **concurrency-6 parallel QuickTime chapter fetching**), and pause/resume offline caching into **OPFS** using `Range` + `If-Range` (`ETag`).
- **Library Grid, Collections & Metadata Editor** — Opens directly to the **Library Grid** when launched as an installed PWA. Includes a **Continue Listening** shelf, daily **streak / total hours / finished** stats, dynamic **Series/Tag shelves**, live search, source filters, sorting, one-click delete, and a **metadata & custom cover art editor** (`✎`).
- **Audio FX & Precision Playback** — Dual book-wide and chapter/track scrubbers, custom speed popover (`0.50×`–`4.00×`, `0.05×` step, `preservesPitch = true`), **Smart Auto-Rewind** (3–8s after pause ≥1m), **Voice Boost** (compressor + vocal gain), **Skip Silence**, `−15s` / `+30s` skip, sleep timer (fixed or end of chapter/track), keyboard shortcuts, and **Media Session API**.
- **Bookmarks, Backups & Opt-in Sync** — Save timestamped notes and quote highlights, export/import portable JSON backups, or connect your own **Dropbox (OAuth 2.0 PKCE)** or **Google Drive (`drive.appdata`)** credentials with merge summaries and opt-in **auto-sync on pause**.
- **Adaptive Multi-Device PWA** — Responsive layout tailored for desktop, tablet, and Android phones with stale-while-revalidate Service Worker caching and `navigator.storage.persist()`.

### Device-Adaptive Layout

| Platform | Experience |
| :--- | :--- |
| **Desktop (`> 1024px`)** | 3-pane workspace (Library, Now Playing, Chapters/Bookmarks), drag-and-drop, hover actions, keyboard shortcuts (`Space`, `←`, `→`, `[`, `]`). |
| **Tablet (`681px–1024px`)** | 2-pane split (Now Playing + Chapters/Bookmarks) with slide-over Library drawer. |
| **Android Phone (`≤ 680px`)** | Compact single-column stage, thumb-friendly bottom navigation (**Player**, **Library**, **Chapters**, **Notes**), enlarged touch targets, safe-area insets, and hardware Back-button overlay handling. |

---

## Architecture

One unified byte-range adapter feeds local files, cached OPFS files, and remote HTTP Range URLs into the same Blood WebAssembly core:

```text
  Local File (File.slice) ──┐
  OPFS Offline Cache      ──┼──▶ JS Byte-Range Adapter ──▶ bloodbook.wasm (Blood)
  HTTP 206 Range URL      ──┘                                     │
                                                                  ▼
                                             <audio> + IndexedDB + MediaSession
```

### WebAssembly Exports (`src/bloodbook.blood`)

| Export | Purpose |
| :--- | :--- |
| `bb_parse_atom_header` | Reads 32-bit and 64-bit extended MP4 box headers (`type`, `size`, `header_len`). |
| `bb_parse_moov` | Parses `mvhd`, `ilst` tags, `covr` cover art slice, Nero `chpl` chapters, and QuickTime `chap` sample ranges (`chap_track`). |
| `bb_decode_qt_text` | Decodes UTF-8 and UTF-16 QuickTime chapter title samples from `mdat`. |
| `bb_parse_id3` | Parses MP3 ID3v2.3/2.4 metadata frames, `CHAP` chapters (sorted), `SYLT`/`USLT` lyrics, and embedded `APIC` artwork slices. |
| `bb_parse_mp3_duration` | Computes MP3 duration (ms) from Xing/Info VBR, VBRI, or CBR headers without decoding audio. |

Memory is transferred across the boundary via `blood_alloc` / `blood_free` on Wasm linear memory.

---

## Project Structure

```text
.github/workflows/
  check.yml              # CI validation (PWA assets, JS syntax, WebAssembly.validate)
  pages.yml              # Automated GitHub Pages deployment from ./docs
package.blood            # Pure-std Blood package manifest & exported symbol allowlist
src/
  bloodbook.blood        # MP4/M4B & ID3v2 binary parser
  bloodbook_tests.blood  # Unit test suite
docs/                    # GitHub Pages root (landing page + installable PWA)
  index.html             # Landing page
  player.html            # Web audiobook player
  app.js                 # Host shim (byte ranges, OPFS, IndexedDB, Media Session, UI)
  styles.css             # Responsive dark-editorial stylesheet (zero frameworks)
  bloodbook.wasm         # Compiled Blood WebAssembly (~62 KB)
  sw.js                  # Offline Service Worker (stale-while-revalidate)
  manifest.webmanifest   # Web App Manifest
  icon.svg               # Vector app icon
build.ps1                # Run Blood tests and rebuild docs/bloodbook.wasm
LICENSE                  # MIT License
README.md
```

---

## Development

### Prerequisites
- [Blood](https://github.com/anomalyco/blood) toolchain (built and verified with `blood 0.0.30`) to edit or recompile the parser.
- Any static HTTP server to serve `/docs` locally (required for WebAssembly and Service Workers).

### Build & Run Locally

```powershell
# Run Blood unit tests and rebuild docs/bloodbook.wasm
.\build.ps1

# Serve /docs locally
python -m http.server 8080 -d docs
```

Open:
- **Landing Page:** `http://localhost:8080/`
- **Player PWA:** `http://localhost:8080/player.html`

You can also open a remote audiobook directly via query parameter:

```text
http://localhost:8080/player.html?url=https%3A%2F%2Fexample.com%2Fbook.m4b
```

---

## Deployment (GitHub Pages)

This repository deploys `./docs` automatically via [`.github/workflows/pages.yml`](.github/workflows/pages.yml) on every push to `main`.

To enable it on a fork:
1. Open **Settings → Pages**.
2. Set **Build and deployment → Source** to **GitHub Actions**.
3. Push to `main` (or trigger **Deploy GitHub Pages** manually from the **Actions** tab).

---

## Hosting Requirements for Remote URLs

To support client-side chapter parsing and resumable OPFS offline downloads, remote hosts must:

1. Support byte-range requests (`Accept-Ranges: bytes`, returning **`206 Partial Content`**).
2. Return CORS headers:
   ```http
   Access-Control-Allow-Origin: *
   Access-Control-Allow-Headers: Range, Content-Type, If-None-Match, If-Range
   Access-Control-Expose-Headers: Content-Length, Content-Range, Content-Disposition, ETag, Accept-Ranges
   ```
3. Provide a stable `ETag` (recommended) so interrupted OPFS downloads can safely validate file integrity before resuming.

> Servers without CORS headers can still stream via plain `<audio src="...">`, but browser security blocks byte-range chapter parsing and offline OPFS caching.

---

## Limitations

- **DRM-free files only:** Standard `.m4b`, `.mp3`, and 32-bit `.zip` archives are supported; encrypted formats (e.g., Audible `.aax`) and ZIP64 (>4 GB) are not supported yet.
- **CarPlay & Android Auto:** Audio playback, track metadata, cover art, and steering-wheel controls work over Bluetooth/USB via Media Session API. Full browsable in-dash app templates are restricted by Apple and Google to native apps.
- **Browser storage limits:** OPFS handles large audiobooks well on desktop Chromium/Firefox and Android Chrome (with `storage.persist()`). iOS Safari may evict cached site storage unless installed to the Home Screen.
- **QuickTime chapter fetches:** Nero `chpl` chapters require zero extra requests after loading `moov`. QuickTime `chap` tracks fetch chapter titles from `mdat` in parallel (concurrency 6).

---

## License

Licensed under the [MIT License](LICENSE).
