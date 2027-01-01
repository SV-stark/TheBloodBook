<div align="center">
  <img src="docs/icon.svg" alt="TheBloodBook logo" width="88" height="88">
  <h1>TheBloodBook</h1>
  <p><strong>A zero-backend, local-first M4B/MP3 audiobook player &amp; EPUB Immersion Reader powered by pure Blood WebAssembly.</strong></p>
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
    <img src="https://img.shields.io/badge/core-Blood_WebAssembly-e85d4a" alt="Blood WebAssembly core">
    <img src="https://img.shields.io/badge/PWA-offline_ready-38b87c" alt="PWA offline ready">
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
  </p>
</div>

---

**TheBloodBook** runs **100% inside your browser** with **zero server uploads, zero backend, and zero tracking**. Inspired by local-first readers like [Flow](https://www.flowoss.com/), it unifies a **pure-Blood WebAssembly binary engine** (`M4B` + `MP3` + `ZIP` + `EPUB`) with a zero-framework, installable Progressive Web App hosted directly from `/docs`.

---

## Why It's Different

- **One pure-Blood Wasm core for everything:** Parses MP4/M4B containers, Nero `chpl` chapters, QuickTime `chap`/`text`/`sbtl` tracks, MP3 ID3v2.3/2.4 metadata/chapters/lyrics, Xing/Info/VBRI/CBR durations, **and** pure-Blood `epub` containers (`container.xml`, OPF metadata, spine, SMIL) — zero external JS parsing libraries.
- **No gigabyte uploads:** Local files stream via `ObjectURL` or zero-copy Chromium folder handles (`showDirectoryPicker`). Remote books stream over **HTTP `206` Range** requests, parsing only the `moov` / ZIP headers and caching optionally into **OPFS**.
- **Built for both listening *and* reading:** YouTube Music-style live synced transcripts, companion **`.epub` Immersion Reading** with speech-aware chapter timing + live tap-to-recalibrate, and a distraction-free **Free-Flow Reader** with a sticky bottom mini player ribbon.

---

## Features

### Formats & Sources
- **Local `.m4b` / `.m4a` / `.mp3`** — File picker or drag-and-drop; streams locally with optional **OPFS** offline caching.
- **Multi-file MP3 audiobooks** — Select/drop 2+ `.mp3` files to auto-group them (natural sort) into one book with per-book OPFS folders, global scrubbing, and **gapless next-track preloading**.
- **Local & remote `.zip` archives** — Zero-dependency EOCD tail parsing (`STORE` + native `DecompressionStream('deflate-raw')`). Remote `.zip` URLs list all tracks from the tail 64 KB and lazily fetch **one track at a time** into OPFS.
- **Remote `.m3u` / `.m3u8` playlists** — Supports `#EXTINF` titles and relative URLs.
- **Resumable HTTP Range URLs** — Probes `206 Partial Content`, `ETag`, and CORS; fetches QuickTime `chap` titles in **parallel (concurrency 6)**; supports pause/resume OPFS downloads with `If-Range` and **Replace Stream URL** (`✎`) when signed links expire (preserving progress, chapters, notes, and matching partial caches!).
- **Zero-Copy Desktop Folder Mode** — On Chromium desktop (`showDirectoryPicker`), link local audiobook folders directly without copying into browser storage.
- **OS File Handlers** — Installed desktop PWAs register `file_handlers` so you can right-click **Open with TheBloodBook** on `.m4b`, `.mp3`, `.zip`, and `.epub` files in Explorer/Finder.

### Live Transcript & EPUB Immersion Reading
- **YouTube Music-style Live View** — Tap the cover art to toggle smooth auto-scrolling synced text from:
  - Inbuilt MP3 **`SYLT`** (synchronized) / **`USLT`** (unsynchronized) lyrics
  - Attached **`.srt`**, **`.vtt`**, and **`.lrc`** files
  - Companion **`.epub`** books (parsed by Blood's pure `epub` package!)
- **3 Sync Modes for EPUBs:**
  1. **EPUB3 Media Overlays (`.smil`)** — Exact sentence-level timestamps.
  2. **3-tier per-chapter speech-aware sync** — Matches chapters via normalized titles / sequential order, weights paragraphs by words + digits + punctuation + heading cadence + scene-break pauses, and resets drift to **0 ms** every chapter.
  3. **Custom Chapter Mapping + Live Tap-to-Re-sync (`◎ Re-sync`)** — Force any audio chapter to an EPUB chapter (auto-fills all following chapters in sequence), or tap the line you actually hear to re-calibrate the rest of that chapter on the fly.
- **Free-Flow Reader Mode** — Full-screen, non-locked reading with **Dark / AMOLED / Sepia / Paper** themes, **Sans / Serif / Mono** fonts, **Narrow / Medium / Wide** column width, font sizing (`A−`/`A+`), **in-book full-text search** (`↑`/`↓`), **Screen Wake Lock**, remembered scroll position, **one-tap quote highlights** to Bookmarks, and a sticky **bottom mini play/pause ribbon**.

### Listening, Library & Sync
- **Library Grid View (default launch for installed PWAs)** — Cover-art shelf with **Continue Listening** row, daily **Listened Hours / Streak / Finished** stats, dynamic **Series/Tag shelves**, live search, source filters (`All`, `OPFS Offline`, `URL`, `Local`, `Finished`), sorting, and **Edit Book (`✎`)** metadata + custom cover image uploader.
- **Audio FX & Precision Controls** — Dual book-wide and chapter/track scrubbers, **custom speed popover** (`0.50×`–`4.00×`, `0.05×` step, `preservesPitch = true`), **custom skip intervals** (`±10s`, `−15s/+30s`, `±30s`, `−30s/+60s`), **Smart Auto-Rewind** (3–8s after pause ≥1m), **Voice Boost** (compressor + vocal gain), **Skip Silence**, sleep timer (fixed or end of chapter/track), **Accent Color Themes** (`Crimson`, `Amber`, `Emerald`, `Ocean`, `Violet`), keyboard shortcuts (`Space`, `←`, `→`, `[`, `]`), and **Media Session API**.
- **Bookmarks, Backups & Opt-in Cloud Sync** — Timestamped notes & highlights, portable JSON export/import, and optional client-only **Dropbox (OAuth 2.0 PKCE)** or **Google Drive (`drive.appdata`)** JSON state sync with merge summary and **auto-sync on pause**.

### Tailored Multi-Device PWA

| Device | Layout & Optimizations |
| :--- | :--- |
| **Desktop (`> 1024px`)** | 3-pane workspace, drag-and-drop, hover controls, keyboard shortcuts, zero-copy folder picker, OS file handlers. |
| **Tablet (`681px–1024px`, Android & iPad)** | 2-pane split (Player + Chapters/Bookmarks), slide-over Library drawer, 3-column Library Grid, safe-area insets. |
| **Phone (`≤ 680px`, iPhone & Android)** | Compact stage, thumb-friendly bottom nav (**Player / Library / Chapters / Notes**), 2-column Library Grid, enlarged touch targets, Android Back-button handling, iOS `16px` input floor (no auto-zoom), Dynamic Island / home bar safe areas. |

---

## Architecture

```text
  Local File (File.slice) ──┐
  Zero-Copy Folder Handle ──┤
  OPFS Offline Cache      ──┼──▶ JS Byte-Range Adapter ──▶ bloodbook.wasm (Blood + pkg/epub)
  HTTP 206 Range / ZIP    ──┘                                       │
                                                                    ▼
                                               <audio> + Web Audio FX + IndexedDB + MediaSession
```

### WebAssembly Exports (`src/bloodbook.blood`)

| Export | Responsibility |
| :--- | :--- |
| `bb_parse_atom_header` | Reads 32-bit and 64-bit extended MP4 box headers (`type`, `size`, `header_len`). |
| `bb_parse_moov` | Parses `mvhd`, `ilst` tags, `covr` artwork slice, Nero `chpl` chapters, and QuickTime `chap` sample ranges (`chap_track`). |
| `bb_decode_qt_text` | Decodes UTF-8 and UTF-16 QuickTime chapter title samples from `mdat`. |
| `bb_parse_id3` | Parses MP3 ID3v2.3/2.4 metadata, sorted `CHAP` chapters, `SYLT`/`USLT` lyrics, and `APIC` cover art. |
| `bb_parse_mp3_duration` | Computes MP3 duration (ms) from Xing/Info VBR, VBRI, or CBR headers without audio decoding. |
| `bb_parse_epub` | Parses EPUB containers, OPF metadata, spine XHTML chapters, and SMIL overlays via the pure-Blood `epub` package. |

---

## Project Layout

```text
.github/workflows/
  check.yml              # CI validation (PWA assets, JS syntax, Wasm smoke tests)
  pages.yml              # Automated GitHub Pages deployment from ./docs
package.blood            # Blood manifest (deps: epub, exported @export allowlist)
src/
  bloodbook.blood        # MP4/M4B, ID3v2, MP3 duration & EPUB Wasm API
  bloodbook_tests.blood  # Blood unit test suite
docs/                    # GitHub Pages root (landing page + live installable PWA)
  index.html             # Fast-loading landing page
  player.html            # Full audiobook & Immersion Reader PWA
  app.js                 # Host shim (byte ranges, OPFS, IndexedDB, Audio FX, Sync, UI)
  styles.css             # Responsive multi-theme stylesheet (zero frameworks)
  bloodbook.wasm         # Compiled Blood WebAssembly binary
  sw.js                  # Offline Service Worker (stale-while-revalidate)
  manifest.webmanifest   # PWA manifest (start_url + file_handlers)
  icon.svg               # Vector app icon
build.ps1                # Run Blood tests and rebuild docs/bloodbook.wasm
LICENSE                  # MIT License
README.md
```

---

## Development

### Prerequisites
- [Blood](https://github.com/anomalyco/blood) toolchain (`blood 0.0.30+`) to modify/rebuild `docs/bloodbook.wasm`.
- Any static HTTP server to serve `/docs` locally (required for WebAssembly & Service Workers).

```powershell
# Run Blood unit tests & rebuild docs/bloodbook.wasm
.\build.ps1

# Serve /docs locally
python -m http.server 8080 -d docs
```

Open:
- **Landing Page:** `http://localhost:8080/`
- **Player PWA:** `http://localhost:8080/player.html`
- **Direct URL launch:** `http://localhost:8080/player.html?url=https%3A%2F%2Fexample.com%2Fbook.m4b`

### GitHub Pages Deployment
Push to `main` — [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys `./docs` automatically. On forks, set **Settings → Pages → Source: `GitHub Actions`**.

---

## Remote URL Requirements

For client-side chapter parsing, remote ZIP browsing, and resumable OPFS caching, the host must return:
- **`206 Partial Content`** with `Accept-Ranges: bytes`
- **CORS headers:**
  ```http
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Headers: Range, Content-Type, If-None-Match, If-Range
  Access-Control-Expose-Headers: Content-Length, Content-Range, Content-Disposition, ETag, Accept-Ranges
  ```
- A stable **`ETag`** (recommended) so interrupted downloads safely resume via `If-Range`.

---

## Limitations

- **DRM-free media only:** Encrypted formats (e.g., Audible `.aax`) are not supported.
- **ZIP64 (>4 GB):** Standard 32-bit ZIP archives are supported; ZIP64 is not yet supported.
- **CarPlay & Android Auto:** Audio, metadata, cover art, and steering-wheel controls work over Bluetooth/USB via Media Session API. Full browsable in-dash UIs require wrapping `src/bloodbook.blood` (`--emit staticlib --target ios-arm64` / `android-arm64`) in a native Swift/Kotlin shell.

---

## License

Released under the [MIT License](LICENSE).
