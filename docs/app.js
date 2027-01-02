// TheBloodBook — Thin JS/PWA shim around Blood WebAssembly (`bloodbook.wasm`)
// Zero server uploads: local File.slice() + OPFS + optional CORS HTTP Range URLs.

const DB_NAME = 'thebloodbook-db';
const DB_VERSION = 2;
const STORE_BOOKS = 'books';
const STORE_BOOKMARKS = 'bookmarks';
const STORE_STATS = 'stats';
const STORE_HANDLES = 'handles';

const $ = (id) => document.getElementById(id);

const ui = {
  installBtn: $('installBtn'),
  leftPane: $('leftPane'),
  rightPane: $('rightPane'),
  openLeftBtn: $('openLeftBtn'),
  closeLeftBtn: $('closeLeftBtn'),
  openRightBtn: $('openRightBtn'),
  closeRightBtn: $('closeRightBtn'),
  dropZone: $('dropZone'),
  pickFileBtn: $('pickFileBtn'),
  pickFolderBtn: $('pickFolderBtn'),
  fileInput: $('fileInput'),
  toggleUrlBtn: $('toggleUrlBtn'),
  urlForm: $('urlForm'),
  urlInput: $('urlInput'),
  saveOfflineToggle: $('saveOfflineToggle'),
  libraryList: $('libraryList'),
  openSyncBtn: $('openSyncBtn'),
  syncModal: $('syncModal'),
  closeSyncBtn: $('closeSyncBtn'),
  syncTabDbx: $('syncTabDbx'),
  syncTabGdrive: $('syncTabGdrive'),
  syncPaneDbx: $('syncPaneDbx'),
  syncPaneGdrive: $('syncPaneGdrive'),
  dbxAppKey: $('dbxAppKey'),
  syncStatusText: $('syncStatusText'),
  dbxConnectBtn: $('dbxConnectBtn'),
  dbxSyncNowBtn: $('dbxSyncNowBtn'),
  dbxDisconnectBtn: $('dbxDisconnectBtn'),
  gdClientId: $('gdClientId'),
  gdStatusText: $('gdStatusText'),
  gdConnectBtn: $('gdConnectBtn'),
  gdSyncNowBtn: $('gdSyncNowBtn'),
  gdDisconnectBtn: $('gdDisconnectBtn'),
  autoSyncToggle: $('autoSyncToggle'),
  syncPreviewText: $('syncPreviewText'),
  tagFilterRow: $('tagFilterRow'),
  editBookModal: $('editBookModal'),
  editBookForm: $('editBookForm'),
  closeEditBookBtn: $('closeEditBookBtn'),
  cancelEditBookBtn: $('cancelEditBookBtn'),
  editTitle: $('editTitle'),
  editAuthor: $('editAuthor'),
  editSeries: $('editSeries'),
  editYear: $('editYear'),
  editTags: $('editTags'),
  editCoverPreview: $('editCoverPreview'),
  editCoverInput: $('editCoverInput'),
  editUrlWrap: $('editUrlWrap'),
  editUrlInput: $('editUrlInput'),
  reparseChaptersBtn: $('reparseChaptersBtn'),
  exportMdBtn: $('exportMdBtn'),
  updateBanner: $('updateBanner'),
  mapModal: $('mapModal'),
  closeMapBtn: $('closeMapBtn'),
  cancelMapBtn: $('cancelMapBtn'),
  applyMapBtn: $('applyMapBtn'),
  mapRows: $('mapRows'),
  openFreeFlowBtn: $('openFreeFlowBtn'),
  readerOverlay: $('readerOverlay'),
  closeReaderBtn: $('closeReaderBtn'),
  readerChapterSelect: $('readerChapterSelect'),
  readerSearchToggle: $('readerSearchToggle'),
  readerSearchBar: $('readerSearchBar'),
  readerSearchInput: $('readerSearchInput'),
  readerMatchCount: $('readerMatchCount'),
  readerPrevMatch: $('readerPrevMatch'),
  readerNextMatch: $('readerNextMatch'),
  readerFontSelect: $('readerFontSelect'),
  readerWidthSelect: $('readerWidthSelect'),
  readerThemeSelect: $('readerThemeSelect'),
  readerWakeBtn: $('readerWakeBtn'),
  readerFontDown: $('readerFontDown'),
  readerFontUp: $('readerFontUp'),
  readerJumpNowBtn: $('readerJumpNowBtn'),
  readerScroll: $('readerScroll'),
  readerArticle: $('readerArticle'),
  miniRibbonBar: $('miniRibbonBar'),
  miniRibbonThumb: $('miniRibbonThumb'),
  miniRibbonTitle: $('miniRibbonTitle'),
  miniRibbonSub: $('miniRibbonSub'),
  miniBack15Btn: $('miniBack15Btn'),
  miniPlayBtn: $('miniPlayBtn'),
  miniFwd30Btn: $('miniFwd30Btn'),
  exportStateBtn: $('exportStateBtn'),
  importStateBtn: $('importStateBtn'),
  importInput: $('importInput'),
  coverFrame: $('coverFrame'),
  subtitleInput: $('subtitleInput'),
  nowTitle: $('nowTitle'),
  nowAuthor: $('nowAuthor'),
  nowChapter: $('nowChapter'),
  chScrubGroup: $('chapterScrubGroup'),
  chScrubber: $('chScrubber'),
  chElapsed: $('chElapsed'),
  chLabel: $('chLabel'),
  chRemaining: $('chRemaining'),
  bookScrubber: $('bookScrubber'),
  bookElapsed: $('bookElapsed'),
  bookPct: $('bookPct'),
  bookTotal: $('bookTotal'),
  prevChBtn: $('prevChBtn'),
  back15Btn: $('back15Btn'),
  playBtn: $('playBtn'),
  fwd30Btn: $('fwd30Btn'),
  nextChBtn: $('nextChBtn'),
  openGridBtn: $('openGridBtn'),
  closeGridBtn: $('closeGridBtn'),
  gridAddFileBtn: $('gridAddFileBtn'),
  gridAddUrlBtn: $('gridAddUrlBtn'),
  gridUrlForm: $('gridUrlForm'),
  gridUrlInput: $('gridUrlInput'),
  gridSaveOfflineToggle: $('gridSaveOfflineToggle'),
  gridUrlCancelBtn: $('gridUrlCancelBtn'),
  libraryOverlay: $('libraryOverlay'),
  libraryCount: $('libraryCount'),
  libraryGrid: $('libraryGrid'),
  gridSearch: $('gridSearch'),
  gridFilters: $('gridFilters'),
  gridSort: $('gridSort'),
  speedBtn: $('speedBtn'),
  speedPopover: $('speedPopover'),
  speedMinusBtn: $('speedMinusBtn'),
  speedPlusBtn: $('speedPlusBtn'),
  speedInput: $('speedInput'),
  speedSlider: $('speedSlider'),
  fxBtn: $('fxBtn'),
  fxPopover: $('fxPopover'),
  smartRewindToggle: $('smartRewindToggle'),
  voiceBoostToggle: $('voiceBoostToggle'),
  skipSilenceToggle: $('skipSilenceToggle'),
  autoEvictToggle: $('autoEvictToggle'),
  zipStreamOnlyToggle: $('zipStreamOnlyToggle'),
  storageUsageText: $('storageUsageText'),
  storageUsageMeter: $('storageUsageMeter'),
  clearAllCacheBtn: $('clearAllCacheBtn'),
  skipIntervalSelect: $('skipIntervalSelect'),
  mediaKeysSelect: $('mediaKeysSelect'),
  accentSwatches: $('accentSwatches'),
  statHours: $('statHours'),
  statStreak: $('statStreak'),
  statFinished: $('statFinished'),
  continueRow: $('continueRow'),
  continueScroll: $('continueScroll'),
  sleepSelect: $('sleepSelect'),
  volumeRange: $('volumeRange'),
  offlineBox: $('offlineBox'),
  offlineLabel: $('offlineLabel'),
  offlineBar: $('offlineBar'),
  dlToggleBtn: $('dlToggleBtn'),
  dlDeleteBtn: $('dlDeleteBtn'),
  statusToast: $('statusToast'),
  tabChapters: $('tabChapters'),
  tabBookmarks: $('tabBookmarks'),
  chaptersPanel: $('chaptersPanel'),
  bookmarksPanel: $('bookmarksPanel'),
  chapterSearch: $('chapterSearch'),
  chapterList: $('chapterList'),
  bookmarkForm: $('bookmarkForm'),
  bookmarkNote: $('bookmarkNote'),
  bookmarkList: $('bookmarkList'),
  navPlayer: $('navPlayer'),
  navLibrary: $('navLibrary'),
  navChapters: $('navChapters'),
  navBookmarks: $('navBookmarks'),
  audio: $('audio'),
};

const state = {
  wasm: null,
  db: null,
  books: [],
  bookmarks: [],
  activeBookId: null,
  activeTrackIdx: 0,
  activeObjectUrl: null,
  activeCoverUrl: null,
  activeChapterIdx: -1,
  lastSaveAt: 0,
  sleepTimerEnd: null,
  sleepEndOfChapter: false,
  downloads: new Map(), // bookId -> { abortController, running }
  deferredInstall: null,
  isSeekingBook: false,
  isSeekingChapter: false,
  gridFilter: 'all',
  transientMultiFiles: new Map(), // bookId -> File[] (when OPFS unavailable)
  dirHandles: new Map(), // bookId -> FileSystemDirectoryHandle
  stats: [], // [{ date: 'YYYY-MM-DD', seconds }]
  pausedAt: null,
  lastTickAt: 0,
  userSpeed: 1,
  lyricsMode: false,
  resyncMode: false,
  activeCueIdx: -1,
  readerFontRem: Number(localStorage.getItem('bb_reader_font') || 1.06),
  readerTheme: localStorage.getItem('bb_reader_theme') || 'dark',
  readerFamily: localStorage.getItem('bb_reader_family') || 'sans',
  readerWidth: Number(localStorage.getItem('bb_reader_width') || 700),
  autoSyncOnPause: localStorage.getItem('bb_auto_sync') === '1',
  activeTag: '',
  editingBookId: null,
  wakeLock: null,
  searchMatches: [],
  searchMatchIdx: -1,
  skipBackSec: Number(localStorage.getItem('bb_skip_back') || 15),
  skipFwdSec: Number(localStorage.getItem('bb_skip_fwd') || 30),
  mediaKeysMode: localStorage.getItem('bb_media_keys') || 'seek15',
  accent: localStorage.getItem('bb_accent') || 'crimson',
  preloadedTrack: null, // { bookId, trackIdx, url }
  preloadInFlight: false,
  smartRewind: localStorage.getItem('bb_smart_rewind') !== '0',
  voiceBoost: localStorage.getItem('bb_voice_boost') === '1',
  skipSilence: localStorage.getItem('bb_skip_silence') === '1',
  autoEvictFinished: localStorage.getItem('bb_auto_evict') === '1',
  zipStreamOnly: localStorage.getItem('bb_zip_stream_only') === '1',
  audioCtx: null,
  audioSource: null,
  compressor: null,
  boostGain: null,
  analyser: null,
  silenceActive: false,
  silenceRaf: null,
};

// ---------------- Helpers ----------------
const textDecoder = new TextDecoder();

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function fmtBytes(n) {
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n >= 1024 * 1024 * 1024) return `${(n / (1024 ** 3)).toFixed(2)} GB`;
  if (n >= 1024 * 1024) return `${(n / (1024 ** 2)).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${n} B`;
}

function setToast(msg, kind = '') {
  ui.statusToast.textContent = msg;
  ui.statusToast.className = `status-toast ${kind}`.trim();
}

function cleanFileName(name) {
  return decodeURIComponent(name || 'Untitled Audiobook')
    .replace(/\.(m4b|mp3|m4a|mp4)$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

// ---------------- Blood Wasm Loader ----------------
async function loadWasm() {
  try {
    const res = await fetch('./bloodbook.wasm');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const bytes = await res.arrayBuffer();
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const e = instance.exports;
    if (typeof e.__wasm_call_ctors === 'function') e.__wasm_call_ctors();
    state.wasm = e;
  } catch (err) {
    console.error('Wasm load failed:', err);
    setToast(`Failed to load bloodbook.wasm: ${err.message}`, 'error');
  }
}

function callWasmJson(fnName, inputBytes, initialOutCap = 65536) {
  const e = state.wasm;
  if (!e || typeof e[fnName] !== 'function') {
    throw new Error(`Wasm export ${fnName} not available`);
  }
  const inLen = inputBytes.byteLength;
  const inPtr = e.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) throw new Error('blood_alloc failed for input buffer');
  try {
    new Uint8Array(e.memory.buffer, inPtr, inLen).set(inputBytes);
    let outCap = initialOutCap;
    for (let attempt = 0; attempt < 4; attempt++) {
      const outPtr = e.blood_alloc(outCap, 16) >>> 0;
      if (!outPtr) throw new Error('blood_alloc failed for output buffer');
      try {
        const needed = e[fnName](inPtr, inLen, outPtr, outCap) >>> 0;
        if (needed === 0) return null;
        if (needed <= outCap) {
          const outSlice = new Uint8Array(e.memory.buffer, outPtr, needed);
          const jsonStr = textDecoder.decode(outSlice);
          return JSON.parse(jsonStr);
        }
        outCap = needed + 64;
      } finally {
        e.blood_free(outPtr, outCap);
      }
    }
    throw new Error('Wasm output buffer grew past retry limit');
  } finally {
    e.blood_free(inPtr, inLen);
  }
}

function callWasmText(fnName, inputBytes, initialOutCap = 1024) {
  const e = state.wasm;
  if (!e || typeof e[fnName] !== 'function') return '';
  const inLen = inputBytes.byteLength;
  const inPtr = e.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) return '';
  try {
    new Uint8Array(e.memory.buffer, inPtr, inLen).set(inputBytes);
    let outCap = initialOutCap;
    for (let attempt = 0; attempt < 3; attempt++) {
      const outPtr = e.blood_alloc(outCap, 16) >>> 0;
      if (!outPtr) return '';
      try {
        const needed = e[fnName](inPtr, inLen, outPtr, outCap) >>> 0;
        if (needed === 0) return '';
        if (needed <= outCap) {
          return textDecoder.decode(new Uint8Array(e.memory.buffer, outPtr, needed));
        }
        outCap = needed + 32;
      } finally {
        e.blood_free(outPtr, outCap);
      }
    }
    return '';
  } finally {
    e.blood_free(inPtr, inLen);
  }
}

function parseMp3DurationWasm(headerBytes, totalFileSize) {
  const e = state.wasm;
  if (!e || typeof e.bb_parse_mp3_duration !== 'function' || !headerBytes || headerBytes.byteLength < 4) return 0;
  const inLen = headerBytes.byteLength;
  const inPtr = e.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) return 0;
  try {
    new Uint8Array(e.memory.buffer, inPtr, inLen).set(headerBytes);
    const lo = totalFileSize >>> 0;
    const hi = Math.floor(totalFileSize / 4294967296) >>> 0;
    return e.bb_parse_mp3_duration(inPtr, inLen, lo, hi) >>> 0;
  } finally {
    e.blood_free(inPtr, inLen);
  }
}

async function getMp3DurationFast(file) {
  try {
    const headLen = Math.min(file.size, 512 * 1024);
    const head = new Uint8Array(await file.slice(0, headLen).arrayBuffer());
    const ms = parseMp3DurationWasm(head, file.size);
    if (ms > 0) return ms;
  } catch {}
  return await probeAudioDurationMs(file);
}

// ---------------- Web Audio FX (Voice Boost + Skip Silence) ----------------
function ensureAudioGraph() {
  if (state.audioCtx) {
    if (state.audioCtx.state === 'suspended') state.audioCtx.resume().catch(() => {});
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const src = ctx.createMediaElementSource(ui.audio);
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -24;
  comp.knee.value = 18;
  comp.ratio.value = 4;
  comp.attack.value = 0.005;
  comp.release.value = 0.18;
  const gain = ctx.createGain();
  gain.gain.value = 1.0;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 512;

  src.connect(comp);
  comp.connect(gain);
  gain.connect(analyser);
  analyser.connect(ctx.destination);

  state.audioCtx = ctx;
  state.audioSource = src;
  state.compressor = comp;
  state.boostGain = gain;
  state.analyser = analyser;
}

function updateAudioFx() {
  if (state.voiceBoost || state.skipSilence) {
    ensureAudioGraph();
  }
  if (state.boostGain && state.compressor) {
    state.boostGain.gain.value = state.voiceBoost ? 1.58 : 1.0;
    state.compressor.ratio.value = state.voiceBoost ? 4 : 1;
  }
  if (state.skipSilence && !state.silenceRaf) {
    const buf = new Float32Array(512);
    const tick = () => {
      if (!state.skipSilence) {
        state.silenceRaf = null;
        if (state.silenceActive) {
          state.silenceActive = false;
          ui.audio.playbackRate = state.userSpeed || 1;
        }
        return;
      }
      if (!ui.audio.paused && state.analyser) {
        state.analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        const quiet = rms < 0.012;
        if (quiet && !state.silenceActive) {
          state.silenceActive = true;
          ui.audio.playbackRate = Math.min(4.0, Math.max(2.4, (state.userSpeed || 1) * 1.9));
        } else if (!quiet && state.silenceActive) {
          state.silenceActive = false;
          ui.audio.playbackRate = state.userSpeed || 1;
        }
      }
      state.silenceRaf = requestAnimationFrame(tick);
    };
    state.silenceRaf = requestAnimationFrame(tick);
  }
}

// ---------------- Listening Stats ----------------
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function recordListeningSeconds(deltaSec) {
  if (deltaSec <= 0 || deltaSec > 10) return;
  const key = todayKey();
  let row = state.stats.find((s) => s.date === key);
  if (!row) {
    row = { date: key, seconds: 0 };
    state.stats.push(row);
  }
  row.seconds += deltaSec;
  await idbPut(STORE_STATS, row);
}

function computeStatsSummary() {
  const totalSec = state.stats.reduce((acc, s) => acc + (s.seconds || 0), 0);
  const byDate = new Set(state.stats.filter((s) => (s.seconds || 0) >= 60).map((s) => s.date));
  let streak = 0;
  const d = new Date();
  for (let i = 0; i < 3650; i++) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (byDate.has(k)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else if (i === 0) {
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  const finished = state.books.filter((b) => getBookProgressPct(b) >= 98).length;
  return { hours: (totalSec / 3600).toFixed(1), streak, finished };
}

// ---------------- Zero-Copy Desktop Folder Mode ----------------
async function addLocalFolderZeroCopy() {
  if (!('showDirectoryPicker' in window)) {
    setToast('Folder mode requires Chromium desktop (Chrome/Edge/Brave).', 'error');
    return;
  }
  try {
    const dirHandle = await window.showDirectoryPicker({ mode: 'read' });
    const files = [];
    for await (const [name, handle] of dirHandle.entries()) {
      if (handle.kind === 'file' && /\.(m4b|mp3|m4a|mp4)$/i.test(name)) {
        const f = await handle.getFile();
        files.push({ name, file: f, handle });
      }
    }
    files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    if (files.length === 0) {
      setToast('No .m4b or .mp3 files found in that folder.', 'error');
      return;
    }
    const id = makeId();
    const mp3s = files.filter((x) => /\.mp3$/i.test(x.name));
    if (mp3s.length > 1) {
      const firstParsed = await parseBookFromReader(makeFileReader(mp3s[0].file), mp3s[0].name);
      const meta0 = firstParsed.parsed || {};
      const tracks = [];
      let totalBytes = 0;
      for (let i = 0; i < mp3s.length; i++) {
        const item = mp3s[i];
        totalBytes += item.file.size;
        const durationMs = await getMp3DurationFast(item.file);
        let tMeta = null;
        try { tMeta = (await parseBookFromReader(makeFileReader(item.file), item.name)).parsed; } catch {}
        tracks.push({
          index: i,
          title: (tMeta && tMeta.title) || cleanFileName(item.name),
          fileName: item.name,
          url: null,
          opfsPath: null,
          handleRef: item.name,
          durationMs,
          startMs: 0,
          endMs: 0,
        });
      }
      const book = {
        id,
        source: 'local',
        zeroCopyFolder: true,
        folderName: dirHandle.name,
        opfsDir: null,
        opfsName: null,
        fileName: mp3s[0].name,
        url: null,
        etag: '',
        totalBytes,
        bytesDownloaded: 0,
        offlineReady: false,
        format: 'mp3-multi',
        title: meta0.album || dirHandle.name,
        author: meta0.author || '',
        album: meta0.album || '',
        narrator: meta0.narrator || '',
        year: meta0.year || '',
        durationMs: 0,
        tracks,
        chapters: [],
        coverBlob: firstParsed.coverBlob || null,
        positionSec: 0,
        activeTrackIdx: 0,
        playbackRate: 1,
        addedAt: Date.now(),
      };
      rebuildMultiChapters(book);
      await idbPut(STORE_HANDLES, { id, handle: dirHandle });
      state.dirHandles.set(id, dirHandle);
      await idbPut(STORE_BOOKS, book);
      state.books.unshift(book);
      renderLibrary();
      await selectBook(book.id);
      setToast(`Linked folder "${dirHandle.name}" (zero-copy, ${tracks.length} tracks)`, 'ok');
    } else {
      const target = files[0];
      const { parsed, coverBlob } = await parseBookFromReader(makeFileReader(target.file), target.name);
      const book = {
        id,
        source: 'local',
        zeroCopyFolder: true,
        folderName: dirHandle.name,
        opfsName: null,
        fileName: target.name,
        url: null,
        etag: '',
        totalBytes: target.file.size,
        bytesDownloaded: 0,
        offlineReady: false,
        format: parsed.format || 'm4b',
        title: parsed.title || cleanFileName(target.name),
        author: parsed.author || '',
        album: parsed.album || '',
        narrator: parsed.narrator || '',
        year: parsed.year || '',
        durationMs: parsed.duration_ms || 0,
        chapters: parsed.chapters || [],
        coverBlob,
        positionSec: 0,
        playbackRate: 1,
        addedAt: Date.now(),
      };
      await idbPut(STORE_HANDLES, { id, handle: dirHandle });
      state.dirHandles.set(id, dirHandle);
      await idbPut(STORE_BOOKS, book);
      state.books.unshift(book);
      renderLibrary();
      await selectBook(book.id, target.file);
      setToast(`Linked "${book.title}" (zero-copy from folder)`, 'ok');
    }
  } catch (err) {
    if (err.name !== 'AbortError') setToast(`Folder error: ${err.message}`, 'error');
  }
}

async function readFromZeroCopyHandle(book, fileName) {
  let dirHandle = state.dirHandles.get(book.id);
  if (!dirHandle) {
    try {
      const all = await idbAll(STORE_HANDLES);
      const hit = all.find((h) => h.id === book.id);
      if (hit && hit.handle) {
        dirHandle = hit.handle;
        state.dirHandles.set(book.id, dirHandle);
      }
    } catch {}
  }
  if (!dirHandle) return null;
  try {
    const perm = await dirHandle.queryPermission({ mode: 'read' });
    if (perm !== 'granted') {
      const req = await dirHandle.requestPermission({ mode: 'read' });
      if (req !== 'granted') return null;
    }
    const fh = await dirHandle.getFileHandle(fileName);
    return await fh.getFile();
  } catch {
    return null;
  }
}

// ---------------- Opt-in Dropbox PKCE Sync (JSON state only) ----------------
const DBX_SYNC_PATH = '/thebloodbook-sync.json';
const DBX_REDIRECT = `${window.location.origin}${window.location.pathname}`;

function randomCodeVerifier() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function sha256Base64Url(input) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return btoa(String.fromCharCode(...new Uint8Array(digest))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function getDbxState() {
  return {
    appKey: localStorage.getItem('bb_dbx_app_key') || '',
    token: localStorage.getItem('bb_dbx_token') || '',
  };
}

function refreshSyncUI() {
  const { appKey, token } = getDbxState();
  ui.dbxAppKey.value = appKey;
  if (token) {
    ui.syncStatusText.textContent = 'Connected to Dropbox (syncs JSON state only).';
    ui.dbxConnectBtn.classList.add('hidden');
    ui.dbxSyncNowBtn.classList.remove('hidden');
    ui.dbxDisconnectBtn.classList.remove('hidden');
  } else {
    ui.syncStatusText.textContent = 'Not connected.';
    ui.dbxConnectBtn.classList.remove('hidden');
    ui.dbxSyncNowBtn.classList.add('hidden');
    ui.dbxDisconnectBtn.classList.add('hidden');
  }
}

async function startDropboxPkce() {
  const appKey = ui.dbxAppKey.value.trim();
  if (!appKey) {
    ui.syncStatusText.textContent = 'Enter your Dropbox App Key first.';
    return;
  }
  localStorage.setItem('bb_dbx_app_key', appKey);
  const verifier = randomCodeVerifier();
  const challenge = await sha256Base64Url(verifier);
  sessionStorage.setItem('bb_dbx_verifier', verifier);
  const authUrl = `https://www.dropbox.com/oauth2/authorize?client_id=${encodeURIComponent(appKey)}&response_type=code&code_challenge=${encodeURIComponent(challenge)}&code_challenge_method=S256&redirect_uri=${encodeURIComponent(DBX_REDIRECT)}`;
  window.location.href = authUrl;
}

async function finishDropboxPkceIfPresent() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const verifier = sessionStorage.getItem('bb_dbx_verifier');
  const appKey = localStorage.getItem('bb_dbx_app_key');
  if (!code || !verifier || !appKey) return;
  try {
    const body = new URLSearchParams({
      code,
      grant_type: 'authorization_code',
      client_id: appKey,
      code_verifier: verifier,
      redirect_uri: DBX_REDIRECT,
    });
    const res = await fetch('https://api.dropboxapi.com/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.access_token) {
      localStorage.setItem('bb_dbx_token', data.access_token);
      sessionStorage.removeItem('bb_dbx_verifier');
      params.delete('code');
      const clean = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
      history.replaceState({}, '', clean);
      setToast('Connected to Dropbox!', 'ok');
      refreshSyncUI();
      await runDropboxSync();
    }
  } catch (err) {
    setToast(`Dropbox auth failed: ${err.message}`, 'error');
  }
}

// ---------------- Shared Sync Merge & Payload Helpers ----------------
async function mergeRemoteState(remote) {
  if (!remote) return { newBookmarks: 0, updatedPositions: 0, updatedStats: 0 };
  let newBookmarks = 0;
  let updatedPositions = 0;
  let updatedStats = 0;

  const bmMap = new Map(state.bookmarks.map((x) => [x.id, x]));
  for (const rbm of remote.bookmarks || []) {
    if (!bmMap.has(rbm.id)) {
      bmMap.set(rbm.id, rbm);
      await idbPut(STORE_BOOKMARKS, rbm);
      newBookmarks++;
    }
  }
  state.bookmarks = Array.from(bmMap.values());

  for (const rb of remote.books || []) {
    const local = state.books.find((b) => b.title === rb.title && (b.author || '') === (rb.author || ''));
    if (local && (rb.positionSec || 0) > (local.positionSec || 0)) {
      local.positionSec = rb.positionSec;
      if (typeof rb.playbackRate === 'number') local.playbackRate = rb.playbackRate;
      await idbPut(STORE_BOOKS, local);
      updatedPositions++;
    }
  }

  const stMap = new Map(state.stats.map((s) => [s.date, s]));
  for (const rs of remote.stats || []) {
    const cur = stMap.get(rs.date);
    if (!cur || (rs.seconds || 0) > (cur.seconds || 0)) {
      stMap.set(rs.date, rs);
      await idbPut(STORE_STATS, rs);
      updatedStats++;
    }
  }
  state.stats = Array.from(stMap.values());
  const summary = { newBookmarks, updatedPositions, updatedStats };
  if (ui.syncPreviewText) {
    ui.syncPreviewText.textContent = `Last merge: +${newBookmarks} bookmarks, ${updatedPositions} positions updated, ${updatedStats} stat days merged.`;
  }
  return summary;
}

function buildSyncPayload() {
  return {
    updatedAt: new Date().toISOString(),
    books: state.books.map(({ coverBlob, ...rest }) => rest),
    bookmarks: state.bookmarks,
    stats: state.stats,
  };
}

// ---------------- Opt-in Google Drive Sync (appDataFolder JSON only) ----------------
const GD_SYNC_FILE = 'thebloodbook-sync.json';
const GD_SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

function getGdState() {
  return {
    clientId: localStorage.getItem('bb_gd_client_id') || '',
    token: localStorage.getItem('bb_gd_token') || '',
  };
}

function refreshGdUI() {
  const { clientId, token } = getGdState();
  ui.gdClientId.value = clientId;
  if (token) {
    ui.gdStatusText.textContent = 'Connected to Google Drive (appDataFolder JSON only).';
    ui.gdConnectBtn.classList.add('hidden');
    ui.gdSyncNowBtn.classList.remove('hidden');
    ui.gdDisconnectBtn.classList.remove('hidden');
  } else {
    ui.gdStatusText.textContent = 'Not connected.';
    ui.gdConnectBtn.classList.remove('hidden');
    ui.gdSyncNowBtn.classList.add('hidden');
    ui.gdDisconnectBtn.classList.add('hidden');
  }
}

function startGoogleDriveAuth() {
  const clientId = ui.gdClientId.value.trim();
  if (!clientId) {
    ui.gdStatusText.textContent = 'Enter your Google OAuth Client ID first.';
    return;
  }
  localStorage.setItem('bb_gd_client_id', clientId);
  const authUrl =
    `https://accounts.google.com/o/oauth2/v2/auth` +
    `?client_id=${encodeURIComponent(clientId)}` +
    `&redirect_uri=${encodeURIComponent(DBX_REDIRECT)}` +
    `&response_type=token` +
    `&scope=${encodeURIComponent(GD_SCOPE)}` +
    `&prompt=consent`;
  window.location.href = authUrl;
}

async function finishGoogleDriveAuthIfPresent() {
  const hash = window.location.hash;
  if (!hash || !hash.includes('access_token=')) return;
  const params = new URLSearchParams(hash.slice(1));
  const token = params.get('access_token');
  if (!token) return;
  localStorage.setItem('bb_gd_token', token);
  history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
  refreshGdUI();
  setToast('Connected to Google Drive!', 'ok');
  await runGoogleDriveSync();
}

async function findGoogleDriveSyncFileId(token) {
  const q = encodeURIComponent(`name='${GD_SYNC_FILE}' and trashed=false`);
  const res = await fetch(`https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name)`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Drive list HTTP ${res.status}`);
  const data = await res.json();
  return data.files && data.files[0] ? data.files[0].id : null;
}

async function runGoogleDriveSync() {
  const { token } = getGdState();
  if (!token) return;
  ui.gdStatusText.textContent = 'Syncing JSON state…';
  try {
    const fileId = await findGoogleDriveSyncFileId(token);
    if (fileId) {
      const dlRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (dlRes.ok) {
        const remote = await dlRes.json();
        await mergeRemoteState(remote);
      }
    }

    const payloadJson = JSON.stringify(buildSyncPayload());
    const boundary = `bloodbook_${Date.now()}`;
    const metadata = fileId
      ? { name: GD_SYNC_FILE }
      : { name: GD_SYNC_FILE, parents: ['appDataFolder'] };
    const body =
      `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${JSON.stringify(metadata)}\r\n` +
      `--${boundary}\r\n` +
      `Content-Type: application/json\r\n\r\n` +
      `${payloadJson}\r\n` +
      `--${boundary}--`;

    const uploadUrl = fileId
      ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=multipart`
      : `https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart`;
    const upRes = await fetch(uploadUrl, {
      method: fileId ? 'PATCH' : 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    });
    if (!upRes.ok) throw new Error(`Drive upload HTTP ${upRes.status}`);
    ui.gdStatusText.textContent = `Synced at ${new Date().toLocaleTimeString()}`;
    renderLibrary();
    renderBookmarks();
    setToast('Google Drive sync complete.', 'ok');
  } catch (err) {
    ui.gdStatusText.textContent = `Sync error: ${err.message}`;
    setToast(`Google Drive sync error: ${err.message}`, 'error');
  }
}

async function runDropboxSync() {
  const { token } = getDbxState();
  if (!token) return;
  ui.syncStatusText.textContent = 'Syncing JSON state…';
  try {
    const dlRes = await fetch('https://content.dropboxapi.com/2/files/download', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Dropbox-API-Arg': JSON.stringify({ path: DBX_SYNC_PATH }),
      },
    });
    if (dlRes.ok) {
      await mergeRemoteState(await dlRes.json());
    }

    const upRes = await fetch('https://content.dropboxapi.com/2/files/upload', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/octet-stream',
        'Dropbox-API-Arg': JSON.stringify({ path: DBX_SYNC_PATH, mode: 'overwrite', mute: true }),
      },
      body: JSON.stringify(buildSyncPayload()),
    });
    if (!upRes.ok) throw new Error(`Upload HTTP ${upRes.status}`);
    ui.syncStatusText.textContent = `Synced at ${new Date().toLocaleTimeString()}`;
    renderLibrary();
    renderBookmarks();
    setToast('Dropbox sync complete.', 'ok');
  } catch (err) {
    ui.syncStatusText.textContent = `Sync error: ${err.message}`;
    setToast(`Dropbox sync error: ${err.message}`, 'error');
  }
}

// ---------------- Synced Transcript / Lyrics (SRT, VTT, LRC) ----------------
function parseTimestampMs(raw) {
  const clean = raw.trim().replace(',', '.');
  const parts = clean.split(':').map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 3) return Math.round((parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000);
  if (parts.length === 2) return Math.round((parts[0] * 60 + parts[1]) * 1000);
  return Math.round(parts[0] * 1000);
}

function parseSrtOrVtt(text) {
  const blocks = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split(/\n{2,}/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0 || lines[0].startsWith('WEBVTT') || lines[0].startsWith('NOTE')) continue;
    const arrowIdx = lines.findIndex((l) => l.includes('-->'));
    if (arrowIdx < 0) continue;
    const [startStr, endPart] = lines[arrowIdx].split('-->');
    const endStr = (endPart || '').trim().split(/\s+/)[0] || startStr;
    const cueText = lines.slice(arrowIdx + 1).join(' ').replace(/<[^>]+>/g, '').trim();
    if (!cueText) continue;
    cues.push({
      startMs: parseTimestampMs(startStr),
      endMs: parseTimestampMs(endStr),
      text: cueText,
    });
  }
  return cues.sort((a, b) => a.startMs - b.startMs);
}

function parseLrc(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const cues = [];
  for (const line of lines) {
    const matches = [...line.matchAll(/\[(\d{1,2}:\d{2}(?:[.:]\d{1,3})?)\]/g)];
    if (matches.length === 0) continue;
    const lyric = line.replace(/\[[^\]]+\]/g, '').trim();
    if (!lyric) continue;
    for (const m of matches) {
      cues.push({ startMs: parseTimestampMs(m[1]), endMs: 0, text: lyric });
    }
  }
  cues.sort((a, b) => a.startMs - b.startMs);
  for (let i = 0; i < cues.length - 1; i++) {
    cues[i].endMs = cues[i + 1].startMs;
  }
  return cues;
}

function parseTranscriptFile(fileName, text) {
  if (/\.lrc$/i.test(fileName)) return parseLrc(text);
  return parseSrtOrVtt(text);
}

// ---------------- Companion EPUB Reader (SMIL Media Overlays + proportional fallback) ----------------
function resolveZipPath(baseDir, relPath) {
  const cleanRel = decodeURIComponent((relPath || '').split('#')[0]);
  const combined = baseDir ? `${baseDir}/${cleanRel}` : cleanRel;
  const parts = combined.split('/');
  const out = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') out.pop();
    else out.push(part);
  }
  return out.join('/');
}

function parseSmilTimeMs(val) {
  if (!val) return 0;
  const s = val.trim().toLowerCase();
  if (s.endsWith('ms')) return Math.round(parseFloat(s));
  if (s.endsWith('s')) return Math.round(parseFloat(s) * 1000);
  if (s.includes(':')) return parseTimestampMs(s);
  const n = parseFloat(s);
  return Number.isFinite(n) ? Math.round(n * 1000) : 0;
}

const NUM_WORDS = {
  one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10',
  eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20',
};

function normalizeChapterKey(raw, bookTitle = '') {
  let s = (raw || '').toLowerCase();
  if (bookTitle) {
    const bt = bookTitle.toLowerCase().trim();
    if (bt.length >= 4) s = s.replace(bt, ' ');
  }
  s = s.replace(/^\s*\d+\s*[-–—:.]\s*/, ''); // leading "2 - "
  s = s.replace(/[^a-z0-9\s]+/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.split(' ').map((w) => NUM_WORDS[w] || w).join(' ');
  return s;
}

function isFrontOrBackMatter(label) {
  return /^(cover|title\s*page|title|copyright|dedication|table\s*of\s*contents|contents|toc|nav|opening\s*credits|end\s*credits|credits|about\s*the\s*author|also\s*by|acknowledg|praise|publisher)/i.test((label || '').trim());
}

function chapterMatchScore(audioNorm, epubNorm) {
  if (!audioNorm || !epubNorm) return 0;
  if (audioNorm === epubNorm) return 100;
  if (audioNorm.includes(epubNorm) || epubNorm.includes(audioNorm)) return 75;
  // Compare "chapter N" / "part N" tokens directly
  const ac = audioNorm.match(/\b(chapter|part|prologue|epilogue|preface|introduction|coda|interlude)\s*(\d*)\b/);
  const ec = epubNorm.match(/\b(chapter|part|prologue|epilogue|preface|introduction|coda|interlude)\s*(\d*)\b/);
  if (ac && ec && ac[1] === ec[1] && ac[2] === ec[2]) return 90;
  const aTokens = new Set(audioNorm.split(' ').filter((t) => t.length > 2));
  const eTokens = new Set(epubNorm.split(' ').filter((t) => t.length > 2));
  if (aTokens.size === 0 || eTokens.size === 0) return 0;
  let hits = 0;
  for (const t of aTokens) if (eTokens.has(t)) hits++;
  return Math.round((hits / Math.max(aTokens.size, eTokens.size)) * 60);
}

function isSceneBreakText(text) {
  return /^[\s*•·.\-—_#◆◇~]+$/.test((text || '').trim()) && (text || '').trim().length > 0;
}

function estimateSpeechWeight(text, isHeading = false) {
  const s = (text || '').trim();
  if (!s) return 0.5;
  if (isSceneBreakText(s)) return 4.2; // ~2s dramatic scene-break pause

  const words = s.split(/\s+/).filter(Boolean).length;
  const alphaChars = (s.match(/[a-zA-Z]/g) || []).length;
  const digits = (s.match(/\d/g) || []).length;
  const sentenceEnds = (s.match(/[.!?]+/g) || []).length;
  const clauseBreaks = (s.match(/[;:—…–]+/g) || []).length;
  const commas = (s.match(/,/g) || []).length;

  // Model spoken duration: words dominate, long words add modest syllable weight, punctuation adds real pauses
  let w = (words * 1.0) + (alphaChars * 0.065) + (digits * 0.65);
  w += (sentenceEnds * 1.15) + (clauseBreaks * 0.55) + (commas * 0.25);
  w += 1.1; // natural paragraph-end breath beat

  if (isHeading) {
    w = (w * 1.25) + 2.4; // narrators read chapter titles slower + pause before body
  }
  return Math.max(1.2, w);
}

function distributeParagraphsOverRange(paragraphs, startMs, endMs, chapterIdx = -1) {
  const out = [];
  const chDur = Math.max(1000, endMs - startMs);
  const weights = paragraphs.map((p) => {
    const text = typeof p === 'string' ? p : p.text;
    const isHeading = typeof p === 'string' ? false : Boolean(p.isHeading);
    return estimateSpeechWeight(text, isHeading);
  });
  const totalWeight = weights.reduce((acc, w) => acc + w, 0) || 1;
  let cursor = startMs;
  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const text = typeof p === 'string' ? p : p.text;
    const dur = (weights[i] / totalWeight) * chDur;
    const s = Math.round(cursor);
    const e = Math.round(i + 1 === paragraphs.length ? endMs : Math.min(endMs, cursor + dur));
    out.push({ startMs: s, endMs: Math.max(s + 200, e), text, chapterIdx });
    cursor += dur;
  }
  return out;
}

async function recalibrateFromCue(cueIdx) {
  const book = getActiveBook();
  if (!book || !Array.isArray(book.transcript) || !book.transcript[cueIdx]) return;
  const nowMs = Math.round(getGlobalTimeSec(book) * 1000);
  const anchor = book.transcript[cueIdx];
  const chIdx = anchor.chapterIdx;

  let chStartMs = 0;
  let chEndMs = book.durationMs || Math.round((ui.audio.duration || 0) * 1000);
  const cues = book.transcript;
  let groupStart = 0;
  let groupEnd = cues.length;

  if (chIdx !== undefined && chIdx >= 0 && Array.isArray(book.chapters) && book.chapters[chIdx]) {
    chStartMs = book.chapters[chIdx].start_ms || 0;
    chEndMs = book.chapters[chIdx].end_ms || chEndMs;
    groupStart = cues.findIndex((c) => c.chapterIdx === chIdx);
    groupEnd = cues.length;
    for (let i = groupStart; i < cues.length; i++) {
      if (cues[i].chapterIdx !== chIdx) {
        groupEnd = i;
        break;
      }
    }
  }

  const safeNow = Math.max(chStartMs + 100, Math.min(chEndMs - 500, nowMs));
  const before = cues.slice(groupStart, cueIdx).map((c) => ({ text: c.text, isHeading: false }));
  const after = cues.slice(cueIdx, groupEnd).map((c) => ({ text: c.text, isHeading: false }));

  const newBefore = before.length > 0 ? distributeParagraphsOverRange(before, chStartMs, safeNow, chIdx) : [];
  const newAfter = distributeParagraphsOverRange(after, safeNow, chEndMs, chIdx);

  cues.splice(groupStart, groupEnd - groupStart, ...newBefore, ...newAfter);
  book.transcript = cues;
  await idbPut(STORE_BOOKS, book);
  state.resyncMode = false;
  state.activeCueIdx = -1;
  renderStageCoverOrLyrics(book);
  setToast('Re-synced remaining chapter paragraphs from here.', 'ok');
}

async function parseEpubToCues(epubFile, book) {
  const dp = new DOMParser();

  // Primary: parse EPUB container, OPF metadata, spine chapters & SMIL via pure-Blood `epub` Wasm package!
  let wasmEpub = null;
  try {
    const epubBytes = new Uint8Array(await epubFile.arrayBuffer());
    if (epubBytes.byteLength <= 48 * 1024 * 1024 && state.wasm && typeof state.wasm.bb_parse_epub === 'function') {
      wasmEpub = callWasmJson('bb_parse_epub', epubBytes, Math.min(8 * 1024 * 1024, epubBytes.byteLength * 4 + 65536));
    }
  } catch (err) {
    console.warn('bb_parse_epub fallback to JS reader:', err);
  }

  if (wasmEpub && Array.isArray(wasmEpub.chapters) && wasmEpub.chapters.length > 0) {
    const epubChapters = [];
    for (const ch of wasmEpub.chapters) {
      const doc = dp.parseFromString(ch.html || '', 'text/html');
      const headingEl = doc.querySelector('h1, h2, title');
      const baseName = (ch.path || ch.id || '').split('/').pop() || '';
      const heading = (headingEl?.textContent || baseName).replace(/\s+/g, ' ').trim();
      const paragraphs = [];
      for (const el of doc.querySelectorAll('h1, h2, h3, h4, p, li, blockquote')) {
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (t.length >= 2) paragraphs.push({ text: t, isHeading: /^H[1-4]$/.test(el.tagName) });
      }
      if (paragraphs.length > 0) {
        epubChapters.push({
          heading,
          normKey: normalizeChapterKey(heading, book?.title || wasmEpub.title || ''),
          hrefKey: normalizeChapterKey(baseName.replace(/\.(xhtml|html|htm)$/i, ''), book?.title || wasmEpub.title || ''),
          paragraphs,
          isMatter: isFrontOrBackMatter(heading) || (paragraphs.length <= 2 && isFrontOrBackMatter(baseName)),
        });
      }
    }

    // Check for EPUB3 SMIL Media Overlays returned by Blood Wasm
    if (Array.isArray(wasmEpub.smil) && wasmEpub.smil.length > 0) {
      const xhtmlByPath = new Map(wasmEpub.chapters.map((c) => [c.path, dp.parseFromString(c.html || '', 'application/xhtml+xml')]));
      const smilCues = [];
      for (const sm of wasmEpub.smil) {
        const smilDir = sm.path.includes('/') ? sm.path.slice(0, sm.path.lastIndexOf('/')) : '';
        const smilDoc = dp.parseFromString(sm.xml || '', 'application/xml');
        for (const par of smilDoc.querySelectorAll('par')) {
          const textEl = par.querySelector('text');
          const audioEl = par.querySelector('audio');
          if (!textEl || !audioEl) continue;
          const [relFile, fragId] = (textEl.getAttribute('src') || '').split('#');
          const targetPath = resolveZipPath(smilDir, relFile);
          const doc = xhtmlByPath.get(targetPath);
          const txt = (fragId && doc?.getElementById(fragId)?.textContent || '').replace(/\s+/g, ' ').trim();
          if (!txt) continue;
          smilCues.push({
            startMs: parseSmilTimeMs(audioEl.getAttribute('clipBegin')),
            endMs: parseSmilTimeMs(audioEl.getAttribute('clipEnd')),
            text: txt,
          });
        }
      }
      if (smilCues.length > 0) {
        return {
          cues: smilCues.sort((a, b) => a.startMs - b.startMs),
          mode: 'smil (Blood Wasm)',
          epubChapters: epubChapters.map((ec) => ({ heading: ec.heading, paragraphs: ec.paragraphs })),
          chapterMap: [],
        };
      }
    }

    if (epubChapters.length > 0) {
      const audioChapters = (book && Array.isArray(book.chapters) ? book.chapters : []).filter((c) => (c.end_ms || 0) > (c.start_ms || 0));
      if (audioChapters.length > 0) {
        const usedEpub = new Set();
        let matchedCount = 0;
        const mapping = audioChapters.map((ac) => {
          if (isFrontOrBackMatter(ac.title)) return null;
          const aKey = normalizeChapterKey(ac.title, book?.title || '');
          let bestIdx = -1;
          let bestScore = 0;
          for (let i = 0; i < epubChapters.length; i++) {
            if (usedEpub.has(i) || epubChapters[i].isMatter) continue;
            const sc = Math.max(chapterMatchScore(aKey, epubChapters[i].normKey), chapterMatchScore(aKey, epubChapters[i].hrefKey));
            if (sc > bestScore) { bestScore = sc; bestIdx = i; }
          }
          if (bestIdx >= 0 && bestScore >= 40) { usedEpub.add(bestIdx); matchedCount++; return bestIdx; }
          return null;
        });
        if (matchedCount < 2) {
          const storyAudio = audioChapters.map((ac, i) => ({ ac, i })).filter((x) => !isFrontOrBackMatter(x.ac.title));
          const storyEpub = epubChapters.map((ec, i) => ({ ec, i })).filter((x) => !x.ec.isMatter);
          const count = Math.min(storyAudio.length, storyEpub.length);
          for (let k = 0; k < count; k++) mapping[storyAudio[k].i] = storyEpub[k].i;
          matchedCount = count;
        }
        if (matchedCount > 0) {
          const chapterCues = buildCuesFromChapterMap(audioChapters, epubChapters, mapping);
          if (chapterCues.length > 0) {
            return {
              cues: chapterCues,
              mode: `chapter (${matchedCount} matched via Blood Wasm)`,
              epubChapters: epubChapters.map((ec) => ({ heading: ec.heading, paragraphs: ec.paragraphs })),
              chapterMap: mapping,
            };
          }
        }
      }
      const flat = epubChapters.flatMap((c) => c.paragraphs);
      const totalMs = Math.max((book && book.durationMs) || 0, flat.length * 4000);
      return {
        cues: distributeParagraphsOverRange(flat, 0, totalMs),
        mode: 'proportional (Blood Wasm)',
        epubChapters: epubChapters.map((ec) => ({ heading: ec.heading, paragraphs: ec.paragraphs })),
        chapterMap: [],
      };
    }
  }

  // Fallback: JS ZIP reader for non-standard EPUBs
  const reader = makeFileReader(epubFile);
  const allEntries = await extractAllZipEntriesFromReader(reader, (n) => /\.(xml|opf|xhtml|html|htm|smil)$/i.test(n));
  const entryMap = new Map(allEntries.map((e) => [e.name, e]));

  async function readEntryText(path) {
    const e = entryMap.get(path);
    if (!e) return '';
    const f = await readZipEntryFromReader(reader, e);
    return await f.text();
  }

  const containerXml = await readEntryText('META-INF/container.xml');
  if (!containerXml) throw new Error('EPUB missing META-INF/container.xml');
  const cDoc = dp.parseFromString(containerXml, 'application/xml');
  const opfPath = cDoc.querySelector('rootfile')?.getAttribute('full-path');
  if (!opfPath) throw new Error('EPUB missing OPF rootfile path');
  const opfDir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/')) : '';

  const opfXml = await readEntryText(opfPath);
  const opfDoc = dp.parseFromString(opfXml, 'application/xml');
  const manifest = new Map();
  opfDoc.querySelectorAll('manifest > item').forEach((item) => {
    manifest.set(item.getAttribute('id'), {
      href: resolveZipPath(opfDir, item.getAttribute('href') || ''),
      mediaType: item.getAttribute('media-type') || '',
      overlay: item.getAttribute('media-overlay') || '',
    });
  });

  const spineIds = Array.from(opfDoc.querySelectorAll('spine > itemref')).map((r) => r.getAttribute('idref'));
  const hasOverlays = spineIds.some((id) => manifest.get(id)?.overlay);
  const cues = [];

  if (hasOverlays) {
    // True EPUB3 Media Overlays (.smil) -> exact timestamped YouTube Music sync!
    const xhtmlTextCache = new Map();
    for (const id of spineIds) {
      const m = manifest.get(id);
      if (!m || !m.overlay) continue;
      const smilItem = manifest.get(m.overlay);
      if (!smilItem) continue;
      const smilXml = await readEntryText(smilItem.href);
      if (!smilXml) continue;
      const smilDir = smilItem.href.includes('/') ? smilItem.href.slice(0, smilItem.href.lastIndexOf('/')) : '';
      const smilDoc = dp.parseFromString(smilXml, 'application/xml');
      for (const par of smilDoc.querySelectorAll('par')) {
        const textEl = par.querySelector('text');
        const audioEl = par.querySelector('audio');
        if (!textEl || !audioEl) continue;
        const src = textEl.getAttribute('src') || '';
        const [relFile, fragId] = src.split('#');
        const targetPath = resolveZipPath(smilDir, relFile);
        let doc = xhtmlTextCache.get(targetPath);
        if (!doc) {
          const x = await readEntryText(targetPath);
          doc = x ? dp.parseFromString(x, 'application/xhtml+xml') : null;
          xhtmlTextCache.set(targetPath, doc);
        }
        const txt = (fragId && doc?.getElementById(fragId)?.textContent || '').replace(/\s+/g, ' ').trim();
        if (!txt) continue;
        cues.push({
          startMs: parseSmilTimeMs(audioEl.getAttribute('clipBegin')),
          endMs: parseSmilTimeMs(audioEl.getAttribute('clipEnd')),
          text: txt,
        });
      }
    }
    if (cues.length > 0) return { cues: cues.sort((a, b) => a.startMs - b.startMs), mode: 'smil' };
  }

  // Standard EPUB: parse each spine chapter separately for per-chapter sync
  const epubChapters = [];
  for (const id of spineIds) {
    const m = manifest.get(id);
    if (!m || !/\.(xhtml|html|htm)$/i.test(m.href)) continue;
    const html = await readEntryText(m.href);
    if (!html) continue;
    const doc = dp.parseFromString(html, 'text/html');
    const headingEl = doc.querySelector('h1, h2, title');
    const heading = (headingEl?.textContent || m.href.split('/').pop() || '').replace(/\s+/g, ' ').trim();
    const paragraphs = [];
    for (const el of doc.querySelectorAll('h1, h2, h3, h4, p, li, blockquote')) {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 2) {
        paragraphs.push({ text: t, isHeading: /^H[1-4]$/.test(el.tagName) });
      }
    }
    if (paragraphs.length > 0) {
      epubChapters.push({
        heading,
        normKey: normalizeChapterKey(heading, book?.title || ''),
        hrefKey: normalizeChapterKey((m.href.split('/').pop() || '').replace(/\.(xhtml|html|htm)$/i, ''), book?.title || ''),
        paragraphs,
        isMatter: isFrontOrBackMatter(heading) || paragraphs.length <= 2 && isFrontOrBackMatter(m.href.split('/').pop() || ''),
      });
    }
  }
  if (epubChapters.length === 0) throw new Error('No readable text found in EPUB');

  const audioChapters = (book && Array.isArray(book.chapters) ? book.chapters : []).filter((c) => (c.end_ms || 0) > (c.start_ms || 0));

  if (audioChapters.length > 0) {
    const usedEpub = new Set();
    let matchedCount = 0;

    // Tier 1: Normalized title/number match per audio chapter
    const mapping = audioChapters.map((ac) => {
      if (isFrontOrBackMatter(ac.title)) return null;
      const aKey = normalizeChapterKey(ac.title, book?.title || '');
      let bestIdx = -1;
      let bestScore = 0;
      for (let i = 0; i < epubChapters.length; i++) {
        if (usedEpub.has(i) || epubChapters[i].isMatter) continue;
        const sc = Math.max(
          chapterMatchScore(aKey, epubChapters[i].normKey),
          chapterMatchScore(aKey, epubChapters[i].hrefKey)
        );
        if (sc > bestScore) {
          bestScore = sc;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0 && bestScore >= 40) {
        usedEpub.add(bestIdx);
        matchedCount++;
        return bestIdx;
      }
      return null;
    });

    // Tier 2: Content-only sequential order fallback if title matching found < 2 chapters
    if (matchedCount < 2) {
      const storyAudio = audioChapters.map((ac, i) => ({ ac, i })).filter((x) => !isFrontOrBackMatter(x.ac.title));
      const storyEpub = epubChapters.map((ec, i) => ({ ec, i })).filter((x) => !x.ec.isMatter);
      const count = Math.min(storyAudio.length, storyEpub.length);
      if (count >= 1) {
        for (let k = 0; k < count; k++) {
          mapping[storyAudio[k].i] = storyEpub[k].i;
        }
        matchedCount = count;
      }
    }

    if (matchedCount > 0) {
      const chapterCues = buildCuesFromChapterMap(audioChapters, epubChapters, mapping);
      if (chapterCues.length > 0) {
        return {
          cues: chapterCues,
          mode: `chapter (${matchedCount} matched)`,
          epubChapters: epubChapters.map((ec) => ({ heading: ec.heading, paragraphs: ec.paragraphs })),
          chapterMap: mapping,
        };
      }
    }
  }

  // Tier 3: Whole-book proportional fallback
  const flatParagraphs = epubChapters.flatMap((c) => c.paragraphs);
  const totalMs = Math.max(
    (book && book.durationMs) || 0,
    Number.isFinite(ui.audio.duration) ? Math.round(ui.audio.duration * 1000) : 0,
    flatParagraphs.length * 4000
  );
  return {
    cues: distributeParagraphsOverRange(flatParagraphs, 0, totalMs),
    mode: 'proportional',
    epubChapters: epubChapters.map((ec) => ({ heading: ec.heading, paragraphs: ec.paragraphs })),
    chapterMap: [],
  };
}

function buildCuesFromChapterMap(audioChapters, epubChapters, mapping) {
  const chapterCues = [];
  for (let i = 0; i < audioChapters.length; i++) {
    const ac = audioChapters[i];
    const eIdx = mapping[i];
    if (eIdx === null || eIdx === undefined || !epubChapters[eIdx]) continue;
    const distributed = distributeParagraphsOverRange(epubChapters[eIdx].paragraphs, ac.start_ms, ac.end_ms, i);
    chapterCues.push(...distributed);
  }
  return chapterCues.sort((a, b) => a.startMs - b.startMs);
}

function openChapterMapModal() {
  const book = getActiveBook();
  if (!book || !Array.isArray(book.epubChapters) || book.epubChapters.length === 0) return;
  const audioChapters = (book.chapters || []).filter((c) => (c.end_ms || 0) > (c.start_ms || 0));
  if (audioChapters.length === 0) {
    setToast('This audiobook has no chapters to map.', 'error');
    return;
  }
  const curMap = Array.isArray(book.chapterMap) ? book.chapterMap.slice() : audioChapters.map(() => null);
  ui.mapRows.innerHTML = '';

  const selects = [];
  audioChapters.forEach((ac, ai) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:center;font-size:0.82rem;';
    const lbl = document.createElement('div');
    lbl.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text);';
    lbl.title = ac.title;
    lbl.textContent = `${fmtTime(ac.start_ms / 1000)} · ${ac.title || `Ch. ${ai + 1}`}`;

    const sel = document.createElement('select');
    sel.className = 'select';
    sel.style.cssText = 'padding:5px 7px;font-size:0.8rem;';
    const noneOpt = document.createElement('option');
    noneOpt.value = '';
    noneOpt.textContent = '— Skip —';
    sel.append(noneOpt);
    book.epubChapters.forEach((ec, ei) => {
      const opt = document.createElement('option');
      opt.value = String(ei);
      opt.textContent = `${ei + 1}. ${ec.heading.slice(0, 42)}`;
      sel.append(opt);
    });
    if (curMap[ai] !== null && curMap[ai] !== undefined) {
      sel.value = String(curMap[ai]);
    }

    // Auto-cascade: selecting EPUB chapter E for audio chapter A fills A+1..end in sequence
    sel.addEventListener('change', () => {
      if (sel.value === '') return;
      const startE = Number(sel.value);
      for (let k = ai + 1; k < selects.length; k++) {
        const nextE = startE + (k - ai);
        selects[k].value = nextE < book.epubChapters.length ? String(nextE) : '';
      }
    });

    selects.push(sel);
    row.append(lbl, sel);
    ui.mapRows.append(row);
  });

  ui.mapModal._selects = selects;
  ui.mapModal._audioChapters = audioChapters;
  ui.mapModal.classList.remove('hidden');
}

async function attachTranscriptToActiveBook(file) {
  const book = getActiveBook();
  if (!book) {
    setToast('Open an audiobook first before attaching a transcript or EPUB.', 'error');
    return;
  }
  try {
    if (/\.epub$/i.test(file.name)) {
      setToast(`Extracting ${file.name}…`);
      const { cues, mode, epubChapters, chapterMap } = await parseEpubToCues(file, book);
      book.transcript = cues;
      book.transcriptName = file.name;
      if (epubChapters) book.epubChapters = epubChapters;
      if (chapterMap) book.chapterMap = chapterMap;
      await idbPut(STORE_BOOKS, book);
      state.lyricsMode = true;
      state.activeCueIdx = -1;
      renderStageCoverOrLyrics(book);
      setToast(
        mode === 'smil'
          ? `Attached ${cues.length} exact SMIL-synced lines from ${file.name}`
          : mode.startsWith('chapter')
            ? `Attached ${cues.length} EPUB lines with per-${mode} sync`
            : `Attached ${cues.length} EPUB paragraphs (whole-book scroll sync)`,
        'ok'
      );
      return;
    }
    const text = await file.text();
    const cues = parseTranscriptFile(file.name, text);
    if (cues.length === 0) {
      setToast('No timed lines found in transcript file.', 'error');
      return;
    }
    book.transcript = cues;
    book.transcriptName = file.name;
    await idbPut(STORE_BOOKS, book);
    state.lyricsMode = true;
    state.activeCueIdx = -1;
    renderStageCoverOrLyrics(book);
    setToast(`Attached ${cues.length} synced lines from ${file.name}`, 'ok');
  } catch (err) {
    setToast(`Could not parse transcript: ${err.message}`, 'error');
  }
}

function renderStageCoverOrLyrics(book) {
  ui.coverFrame.classList.toggle('lyrics-mode', state.lyricsMode);
  ui.coverFrame.innerHTML = '';

  if (state.lyricsMode) {
    const cues = (book && Array.isArray(book.transcript) && book.transcript) || [];
    if (cues.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'lyrics-empty';
      const msg = document.createElement('div');
      msg.textContent = 'No synced transcript (.srt / .vtt / .lrc / .epub) attached yet.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm btn-primary';
      btn.textContent = '+ Attach .SRT / .VTT / .LRC / .EPUB';
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        ui.subtitleInput.click();
      });
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'btn btn-sm btn-ghost';
      back.textContent = 'Back to cover';
      back.addEventListener('click', (e) => {
        e.stopPropagation();
        state.lyricsMode = false;
        renderStageCoverOrLyrics(book);
      });
      empty.append(msg, btn, back);
      ui.coverFrame.append(empty);
      return;
    }

    const scroller = document.createElement('div');
    scroller.className = 'lyrics-view';
    cues.forEach((cue, i) => {
      const line = document.createElement('button');
      line.type = 'button';
      line.className = 'lyrics-line';
      line.dataset.idx = String(i);
      line.textContent = cue.text;
      line.addEventListener('click', (e) => {
        e.stopPropagation();
        if (state.resyncMode) {
          recalibrateFromCue(i);
        } else {
          seekBookGlobal(cue.startMs / 1000, true);
        }
      });
      scroller.append(line);
    });
    const hint = document.createElement('span');
    hint.className = 'lyrics-hint';
    hint.textContent = 'Tap to show cover';
    ui.coverFrame.append(scroller, hint);
    if (book && Array.isArray(book.epubChapters) && book.epubChapters.length > 0) {
      const mapBtn = document.createElement('button');
      mapBtn.type = 'button';
      mapBtn.className = 'btn btn-sm';
      mapBtn.style.cssText = 'position:absolute;bottom:8px;left:10px;padding:3px 9px;font-size:0.72rem;border-radius:999px;background:rgba(13,15,20,0.82);backdrop-filter:blur(6px);';
      mapBtn.textContent = 'Map chapters';
      mapBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openChapterMapModal();
      });
      ui.coverFrame.append(mapBtn);
    }
    const ffBtn = document.createElement('button');
    ffBtn.type = 'button';
    ffBtn.className = 'btn btn-sm';
    ffBtn.style.cssText = 'position:absolute;top:8px;right:10px;padding:3px 9px;font-size:0.72rem;border-radius:999px;background:rgba(13,15,20,0.82);backdrop-filter:blur(6px);';
    ffBtn.textContent = '📖 Free-Flow';
    ffBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openFreeFlowReader();
    });
    ui.coverFrame.append(ffBtn);
    const resyncBtn = document.createElement('button');
    resyncBtn.type = 'button';
    resyncBtn.className = `btn btn-sm${state.resyncMode ? ' btn-primary' : ''}`;
    resyncBtn.style.cssText = 'position:absolute;top:8px;left:10px;padding:3px 9px;font-size:0.72rem;border-radius:999px;backdrop-filter:blur(6px);';
    resyncBtn.textContent = state.resyncMode ? 'Tap spoken line…' : '◎ Re-sync';
    resyncBtn.title = 'Tap the line you currently hear to re-calibrate chapter timing';
    resyncBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.resyncMode = !state.resyncMode;
      renderStageCoverOrLyrics(book);
      if (state.resyncMode) setToast('Tap the paragraph you currently hear to re-sync.');
    });
    ui.coverFrame.append(resyncBtn);
    state.activeCueIdx = -1;
    syncLyricsHighlight(book);
    return;
  }

  if (book && book.coverBlob) {
    if (!state.activeCoverUrl) state.activeCoverUrl = URL.createObjectURL(book.coverBlob);
    const img = document.createElement('img');
    img.src = state.activeCoverUrl;
    img.alt = book.title;
    ui.coverFrame.append(img);
  } else {
    ui.coverFrame.innerHTML = `<div class="cover-placeholder">${book && book.format?.startsWith('mp3') ? '🎵' : '🎧'}</div>`;
  }
  if (book && Array.isArray(book.transcript) && book.transcript.length > 0) {
    const hint = document.createElement('span');
    hint.className = 'lyrics-hint';
    hint.textContent = 'Tap for live transcript';
    ui.coverFrame.append(hint);
  }
}

function syncLyricsHighlight(book) {
  if (!state.lyricsMode || !book || !Array.isArray(book.transcript) || book.transcript.length === 0) return;
  const ms = getGlobalTimeSec(book) * 1000;
  const cues = book.transcript;
  let idx = -1;
  for (let i = 0; i < cues.length; i++) {
    if (ms >= cues[i].startMs) idx = i;
    else break;
  }
  if (idx === state.activeCueIdx) return;
  state.activeCueIdx = idx;
  const scroller = ui.coverFrame.querySelector('.lyrics-view');
  if (!scroller) return;
  const nodes = scroller.querySelectorAll('.lyrics-line');
  nodes.forEach((n, i) => {
    n.classList.toggle('active', i === idx);
    n.classList.toggle('past', i < idx);
  });
  if (idx >= 0 && nodes[idx]) {
    nodes[idx].scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
}

async function refreshStorageEstimate() {
  if (!ui.storageUsageText || !navigator.storage?.estimate) return;
  try {
    const est = await navigator.storage.estimate();
    const used = est.usage || 0;
    const quota = est.quota || 0;
    const pct = quota > 0 ? Math.min(100, (used / quota) * 100) : 0;
    ui.storageUsageText.textContent = quota > 0
      ? `Storage: ${fmtBytes(used)} / ${fmtBytes(quota)} (${pct.toFixed(1)}%)`
      : `Storage used: ${fmtBytes(used)}`;
    if (ui.storageUsageMeter) ui.storageUsageMeter.style.width = `${pct.toFixed(1)}%`;
  } catch {
    ui.storageUsageText.textContent = 'Storage estimate unavailable';
  }
}

async function clearBookAudioCacheOnly(book) {
  if (!book) return false;
  let removed = false;
  if (book.opfsDir) {
    await removeOpfsDir(book.opfsDir);
    if (!book.isRemoteZip) book.opfsDir = null;
    removed = true;
  }
  if (book.opfsName) {
    await removeOpfsFile(book.opfsName);
    book.opfsName = null;
    removed = true;
  }
  if (Array.isArray(book.tracks)) {
    for (const t of book.tracks) {
      if (t.opfsPath) {
        t.opfsPath = null;
        removed = true;
      }
    }
  }
  if (removed) {
    book.bytesDownloaded = 0;
    book.offlineReady = false;
    if (book.source === 'opfs') book.source = 'local';
    await idbPut(STORE_BOOKS, book);
  }
  return removed;
}

async function clearAllAudioCache() {
  let count = 0;
  for (const b of state.books) {
    if (await clearBookAudioCacheOnly(b)) count++;
  }
  if (state.preloadedTrack?.url) {
    URL.revokeObjectURL(state.preloadedTrack.url);
    state.preloadedTrack = null;
  }
  await refreshStorageEstimate();
  renderLibrary();
  const active = getActiveBook();
  if (active) updateOfflineUI(active);
  setToast(
    count > 0
      ? `Cleared offline audio for ${count} book(s) — progress & notes kept.`
      : 'No offline audio cache to clear.',
    'ok'
  );
}

// ---------------- Byte-Range Adapters ----------------
function makeFileReader(file) {
  return {
    size: file.size,
    async read(start, endInclusive) {
      const safeEnd = Math.min(endInclusive + 1, file.size);
      const buf = await file.slice(start, safeEnd).arrayBuffer();
      return new Uint8Array(buf);
    },
  };
}

function makeUrlReader(url, totalSize) {
  return {
    size: totalSize,
    async read(start, endInclusive) {
      const safeEnd = Math.min(endInclusive, totalSize - 1);
      const res = await fetch(url, {
        headers: { Range: `bytes=${start}-${safeEnd}` },
      });
      if (!res.ok && res.status !== 206) {
        throw new Error(`Range request failed: HTTP ${res.status}`);
      }
      const buf = await res.arrayBuffer();
      return new Uint8Array(buf);
    },
  };
}

function parseAtomHeaderJsFallback(hdr) {
  if (hdr.byteLength < 8) return null;
  const dv = new DataView(hdr.buffer, hdr.byteOffset, hdr.byteLength);
  let size = dv.getUint32(0, false);
  const type = String.fromCharCode(hdr[4], hdr[5], hdr[6], hdr[7]);
  if (size === 1 && hdr.byteLength >= 16) {
    size = Number(dv.getBigUint64(8, false));
  }
  return { type, size };
}

async function parseBookFromReader(reader, fileNameHint) {
  const isMp3 = /\.mp3$/i.test(fileNameHint || '');
  const headLen = Math.min(32, reader.size);
  const head = await reader.read(0, headLen - 1);

  // Check for MP3 ID3 header
  if ((head.byteLength >= 3 && head[0] === 73 && head[1] === 68 && head[2] === 51) || isMp3) {
    if (head.byteLength >= 10 && head[0] === 73 && head[1] === 68 && head[2] === 51) {
      const synch = ((head[6] & 127) << 21) | ((head[7] & 127) << 14) | ((head[8] & 127) << 7) | (head[9] & 127);
      const readLen = Math.min(reader.size, Math.min(10 + synch, 4 * 1024 * 1024));
      const tagBytes = await reader.read(0, readLen - 1);
      const parsed = callWasmJson('bb_parse_id3', tagBytes, 32768);
      if (parsed) {
        let coverBlob = null;
        if (parsed.cover && parsed.cover.length > 0 && parsed.cover.offset + parsed.cover.length <= tagBytes.byteLength) {
          coverBlob = new Blob([tagBytes.slice(parsed.cover.offset, parsed.cover.offset + parsed.cover.length)], {
            type: parsed.cover.mime || 'image/jpeg',
          });
        }
        return { parsed, coverBlob };
      }
    }
    return {
      parsed: { format: 'mp3', title: cleanFileName(fileNameHint), author: '', album: '', narrator: '', year: '', duration_ms: 0, cover: null, chapters: [] },
      coverBlob: null,
    };
  }

  // MP4 / M4B: walk top-level atoms via Blood Wasm
  let pos = 0;
  let moovOffset = -1;
  let moovSize = 0;
  for (let i = 0; i < 24 && pos < reader.size; i++) {
    const hdrBytes = await reader.read(pos, Math.min(pos + 15, reader.size - 1));
    if (hdrBytes.byteLength < 8) break;
    const atom = callWasmJson('bb_parse_atom_header', hdrBytes, 1024) || parseAtomHeaderJsFallback(hdrBytes);
    if (!atom || atom.size < 8) break;
    if (atom.type === 'moov') {
      moovOffset = pos;
      moovSize = atom.size;
      break;
    }
    pos += atom.size;
  }

  if (moovOffset >= 0 && moovSize > 0 && moovSize <= 24 * 1024 * 1024) {
    setToast(`Parsing ${fmtBytes(moovSize)} moov atom in Blood Wasm…`);
    const moovBytes = await reader.read(moovOffset, moovOffset + moovSize - 1);
    const parsed = callWasmJson('bb_parse_moov', moovBytes, 131072);
    if (parsed) {
      // Fallback: QuickTime `chap` text/sbtl track whose sample strings live in `mdat` (parallel concurrency 6)
      if ((!parsed.chapters || parsed.chapters.length === 0) && Array.isArray(parsed.chap_track) && parsed.chap_track.length > 0) {
        setToast(`Reading ${parsed.chap_track.length} QuickTime chapter titles…`);
        const samples = parsed.chap_track;
        const chapters = new Array(samples.length).fill(null);
        let cursor = 0;
        const workers = Math.min(6, samples.length);
        await Promise.all(Array.from({ length: workers }, async () => {
          while (true) {
            const i = cursor++;
            if (i >= samples.length) break;
            const s = samples[i];
            if (!s || s.length <= 0 || s.offset + s.length > reader.size) continue;
            const raw = await reader.read(s.offset, s.offset + s.length - 1);
            const title = callWasmText('bb_decode_qt_text', raw, Math.max(256, raw.byteLength * 2)) || `Chapter ${i + 1}`;
            chapters[i] = { title: title.trim() || `Chapter ${i + 1}`, start_ms: s.start_ms, end_ms: s.end_ms };
          }
        }));
        parsed.chapters = chapters.filter(Boolean);
      }
      let coverBlob = null;
      if (parsed.cover && parsed.cover.length > 0 && parsed.cover.offset + parsed.cover.length <= moovBytes.byteLength) {
        coverBlob = new Blob([moovBytes.slice(parsed.cover.offset, parsed.cover.offset + parsed.cover.length)], {
          type: parsed.cover.mime || 'image/jpeg',
        });
      }
      return { parsed, coverBlob };
    }
  }

  return {
    parsed: { format: 'm4b', title: cleanFileName(fileNameHint), author: '', album: '', narrator: '', year: '', duration_ms: 0, cover: null, chapters: [] },
    coverBlob: null,
  };
}

// ---------------- IndexedDB ----------------
function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_BOOKS)) {
        db.createObjectStore(STORE_BOOKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_BOOKMARKS)) {
        db.createObjectStore(STORE_BOOKMARKS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_STATS)) {
        db.createObjectStore(STORE_STATS, { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains(STORE_HANDLES)) {
        db.createObjectStore(STORE_HANDLES, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbAll(storeName) {
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function idbPut(storeName, value) {
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function idbDelete(storeName, key) {
  return new Promise((resolve, reject) => {
    const tx = state.db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ---------------- OPFS Storage ----------------
async function opfsSupported() {
  return Boolean(navigator.storage && navigator.storage.getDirectory);
}

async function getOpfsFileHandle(name, create = false) {
  const root = await navigator.storage.getDirectory();
  return root.getFileHandle(name, { create });
}

async function saveFileToOpfs(bookId, file) {
  if (!(await opfsSupported())) return null;
  const opfsName = `${bookId}.${file.name.toLowerCase().endsWith('.mp3') ? 'mp3' : 'm4b'}`;
  const fh = await getOpfsFileHandle(opfsName, true);
  const writable = await fh.createWritable();
  await writable.write(file);
  await writable.close();
  return opfsName;
}

async function readOpfsFile(opfsName) {
  if (!(await opfsSupported()) || !opfsName) return null;
  try {
    const fh = await getOpfsFileHandle(opfsName, false);
    return await fh.getFile();
  } catch {
    return null;
  }
}

async function removeOpfsFile(opfsName) {
  if (!(await opfsSupported()) || !opfsName) return;
  try {
    const root = await navigator.storage.getDirectory();
    if (opfsName.includes('/')) {
      const [dirName, fileName] = opfsName.split('/');
      const dir = await root.getDirectoryHandle(dirName, { create: false });
      await dir.removeEntry(fileName);
    } else {
      await root.removeEntry(opfsName);
    }
  } catch {}
}

async function saveTrackToOpfs(bookId, idx, file) {
  if (!(await opfsSupported())) return null;
  const root = await navigator.storage.getDirectory();
  const dir = await root.getDirectoryHandle(bookId, { create: true });
  const fileName = `${String(idx).padStart(3, '0')}.mp3`;
  const fh = await dir.getFileHandle(fileName, { create: true });
  const writable = await fh.createWritable();
  await writable.write(file);
  await writable.close();
  return `${bookId}/${fileName}`;
}

async function readOpfsPath(opfsPath) {
  if (!(await opfsSupported()) || !opfsPath) return null;
  try {
    const root = await navigator.storage.getDirectory();
    if (opfsPath.includes('/')) {
      const [dirName, fileName] = opfsPath.split('/');
      const dir = await root.getDirectoryHandle(dirName, { create: false });
      const fh = await dir.getFileHandle(fileName, { create: false });
      return await fh.getFile();
    }
    const fh = await root.getFileHandle(opfsPath, { create: false });
    return await fh.getFile();
  } catch {
    return null;
  }
}

async function removeOpfsDir(dirName) {
  if (!(await opfsSupported()) || !dirName) return;
  try {
    const root = await navigator.storage.getDirectory();
    await root.removeEntry(dirName, { recursive: true });
  } catch {}
}

function probeAudioDurationMs(fileOrUrl) {
  return new Promise((resolve) => {
    const a = new Audio();
    a.preload = 'metadata';
    const isFile = fileOrUrl instanceof Blob;
    const url = isFile ? URL.createObjectURL(fileOrUrl) : fileOrUrl;
    let settled = false;
    const done = (ms) => {
      if (settled) return;
      settled = true;
      a.src = '';
      if (isFile) URL.revokeObjectURL(url);
      resolve(ms);
    };
    const timer = setTimeout(() => done(0), 6000);
    a.addEventListener('loadedmetadata', () => {
      clearTimeout(timer);
      done(Number.isFinite(a.duration) ? Math.round(a.duration * 1000) : 0);
    }, { once: true });
    a.addEventListener('error', () => {
      clearTimeout(timer);
      done(0);
    }, { once: true });
    a.src = url;
  });
}

function naturalSortFiles(files) {
  return Array.from(files).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
  );
}

function rebuildMultiChapters(book) {
  let cursorMs = 0;
  const chapters = [];
  for (const t of book.tracks || []) {
    t.startMs = cursorMs;
    const dur = Math.max(0, t.durationMs || 0);
    t.endMs = cursorMs + dur;
    chapters.push({ title: t.title || cleanFileName(t.fileName), start_ms: t.startMs, end_ms: t.endMs, trackIdx: t.index });
    cursorMs += dur;
  }
  book.durationMs = cursorMs;
  book.chapters = chapters;
}

// ---------------- Resumable URL Download to OPFS ----------------
async function startResumableDownload(book) {
  if (!(await opfsSupported())) {
    setToast('OPFS is not supported in this browser.', 'error');
    return;
  }
  const existing = state.downloads.get(book.id);
  if (existing && existing.running) {
    existing.abortController.abort();
    return;
  }
  const abortController = new AbortController();
  state.downloads.set(book.id, { abortController, running: true });
  updateOfflineUI(book);

  try {
    const ext = book.format === 'mp3' ? 'mp3' : 'm4b';
    const opfsName = book.opfsName || `${book.id}.${ext}`;
    const fh = await getOpfsFileHandle(opfsName, true);
    let currentSize = 0;
    try {
      const f = await fh.getFile();
      currentSize = f.size;
    } catch {}

    const headers = {};
    if (currentSize > 0) {
      headers.Range = `bytes=${currentSize}-`;
      if (book.etag) headers['If-Range'] = book.etag;
    }

    const res = await fetch(book.url, { headers, signal: abortController.signal });
    if (res.status === 200 && currentSize > 0) {
      // Server ignored Range or file changed -> restart cleanly
      currentSize = 0;
    } else if (res.status !== 206 && res.status !== 200) {
      throw new Error(`HTTP ${res.status}`);
    }

    const cr = res.headers.get('content-range');
    let totalBytes = book.totalBytes || 0;
    if (cr) {
      const m = cr.match(/\/(\d+)$/);
      if (m) totalBytes = Number(m[1]);
    } else if (res.status === 200) {
      const cl = Number(res.headers.get('content-length') || 0);
      if (cl > 0) totalBytes = cl;
    }

    const writable = await fh.createWritable({ keepExistingData: currentSize > 0 });
    if (currentSize > 0) await writable.seek(currentSize);

    const reader = res.body.getReader();
    let downloaded = currentSize;
    let lastUi = 0;

    book.opfsName = opfsName;
    book.totalBytes = totalBytes;
    book.etag = res.headers.get('etag') || book.etag || '';

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      await writable.write(value);
      downloaded += value.byteLength;
      book.bytesDownloaded = downloaded;
      const now = performance.now();
      if (now - lastUi > 180) {
        lastUi = now;
        await idbPut(STORE_BOOKS, book);
        if (state.activeBookId === book.id) updateOfflineUI(book);
      }
    }

    await writable.close();
    book.bytesDownloaded = downloaded;
    book.offlineReady = true;
    await idbPut(STORE_BOOKS, book);
    setToast(`Saved offline (${fmtBytes(downloaded)})`, 'ok');
    renderLibrary();
  } catch (err) {
    if (err.name === 'AbortError') {
      setToast('Download paused — progress saved, resume anytime.');
    } else {
      console.error(err);
      setToast(`Download failed: ${err.message}`, 'error');
    }
  } finally {
    state.downloads.delete(book.id);
    if (state.activeBookId === book.id) updateOfflineUI(book);
  }
}

// ---------------- Add Local File & URL ----------------
async function addLocalFile(file) {
  setToast(`Reading ${file.name}…`);
  try {
    const reader = makeFileReader(file);
    const { parsed, coverBlob } = await parseBookFromReader(reader, file.name);
    const id = makeId();
    let opfsName = null;
    try {
      opfsName = await saveFileToOpfs(id, file);
    } catch (e) {
      console.warn('OPFS save skipped:', e);
    }
    const book = {
      id,
      source: opfsName ? 'opfs' : 'local',
      opfsName,
      fileName: file.name,
      url: null,
      etag: '',
      totalBytes: file.size,
      bytesDownloaded: file.size,
      offlineReady: Boolean(opfsName),
      format: parsed.format || (file.name.toLowerCase().endsWith('.mp3') ? 'mp3' : 'm4b'),
      title: parsed.title || cleanFileName(file.name),
      author: parsed.author || '',
      album: parsed.album || '',
      narrator: parsed.narrator || '',
      year: parsed.year || '',
      durationMs: parsed.duration_ms || 0,
      chapters: parsed.chapters || [],
      transcript: Array.isArray(parsed.lyrics) && parsed.lyrics.length > 0
        ? parsed.lyrics.map((l) => ({ startMs: l.start_ms || 0, endMs: 0, text: l.text || '' }))
        : undefined,
      coverBlob,
      positionSec: 0,
      playbackRate: 1,
      addedAt: Date.now(),
    };
    await idbPut(STORE_BOOKS, book);
    state.books.unshift(book);
    renderLibrary();
    await selectBook(book.id, opfsName ? null : file);
    setToast(`Loaded "${book.title}" · ${book.chapters.length} chapters`, 'ok');
  } catch (err) {
    console.error(err);
    setToast(`Could not open file: ${err.message}`, 'error');
  }
}

async function addMultiMp3Files(fileList) {
  const sorted = naturalSortFiles(fileList).filter((f) => /\.mp3$/i.test(f.name) || f.type === 'audio/mpeg');
  if (sorted.length === 0) return;
  if (sorted.length === 1) {
    await addLocalFile(sorted[0]);
    return;
  }
  setToast(`Grouping ${sorted.length} MP3 tracks into one audiobook…`);
  try {
    const id = makeId();
    const firstParsed = await parseBookFromReader(makeFileReader(sorted[0]), sorted[0].name);
    const meta0 = firstParsed.parsed || {};
    const coverBlob = firstParsed.coverBlob || null;
    const tracks = [];
    let allSavedToOpfs = true;
    let totalBytes = 0;

    for (let i = 0; i < sorted.length; i++) {
      const f = sorted[i];
      totalBytes += f.size;
      setToast(`Indexing track ${i + 1}/${sorted.length}: ${f.name}…`);
      let tMeta = null;
      try {
        const res = await parseBookFromReader(makeFileReader(f), f.name);
        tMeta = res.parsed;
      } catch {}
      const durationMs = await getMp3DurationFast(f);
      let opfsPath = null;
      try {
        opfsPath = await saveTrackToOpfs(id, i, f);
      } catch {
        allSavedToOpfs = false;
      }
      tracks.push({
        index: i,
        title: (tMeta && tMeta.title) || cleanFileName(f.name),
        fileName: f.name,
        url: null,
        opfsPath,
        durationMs,
        startMs: 0,
        endMs: 0,
      });
    }

    if (!allSavedToOpfs) {
      state.transientMultiFiles.set(id, sorted);
    }

    const book = {
      id,
      source: allSavedToOpfs ? 'opfs' : 'local',
      opfsDir: allSavedToOpfs ? id : null,
      opfsName: null,
      fileName: sorted[0].name,
      url: null,
      etag: '',
      totalBytes,
      bytesDownloaded: totalBytes,
      offlineReady: allSavedToOpfs,
      format: 'mp3-multi',
      title: meta0.album || meta0.title || cleanFileName(sorted[0].name).replace(/\s*[-_]*\s*(ch(apter)?|part|track)?\s*\d+$/i, '').trim() || 'MP3 Audiobook',
      author: meta0.author || '',
      album: meta0.album || '',
      narrator: meta0.narrator || '',
      year: meta0.year || '',
      durationMs: 0,
      tracks,
      chapters: [],
      coverBlob,
      positionSec: 0,
      activeTrackIdx: 0,
      playbackRate: 1,
      addedAt: Date.now(),
    };
    rebuildMultiChapters(book);
    await idbPut(STORE_BOOKS, book);
    state.books.unshift(book);
    renderLibrary();
    await selectBook(book.id);
    setToast(`Added "${book.title}" · ${tracks.length} tracks`, 'ok');
  } catch (err) {
    console.error(err);
    setToast(`Could not import multi-MP3 book: ${err.message}`, 'error');
  }
}

async function addM3uPlaylist(rawUrl) {
  const res = await fetch(rawUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const tracks = [];
  let pendingTitle = '';
  let idx = 0;
  for (const line of lines) {
    if (line.startsWith('#EXTINF:')) {
      const comma = line.indexOf(',');
      pendingTitle = comma >= 0 ? line.slice(comma + 1).trim() : '';
    } else if (!line.startsWith('#')) {
      const resolvedUrl = new URL(line, rawUrl).toString();
      const name = decodeURIComponent(new URL(resolvedUrl).pathname.split('/').pop() || `track-${idx + 1}.mp3`);
      tracks.push({
        index: idx,
        title: pendingTitle || cleanFileName(name),
        fileName: name,
        url: resolvedUrl,
        opfsPath: null,
        durationMs: 0,
        startMs: 0,
        endMs: 0,
      });
      pendingTitle = '';
      idx++;
    }
  }
  if (tracks.length === 0) throw new Error('Playlist contains no track URLs');

  const u = new URL(rawUrl);
  const bookTitle = cleanFileName(decodeURIComponent(u.pathname.split('/').pop() || 'MP3 Playlist').replace(/\.m3u8?$/i, ''));
  const book = {
    id: makeId(),
    source: 'url',
    opfsDir: null,
    opfsName: null,
    fileName: bookTitle,
    url: rawUrl,
    etag: '',
    supportsRange: true,
    totalBytes: 0,
    bytesDownloaded: 0,
    offlineReady: false,
    format: 'mp3-multi',
    title: bookTitle,
    author: '',
    album: '',
    narrator: '',
    year: '',
    durationMs: 0,
    tracks,
    chapters: [],
    coverBlob: null,
    positionSec: 0,
    activeTrackIdx: 0,
    playbackRate: 1,
    addedAt: Date.now(),
  };
  rebuildMultiChapters(book);
  await idbPut(STORE_BOOKS, book);
  state.books.unshift(book);
  renderLibrary();
  await selectBook(book.id);
  setToast(`Loaded playlist "${book.title}" · ${tracks.length} tracks`, 'ok');
}

async function addUrlBook(rawUrl, startDownload = false) {
  const url = rawUrl.trim();
  if (!url) return;
  if (/\.m3u8?(\?|$)/i.test(url)) {
    setToast('Loading M3U playlist…');
    try {
      await addM3uPlaylist(url);
    } catch (err) {
      setToast(`Playlist load failed (check CORS): ${err.message}`, 'error');
    }
    return;
  }
  if (/\.zip(\?|$)/i.test(url)) {
    try {
      await addRemoteZipUrl(url);
    } catch (err) {
      setToast(`Remote ZIP failed (needs CORS + 206 Range): ${err.message}`, 'error');
    }
    return;
  }
  setToast('Probing URL for Range & CORS support…');
  try {
    const probeRes = await fetch(url, { headers: { Range: 'bytes=0-31' } });
    if (probeRes.status !== 206 && probeRes.status !== 200) {
      throw new Error(`HTTP ${probeRes.status}`);
    }
    const cr = probeRes.headers.get('content-range');
    let totalBytes = 0;
    if (cr) {
      const m = cr.match(/\/(\d+)$/);
      if (m) totalBytes = Number(m[1]);
    } else {
      totalBytes = Number(probeRes.headers.get('content-length') || 0);
    }
    const cd = probeRes.headers.get('content-disposition') || '';
    let fileName = '';
    const fnMatch = cd.match(/filename\*=UTF-8''([^;]+)|filename="([^"]+)"/i);
    if (fnMatch) fileName = decodeURIComponent(fnMatch[1] || fnMatch[2] || '');
    if (!fileName) {
      const u = new URL(url);
      fileName = decodeURIComponent(u.pathname.split('/').pop() || 'audiobook.m4b');
    }

    const supportsRange = probeRes.status === 206 && totalBytes > 0;
    const etag = probeRes.headers.get('etag') || '';

    let parsed = { format: /\.mp3$/i.test(fileName) ? 'mp3' : 'm4b', title: cleanFileName(fileName), author: '', album: '', narrator: '', year: '', duration_ms: 0, chapters: [] };
    let coverBlob = null;

    if (supportsRange) {
      const reader = makeUrlReader(url, totalBytes);
      const res = await parseBookFromReader(reader, fileName);
      parsed = res.parsed;
      coverBlob = res.coverBlob;
    }

    const book = {
      id: makeId(),
      source: 'url',
      opfsName: null,
      fileName,
      url,
      etag,
      supportsRange,
      totalBytes,
      bytesDownloaded: 0,
      offlineReady: false,
      format: parsed.format || 'm4b',
      title: parsed.title || cleanFileName(fileName),
      author: parsed.author || '',
      album: parsed.album || '',
      narrator: parsed.narrator || '',
      year: parsed.year || '',
      durationMs: parsed.duration_ms || 0,
      chapters: parsed.chapters || [],
      transcript: Array.isArray(parsed.lyrics) && parsed.lyrics.length > 0
        ? parsed.lyrics.map((l) => ({ startMs: l.start_ms || 0, endMs: 0, text: l.text || '' }))
        : undefined,
      coverBlob,
      positionSec: 0,
      playbackRate: 1,
      addedAt: Date.now(),
    };

    await idbPut(STORE_BOOKS, book);
    state.books.unshift(book);
    renderLibrary();
    await selectBook(book.id);
    setToast(
      supportsRange
        ? `Ready! ${book.chapters.length} chapters parsed via HTTP Range`
        : 'URL loaded for streaming (server did not return 206 Range)',
      'ok'
    );
    if (startDownload && supportsRange) {
      startResumableDownload(book);
    }
  } catch (err) {
    console.error(err);
    setToast(`URL probe failed (check CORS / Range support): ${err.message}`, 'error');
  }
}

// ---------------- Rendering ----------------
function getActiveBook() {
  return state.books.find((b) => b.id === state.activeBookId) || null;
}

function renderLibrary() {
  if (state.books.length === 0) {
    ui.libraryList.innerHTML = `<div class="empty-state">Your library is empty. Open a local M4B/MP3 file or paste a resumable URL.</div>`;
    return;
  }
  ui.libraryList.innerHTML = '';
  for (const b of state.books) {
    const item = document.createElement('div');
    item.className = `book-item${b.id === state.activeBookId ? ' active' : ''}`;
    const thumb = document.createElement(b.coverBlob ? 'img' : 'div');
    thumb.className = 'book-thumb';
    if (b.coverBlob) {
      const url = URL.createObjectURL(b.coverBlob);
      thumb.src = url;
      thumb.alt = b.title;
      thumb.onload = () => URL.revokeObjectURL(url);
    } else {
      thumb.textContent = b.format === 'mp3' ? '🎵' : '🎧';
    }
    const meta = document.createElement('div');
    meta.className = 'book-meta';
    const totalSec = (b.durationMs || 0) / 1000;
    const pct = totalSec > 0 ? Math.min(100, Math.round(((b.positionSec || 0) / totalSec) * 100)) : 0;
    const badgeText = b.offlineReady ? 'OPFS' : b.source === 'url' ? 'URL' : 'LOCAL';
    const badgeClass = b.offlineReady ? 'badge ok' : b.source === 'url' ? 'badge accent' : 'badge';

    meta.innerHTML = `
      <div class="book-title"></div>
      <div class="book-sub"></div>
      <div class="badge-row">
        <span class="${badgeClass}">${badgeText}</span>
        <div class="mini-progress"><span style="width:${pct}%"></span></div>
      </div>
    `;
    meta.querySelector('.book-title').textContent = b.title;
    meta.querySelector('.book-sub').textContent = b.author || `${b.chapters.length} chapters`;

    item.append(thumb, meta);
    item.addEventListener('click', () => {
      selectBook(b.id);
      ui.leftPane.classList.remove('open');
    });
    ui.libraryList.append(item);
  }
  renderLibraryGrid();
}

function getBookProgressPct(b) {
  const totalSec = (b.durationMs || 0) / 1000;
  return totalSec > 0 ? Math.min(100, Math.round(((b.positionSec || 0) / totalSec) * 100)) : 0;
}

function renderLibraryGrid() {
  if (!ui.libraryGrid) return;
  const q = (ui.gridSearch?.value || '').trim().toLowerCase();
  const filter = state.gridFilter || 'all';
  const sort = ui.gridSort?.value || 'recent';

  let list = state.books.filter((b) => {
    const pct = getBookProgressPct(b);
    if (filter === 'opfs' && !b.offlineReady) return false;
    if (filter === 'url' && b.source !== 'url') return false;
    if (filter === 'local' && b.source !== 'local') return false;
    if (filter === 'finished' && pct < 98) return false;
    if (state.activeTag) {
      const tagLower = state.activeTag.toLowerCase();
      const bTags = (Array.isArray(b.tags) ? b.tags : []).map((t) => t.toLowerCase());
      const inSeries = (b.series || '').toLowerCase() === tagLower;
      if (!bTags.includes(tagLower) && !inSeries) return false;
    }
    if (q) {
      const hay = `${b.title || ''} ${b.author || ''} ${b.series || ''} ${(b.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Render dynamic Collection / Tag shelves
  if (ui.tagFilterRow) {
    const tagSet = new Set();
    for (const b of state.books) {
      if (b.series) tagSet.add(b.series);
      for (const t of b.tags || []) if (t) tagSet.add(t);
    }
    if (tagSet.size > 0) {
      ui.tagFilterRow.classList.remove('hidden');
      ui.tagFilterRow.innerHTML = '';
      const allTag = document.createElement('button');
      allTag.type = 'button';
      allTag.className = `pill-btn${!state.activeTag ? ' active' : ''}`;
      allTag.textContent = 'All Shelves';
      allTag.addEventListener('click', () => { state.activeTag = ''; renderLibraryGrid(); });
      ui.tagFilterRow.append(allTag);
      for (const tag of Array.from(tagSet).sort((a, b) => a.localeCompare(b))) {
        const tb = document.createElement('button');
        tb.type = 'button';
        tb.className = `pill-btn${state.activeTag === tag ? ' active' : ''}`;
        tb.textContent = tag;
        tb.addEventListener('click', () => {
          state.activeTag = state.activeTag === tag ? '' : tag;
          renderLibraryGrid();
        });
        ui.tagFilterRow.append(tb);
      }
    } else {
      ui.tagFilterRow.classList.add('hidden');
    }
  }

  // Update listening stats strip & storage manager
  const summary = computeStatsSummary();
  if (ui.statHours) ui.statHours.textContent = `${summary.hours}h`;
  if (ui.statStreak) ui.statStreak.textContent = `${summary.streak}d`;
  if (ui.statFinished) ui.statFinished.textContent = String(summary.finished);
  refreshStorageEstimate();

  // Update Continue Listening shelf
  const inProgress = state.books
    .filter((b) => {
      const p = getBookProgressPct(b);
      return p > 0 && p < 98;
    })
    .slice(0, 6);
  if (ui.continueRow && ui.continueScroll) {
    if (inProgress.length > 0 && !q && filter === 'all') {
      ui.continueRow.classList.remove('hidden');
      ui.continueScroll.innerHTML = '';
      for (const b of inProgress) {
        const chip = document.createElement('div');
        chip.className = 'book-item';
        const thumb = document.createElement(b.coverBlob ? 'img' : 'div');
        thumb.className = 'book-thumb';
        if (b.coverBlob) {
          const url = URL.createObjectURL(b.coverBlob);
          thumb.src = url;
          thumb.alt = b.title;
          thumb.onload = () => URL.revokeObjectURL(url);
        } else {
          thumb.textContent = b.format.startsWith('mp3') ? '🎵' : '🎧';
        }
        const meta = document.createElement('div');
        meta.className = 'book-meta';
        const pct = getBookProgressPct(b);
        meta.innerHTML = `<div class="book-title"></div><div class="book-sub">${pct}% complete</div><div class="mini-progress" style="margin-top:4px;"><span style="width:${pct}%"></span></div>`;
        meta.querySelector('.book-title').textContent = b.title;
        chip.append(thumb, meta);
        chip.addEventListener('click', () => {
          selectBook(b.id);
          ui.libraryOverlay.classList.add('hidden');
          setBottomNavActive('player');
        });
        ui.continueScroll.append(chip);
      }
    } else {
      ui.continueRow.classList.add('hidden');
    }
  }

  if (sort === 'title') {
    list = list.slice().sort((a, b) => (a.title || '').localeCompare(b.title || ''));
  } else if (sort === 'progress') {
    list = list.slice().sort((a, b) => getBookProgressPct(b) - getBookProgressPct(a));
  } else {
    list = list.slice().sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  }

  ui.libraryCount.textContent = `${state.books.length} ${state.books.length === 1 ? 'book' : 'books'}`;
  ui.libraryGrid.innerHTML = '';

  if (list.length === 0) {
    ui.libraryGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">No matching books found.</div>`;
    return;
  }

  for (const b of list) {
    const card = document.createElement('div');
    card.className = `grid-card${b.id === state.activeBookId ? ' active' : ''}`;

    const cover = document.createElement('div');
    cover.className = 'grid-cover';
    if (b.coverBlob) {
      const img = document.createElement('img');
      const url = URL.createObjectURL(b.coverBlob);
      img.src = url;
      img.alt = b.title;
      img.onload = () => URL.revokeObjectURL(url);
      cover.append(img);
    } else {
      cover.textContent = b.format === 'mp3' ? '🎵' : '🎧';
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'grid-del';
    delBtn.title = 'Remove from library';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await deleteBook(b.id);
    });

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'grid-edit';
    editBtn.title = 'Edit metadata & cover';
    editBtn.textContent = '✎';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditBookModal(b.id);
    });

    const title = document.createElement('div');
    title.className = 'grid-title';
    title.textContent = b.title;

    const author = document.createElement('div');
    author.className = 'grid-author';
    author.textContent = b.author || `${(b.chapters || []).length} chapters`;

    const pct = getBookProgressPct(b);
    const bar = document.createElement('div');
    bar.className = 'mini-progress';
    bar.innerHTML = `<span style="width:${pct}%"></span>`;

    const foot = document.createElement('div');
    foot.className = 'grid-foot';
    const badgeText = b.offlineReady ? 'OPFS' : b.source === 'url' ? 'URL' : 'LOCAL';
    const badgeClass = b.offlineReady ? 'badge ok' : b.source === 'url' ? 'badge accent' : 'badge';
    foot.innerHTML = `<span class="${badgeClass}">${badgeText}</span><span style="font-family:var(--mono);font-size:0.74rem;color:var(--text-dim);">${pct}%</span>`;

    card.append(cover, editBtn, delBtn, title, author, bar, foot);
    card.addEventListener('click', () => {
      selectBook(b.id);
      ui.libraryOverlay.classList.add('hidden');
      setBottomNavActive('player');
    });
    ui.libraryGrid.append(card);
  }
}

async function deleteBook(bookId) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book) return;
  if (!window.confirm(`Remove "${book.title}" from your library?\n\nThis deletes its bookmarks and any cached offline audio.`)) {
    return;
  }
  if (book.opfsDir) await removeOpfsDir(book.opfsDir);
  if (book.opfsName) await removeOpfsFile(book.opfsName);
  state.transientMultiFiles.delete(bookId);
  state.dirHandles.delete(bookId);
  await idbDelete(STORE_HANDLES, bookId);
  await idbDelete(STORE_BOOKS, bookId);
  for (const bm of state.bookmarks.filter((x) => x.bookId === bookId)) {
    await idbDelete(STORE_BOOKMARKS, bm.id);
  }
  state.bookmarks = state.bookmarks.filter((x) => x.bookId !== bookId);
  state.books = state.books.filter((x) => x.id !== bookId);
  if (state.activeBookId === bookId) {
    state.activeBookId = null;
    ui.audio.pause();
    ui.audio.removeAttribute('src');
    ui.nowTitle.textContent = 'Ready to listen';
    ui.nowAuthor.textContent = 'Drop a local .m4b / .mp3 file or add a Range-capable URL';
    ui.nowChapter.textContent = '';
    ui.coverFrame.innerHTML = `<div class="cover-placeholder">🎧</div>`;
    renderChapters();
    renderBookmarks();
    updateOfflineUI(null);
  }
  renderLibrary();
  setToast(`Removed "${book.title}".`);
}

function applySpeed(rawRate, save = true) {
  const clamped = Math.max(0.5, Math.min(4.0, Math.round(Number(rawRate || 1) * 20) / 20));
  state.userSpeed = clamped;
  if (!state.silenceActive) {
    ui.audio.playbackRate = clamped;
  }
  ui.audio.preservesPitch = true;
  const label = `${clamped.toFixed(2)}×`;
  ui.speedBtn.textContent = label;
  ui.speedSlider.value = String(clamped);
  ui.speedInput.value = clamped.toFixed(2);
  document.querySelectorAll('.speed-preset').forEach((btn) => {
    btn.classList.toggle('active', Math.abs(Number(btn.dataset.speed) - clamped) < 0.001);
  });
  if (save) {
    const book = getActiveBook();
    if (book) {
      book.playbackRate = clamped;
      idbPut(STORE_BOOKS, book);
    }
  }
}

function renderChapters() {
  const book = getActiveBook();
  if (!book || !book.chapters || book.chapters.length === 0) {
    ui.chapterList.innerHTML = `<div class="empty-state">No embedded chapters found for this book.</div>`;
    return;
  }
  const q = ui.chapterSearch.value.trim().toLowerCase();
  ui.chapterList.innerHTML = '';
  book.chapters.forEach((ch, idx) => {
    if (q && !ch.title.toLowerCase().includes(q)) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `chapter-item${idx === state.activeChapterIdx ? ' active' : ''}`;
    const titleSpan = document.createElement('span');
    titleSpan.className = 'ch-title';
    titleSpan.textContent = ch.title || `Chapter ${idx + 1}`;
    const timeSpan = document.createElement('span');
    timeSpan.className = 'ch-time';
    timeSpan.textContent = fmtTime(ch.start_ms / 1000);
    btn.append(titleSpan, timeSpan);
    btn.addEventListener('click', () => {
      if (book.format === 'mp3-multi' && Array.isArray(book.tracks) && book.tracks.length > 0) {
        loadMultiTrack(book, idx, 0, true);
      } else {
        ui.audio.currentTime = ch.start_ms / 1000;
        ui.audio.play().catch(() => {});
      }
      ui.rightPane.classList.remove('open');
      setBottomNavActive('player');
    });
    ui.chapterList.append(btn);
  });
}

function renderBookmarks() {
  const book = getActiveBook();
  const list = book ? state.bookmarks.filter((bm) => bm.bookId === book.id).sort((a, b) => a.timeSec - b.timeSec) : [];
  if (list.length === 0) {
    ui.bookmarkList.innerHTML = `<div class="empty-state">No bookmarks for this book yet.</div>`;
    return;
  }
  ui.bookmarkList.innerHTML = '';
  for (const bm of list) {
    const card = document.createElement('div');
    card.className = 'bookmark-card';
    const head = document.createElement('div');
    head.className = 'bookmark-head';
    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'btn btn-sm btn-ghost';
    jump.style.padding = '2px 6px';
    jump.textContent = `⏱ ${fmtTime(bm.timeSec)}${bm.chapterTitle ? ` · ${bm.chapterTitle}` : ''}`;
    jump.addEventListener('click', () => {
      seekBookGlobal(bm.timeSec, true);
    });
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn-sm btn-ghost';
    del.style.padding = '2px 6px';
    del.textContent = '✕';
    del.addEventListener('click', async () => {
      await idbDelete(STORE_BOOKMARKS, bm.id);
      state.bookmarks = state.bookmarks.filter((x) => x.id !== bm.id);
      renderBookmarks();
    });
    head.append(jump, del);
    const note = document.createElement('div');
    note.className = 'bookmark-note';
    note.textContent = bm.note || '(no note)';
    card.append(head, note);
    ui.bookmarkList.append(card);
  }
}

function updateOfflineUI(book) {
  if (!book || book.source !== 'url' || book.format === 'mp3-multi') {
    ui.offlineBox.classList.add('hidden');
    return;
  }
  ui.offlineBox.classList.remove('hidden');
  const dl = state.downloads.get(book.id);
  const done = book.bytesDownloaded || 0;
  const total = book.totalBytes || 0;
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  ui.offlineBar.style.width = `${book.offlineReady ? 100 : pct}%`;

  if (book.offlineReady) {
    ui.offlineLabel.textContent = `Saved offline in OPFS (${fmtBytes(done)})`;
    ui.dlToggleBtn.classList.add('hidden');
    ui.dlDeleteBtn.classList.remove('hidden');
  } else if (dl && dl.running) {
    ui.offlineLabel.textContent = `Downloading… ${fmtBytes(done)} / ${fmtBytes(total)} (${pct}%)`;
    ui.dlToggleBtn.classList.remove('hidden');
    ui.dlToggleBtn.textContent = 'Pause';
    ui.dlDeleteBtn.classList.add('hidden');
  } else if (done > 0) {
    ui.offlineLabel.textContent = `Paused at ${fmtBytes(done)} / ${fmtBytes(total)} (${pct}%)`;
    ui.dlToggleBtn.classList.remove('hidden');
    ui.dlToggleBtn.textContent = 'Resume';
    ui.dlDeleteBtn.classList.remove('hidden');
  } else {
    ui.offlineLabel.textContent = total > 0 ? `Streaming (${fmtBytes(total)}) · not cached` : 'Streaming from URL';
    ui.dlToggleBtn.classList.remove('hidden');
    ui.dlToggleBtn.textContent = 'Save Offline';
    ui.dlDeleteBtn.classList.add('hidden');
  }
}

function updateMediaSession(book) {
  if (!('mediaSession' in navigator) || !book) return;
  const ch = book.chapters[state.activeChapterIdx];
  navigator.mediaSession.metadata = new MediaMetadata({
    title: book.title,
    artist: book.author || 'TheBloodBook',
    album: ch ? ch.title : (book.album || ''),
    artwork: state.activeCoverUrl ? [{ src: state.activeCoverUrl, type: book.coverBlob?.type || 'image/jpeg' }] : [],
  });
}

function getGlobalTimeSec(book) {
  if (!book) return 0;
  if (book.format === 'mp3-multi' && Array.isArray(book.tracks) && book.tracks[state.activeTrackIdx]) {
    return (book.tracks[state.activeTrackIdx].startMs || 0) / 1000 + (ui.audio.currentTime || 0);
  }
  return ui.audio.currentTime || 0;
}

function seekBookGlobal(targetSec, autoPlay = false) {
  const book = getActiveBook();
  if (!book) return;
  if (book.format === 'mp3-multi' && Array.isArray(book.tracks) && book.tracks.length > 0) {
    const targetMs = Math.max(0, targetSec * 1000);
    let idx = 0;
    for (let i = 0; i < book.tracks.length; i++) {
      if (targetMs >= (book.tracks[i].startMs || 0)) idx = i;
      else break;
    }
    const localSec = Math.max(0, (targetMs - (book.tracks[idx].startMs || 0)) / 1000);
    if (idx === state.activeTrackIdx && ui.audio.src) {
      ui.audio.currentTime = localSec;
      if (autoPlay) ui.audio.play().catch(() => {});
    } else {
      loadMultiTrack(book, idx, localSec, autoPlay);
    }
    return;
  }
  ui.audio.currentTime = Math.max(0, targetSec);
  if (autoPlay) ui.audio.play().catch(() => {});
}

async function loadMultiTrack(book, trackIdx, localSec = 0, autoPlay = false) {
  const tracks = book.tracks || [];
  if (trackIdx < 0 || trackIdx >= tracks.length) return;
  const track = tracks[trackIdx];
  state.activeTrackIdx = trackIdx;
  state.activeChapterIdx = trackIdx;
  book.activeTrackIdx = trackIdx;

  if (state.activeObjectUrl) {
    URL.revokeObjectURL(state.activeObjectUrl);
    state.activeObjectUrl = null;
  }

  let src = null;
  if (state.preloadedTrack && state.preloadedTrack.bookId === book.id && state.preloadedTrack.trackIdx === trackIdx) {
    src = state.preloadedTrack.url;
    state.activeObjectUrl = src;
    state.preloadedTrack = null;
  }
  if (!src && track.opfsPath) {
    const f = await readOpfsPath(track.opfsPath);
    if (f) {
      state.activeObjectUrl = URL.createObjectURL(f);
      src = state.activeObjectUrl;
    }
  }
  if (!src && book.zeroCopyFolder && track.fileName) {
    const f = await readFromZeroCopyHandle(book, track.fileName);
    if (f) {
      state.activeObjectUrl = URL.createObjectURL(f);
      src = state.activeObjectUrl;
    }
  }
  if (!src) {
    const transient = state.transientMultiFiles.get(book.id);
    if (transient && transient[trackIdx]) {
      state.activeObjectUrl = URL.createObjectURL(transient[trackIdx]);
      src = state.activeObjectUrl;
    }
  }
  if (!src && book.isRemoteZip && track.zipEntry) {
    try {
      setToast(`Fetching track ${trackIdx + 1}/${tracks.length} from remote ZIP (${fmtBytes(track.zipEntry.compSize)})…`);
      const reader = makeUrlReader(book.zipUrl, book.zipTotalBytes);
      const extracted = await readZipEntryFromReader(reader, track.zipEntry);
      if (trackIdx === 0 && !book.coverBlob) {
        try {
          const parsed = await parseBookFromReader(makeFileReader(extracted), extracted.name);
          if (parsed.coverBlob) {
            book.coverBlob = parsed.coverBlob;
            if (parsed.parsed?.album) book.title = parsed.parsed.album;
            if (parsed.parsed?.author) book.author = parsed.parsed.author;
            state.activeCoverUrl = URL.createObjectURL(book.coverBlob);
            ui.coverFrame.innerHTML = '';
            const img = document.createElement('img');
            img.src = state.activeCoverUrl;
            img.alt = book.title;
            ui.coverFrame.append(img);
            ui.nowTitle.textContent = book.title;
            ui.nowAuthor.textContent = book.author || '';
          }
        } catch {}
      }
      if (!state.zipStreamOnly) {
        try {
          track.opfsPath = await saveTrackToOpfs(book.id, trackIdx, extracted);
        } catch {}
        await idbPut(STORE_BOOKS, book);
      }
      state.activeObjectUrl = URL.createObjectURL(extracted);
      src = state.activeObjectUrl;
      setToast(`Ready: ${track.title}`, 'ok');
    } catch (err) {
      setToast(`Failed to fetch ZIP track: ${err.message}`, 'error');
      return;
    }
  }
  if (!src && track.url) {
    src = track.url;
  }

  if (!src) {
    ui.audio.removeAttribute('src');
    setToast('Track file unavailable — re-open the MP3 folder to resume.', 'error');
    return;
  }

  ui.audio.src = src;
  applySpeed(book.playbackRate || 1, false);
  ui.audio.addEventListener('loadedmetadata', () => {
    if ((!track.durationMs || track.durationMs === 0) && Number.isFinite(ui.audio.duration)) {
      track.durationMs = Math.round(ui.audio.duration * 1000);
      rebuildMultiChapters(book);
      idbPut(STORE_BOOKS, book);
    }
    if (localSec > 0 && Number.isFinite(ui.audio.duration) && localSec < ui.audio.duration) {
      ui.audio.currentTime = localSec;
    }
    syncProgressUI();
    if (autoPlay) ui.audio.play().catch(() => {});
  }, { once: true });

  renderChapters();
  updateMediaSession(book);
}

async function selectBook(bookId, transientFile = null) {
  const book = state.books.find((b) => b.id === bookId);
  if (!book) return;
  state.activeBookId = bookId;
  state.activeChapterIdx = -1;
  state.activeCueIdx = -1;
  state.activeTrackIdx = book.activeTrackIdx || 0;

  if (state.activeObjectUrl) {
    URL.revokeObjectURL(state.activeObjectUrl);
    state.activeObjectUrl = null;
  }
  if (state.activeCoverUrl) {
    URL.revokeObjectURL(state.activeCoverUrl);
    state.activeCoverUrl = null;
  }

  ui.nowTitle.textContent = book.title;
  ui.nowAuthor.textContent = book.author || book.year || book.format.toUpperCase();
  ui.nowChapter.textContent = '';

  if (book.coverBlob) {
    state.activeCoverUrl = URL.createObjectURL(book.coverBlob);
  }
  renderStageCoverOrLyrics(book);

  if (book.format === 'mp3-multi' && Array.isArray(book.tracks) && book.tracks.length > 0) {
    const startIdx = Math.min(book.activeTrackIdx || 0, book.tracks.length - 1);
    const localSec = Math.max(0, (book.positionSec || 0) - ((book.tracks[startIdx].startMs || 0) / 1000));
    await loadMultiTrack(book, startIdx, localSec, false);
    updateOfflineUI(book);
    renderLibrary();
    renderBookmarks();
    return;
  }

  // Pick best playable source: OPFS -> transient local File -> remote URL
  let src = null;
  if (book.offlineReady && book.opfsName) {
    const file = await readOpfsFile(book.opfsName);
    if (file) {
      state.activeObjectUrl = URL.createObjectURL(file);
      src = state.activeObjectUrl;
    }
  }
  if (!src && book.zeroCopyFolder && book.fileName) {
    const f = await readFromZeroCopyHandle(book, book.fileName);
    if (f) {
      state.activeObjectUrl = URL.createObjectURL(f);
      src = state.activeObjectUrl;
    }
  }
  if (!src && transientFile) {
    state.activeObjectUrl = URL.createObjectURL(transientFile);
    src = state.activeObjectUrl;
  }
  if (!src && book.url) {
    src = book.url;
  }

  if (src) {
    ui.audio.src = src;
    applySpeed(book.playbackRate || 1, false);
    ui.audio.addEventListener('loadedmetadata', () => {
      if (!book.durationMs && Number.isFinite(ui.audio.duration)) {
        book.durationMs = Math.round(ui.audio.duration * 1000);
        idbPut(STORE_BOOKS, book);
      }
      if (book.positionSec > 0 && book.positionSec < ui.audio.duration) {
        ui.audio.currentTime = book.positionSec;
      }
      syncProgressUI();
    }, { once: true });
  } else {
    ui.audio.removeAttribute('src');
    setToast('This local book was not cached in OPFS. Re-open the file to resume.', 'error');
  }

  updateOfflineUI(book);
  renderLibrary();
  renderChapters();
  renderBookmarks();
  updateMediaSession(book);
}

function findChapterIndex(chapters, ms) {
  if (!chapters || chapters.length === 0) return -1;
  let idx = 0;
  for (let i = 0; i < chapters.length; i++) {
    if (ms >= chapters[i].start_ms) idx = i;
    else break;
  }
  return idx;
}

function syncMiniRibbon(book, cur, dur) {
  if (!ui.readerOverlay || ui.readerOverlay.classList.contains('hidden')) return;
  const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
  ui.miniRibbonBar.style.width = `${pct}%`;
  ui.miniPlayBtn.textContent = ui.audio.paused ? '▶' : '❚❚';
  if (!book) return;
  ui.miniRibbonTitle.textContent = book.title;
  const ch = book.chapters && book.chapters[state.activeChapterIdx];
  ui.miniRibbonSub.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}${ch ? ` · ${ch.title}` : ''}`;
  // Softly mark current paragraph in Free-Flow without forcing scroll
  if (Array.isArray(book.transcript) && book.transcript.length > 0) {
    const ms = cur * 1000;
    let idx = -1;
    for (let i = 0; i < book.transcript.length; i++) {
      if (ms >= book.transcript[i].startMs) idx = i;
      else break;
    }
    ui.readerArticle.querySelectorAll('p.is-current').forEach((n) => n.classList.remove('is-current'));
    const el = ui.readerArticle.querySelector(`p[data-cue-idx="${idx}"]`);
    if (el) el.classList.add('is-current');
  }
}

function openEditBookModal(bookId) {
  const b = state.books.find((x) => x.id === bookId);
  if (!b) return;
  state.editingBookId = bookId;
  ui.editTitle.value = b.title || '';
  ui.editAuthor.value = b.author || '';
  ui.editSeries.value = b.series || '';
  ui.editYear.value = b.year || '';
  ui.editTags.value = (Array.isArray(b.tags) ? b.tags : []).join(', ');
  ui.editCoverInput.value = '';
  ui.editCoverPreview.innerHTML = '';
  if (b.coverBlob) {
    const purl = URL.createObjectURL(b.coverBlob);
    const img = document.createElement('img');
    img.src = purl;
    img.alt = b.title;
    img.className = 'book-thumb';
    img.style.cssText = 'width:58px;height:58px;';
    img.onload = () => URL.revokeObjectURL(purl);
    ui.editCoverPreview.append(img);
  } else {
    ui.editCoverPreview.textContent = b.format?.startsWith('mp3') ? '🎵' : '🎧';
  }
  if (b.source === 'url' || b.url || b.zipUrl) {
    ui.editUrlWrap.classList.remove('hidden');
    ui.editUrlInput.value = b.zipUrl || b.url || '';
    ui.reparseChaptersBtn.classList.toggle('hidden', Boolean(b.isRemoteZip));
  } else {
    ui.editUrlWrap.classList.add('hidden');
    ui.editUrlInput.value = '';
    ui.reparseChaptersBtn.classList.add('hidden');
  }
  ui.editBookModal.classList.remove('hidden');
}

function applyReaderTypography() {
  const fam = state.readerFamily === 'serif'
    ? 'Georgia, "Iowan Old Style", "Palatino Linotype", serif'
    : state.readerFamily === 'mono'
      ? 'var(--mono)'
      : 'var(--font)';
  ui.readerArticle.style.setProperty('--reader-family', fam);
  ui.readerArticle.style.setProperty('--reader-width', `${state.readerWidth}px`);
  ui.readerArticle.style.setProperty('--reader-font', `${state.readerFontRem.toFixed(2)}rem`);
  if (ui.readerFontSelect) ui.readerFontSelect.value = state.readerFamily;
  if (ui.readerWidthSelect) ui.readerWidthSelect.value = String(state.readerWidth);
}

function renderFreeFlowContent(book, chapterFilterIdx = null) {
  ui.readerOverlay.dataset.theme = state.readerTheme || 'dark';
  ui.readerThemeSelect.value = state.readerTheme || 'dark';
  applyReaderTypography();
  ui.readerArticle.innerHTML = '';

  const hasEpub = Array.isArray(book.epubChapters) && book.epubChapters.length > 0;
  if (hasEpub) {
    ui.readerChapterSelect.classList.remove('hidden');
    if (ui.readerChapterSelect.options.length !== book.epubChapters.length + 1) {
      ui.readerChapterSelect.innerHTML = '';
      const allOpt = document.createElement('option');
      allOpt.value = '';
      allOpt.textContent = 'All Chapters';
      ui.readerChapterSelect.append(allOpt);
      book.epubChapters.forEach((ec, i) => {
        const opt = document.createElement('option');
        opt.value = String(i);
        opt.textContent = `${i + 1}. ${ec.heading.slice(0, 38)}`;
        ui.readerChapterSelect.append(opt);
      });
    }
    const showList = chapterFilterIdx !== null && chapterFilterIdx >= 0
      ? [book.epubChapters[chapterFilterIdx]]
      : book.epubChapters;
    for (const ec of showList) {
      if (!ec) continue;
      const h = document.createElement('h2');
      h.textContent = ec.heading;
      ui.readerArticle.append(h);
      for (const p of ec.paragraphs || []) {
        const text = typeof p === 'string' ? p : p.text;
        const wrap = document.createElement('div');
        wrap.className = 'reader-para-wrap';
        const el = document.createElement('p');
        el.textContent = text;
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'para-save-btn';
        saveBtn.title = 'Save quote to bookmarks';
        saveBtn.textContent = '🔖';
        saveBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          saveHighlightBookmark(book, text);
        });
        wrap.append(el, saveBtn);
        ui.readerArticle.append(wrap);
      }
    }
    return;
  }

  ui.readerChapterSelect.classList.add('hidden');
  const cues = Array.isArray(book.transcript) ? book.transcript : [];
  if (cues.length === 0) {
    const empty = document.createElement('p');
    empty.style.cssText = 'color:var(--text-dim);text-align:center;margin-top:60px;';
    empty.textContent = 'Attach an .epub, .srt, .vtt, or .lrc file to read here while listening.';
    ui.readerArticle.append(empty);
    return;
  }
  cues.forEach((cue, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'reader-para-wrap';
    const el = document.createElement('p');
    el.dataset.cueIdx = String(i);
    el.textContent = cue.text;
    el.addEventListener('click', () => {
      if (cue.startMs > 0 || i === 0) seekBookGlobal(cue.startMs / 1000, true);
    });
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'para-save-btn';
    saveBtn.title = 'Save quote to bookmarks';
    saveBtn.textContent = '🔖';
    saveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      saveHighlightBookmark(book, cue.text, cue.startMs / 1000);
    });
    wrap.append(el, saveBtn);
    ui.readerArticle.append(wrap);
  });
}

async function saveHighlightBookmark(book, quote, timeSecOverride = null) {
  const ch = book.chapters && book.chapters[state.activeChapterIdx];
  const bm = {
    id: makeId(),
    bookId: book.id,
    timeSec: timeSecOverride !== null ? timeSecOverride : getGlobalTimeSec(book),
    chapterTitle: ch ? ch.title : '',
    note: `"${quote.slice(0, 260)}${quote.length > 260 ? '…' : ''}"`,
    createdAt: Date.now(),
  };
  await idbPut(STORE_BOOKMARKS, bm);
  state.bookmarks.push(bm);
  renderBookmarks();
  setToast('Highlight saved to Bookmarks!', 'ok');
}

function runReaderSearch() {
  const q = (ui.readerSearchInput.value || '').trim().toLowerCase();
  // Remove previous highlights
  ui.readerArticle.querySelectorAll('mark').forEach((m) => {
    m.replaceWith(document.createTextNode(m.textContent || ''));
  });
  ui.readerArticle.normalize();
  state.searchMatches = [];
  state.searchMatchIdx = -1;
  if (!q) {
    ui.readerMatchCount.textContent = '0 / 0';
    return;
  }
  const paras = ui.readerArticle.querySelectorAll('p, h2');
  for (const el of paras) {
    const txt = el.textContent || '';
    const idx = txt.toLowerCase().indexOf(q);
    if (idx >= 0) {
      const frag = document.createDocumentFragment();
      frag.append(document.createTextNode(txt.slice(0, idx)));
      const mark = document.createElement('mark');
      mark.textContent = txt.slice(idx, idx + q.length);
      frag.append(mark);
      frag.append(document.createTextNode(txt.slice(idx + q.length)));
      el.textContent = '';
      el.append(frag);
      state.searchMatches.push(mark);
    }
  }
  if (state.searchMatches.length > 0) {
    state.searchMatchIdx = 0;
    highlightActiveMatch();
  } else {
    ui.readerMatchCount.textContent = '0 / 0';
  }
}

function highlightActiveMatch() {
  state.searchMatches.forEach((m, i) => m.classList.toggle('current-match', i === state.searchMatchIdx));
  const cur = state.searchMatches[state.searchMatchIdx];
  if (cur) cur.scrollIntoView({ block: 'center', behavior: 'smooth' });
  ui.readerMatchCount.textContent = `${state.searchMatchIdx + 1} / ${state.searchMatches.length}`;
}

async function releaseWakeLock() {
  try {
    if (state.wakeLock) {
      await state.wakeLock.release();
      state.wakeLock = null;
    }
  } catch {}
  if (ui.readerWakeBtn) ui.readerWakeBtn.classList.remove('btn-primary');
}

async function toggleWakeLock() {
  if (!('wakeLock' in navigator)) {
    setToast('Screen Wake Lock is not supported in this browser.', 'error');
    return;
  }
  if (state.wakeLock) {
    await releaseWakeLock();
    setToast('Screen Wake Lock off.');
    return;
  }
  try {
    state.wakeLock = await navigator.wakeLock.request('screen');
    ui.readerWakeBtn.classList.add('btn-primary');
    state.wakeLock.addEventListener('release', () => {
      state.wakeLock = null;
      ui.readerWakeBtn.classList.remove('btn-primary');
    });
    setToast('Keeping screen awake while reading.', 'ok');
  } catch (err) {
    setToast(`Wake Lock error: ${err.message}`, 'error');
  }
}

function openFreeFlowReader() {
  const book = getActiveBook();
  if (!book) {
    setToast('Open an audiobook first.', 'error');
    return;
  }
  ui.fxPopover.classList.add('hidden');
  ui.miniRibbonThumb.innerHTML = '';
  if (state.activeCoverUrl) {
    const img = document.createElement('img');
    img.src = state.activeCoverUrl;
    img.alt = book.title;
    img.className = 'mini-ribbon-thumb';
    ui.miniRibbonThumb.append(img);
  } else {
    ui.miniRibbonThumb.textContent = book.format?.startsWith('mp3') ? '🎵' : '🎧';
  }
  renderFreeFlowContent(book, null);
  ui.readerOverlay.classList.remove('hidden');
  if (book.readerScrollTop > 0) {
    requestAnimationFrame(() => {
      ui.readerScroll.scrollTop = book.readerScrollTop;
    });
  }
  syncProgressUI();
  pushOverlayHistory('reader');
}

function syncProgressUI() {
  const book = getActiveBook();
  if (!book) return;
  const isMulti = book.format === 'mp3-multi' && Array.isArray(book.tracks) && book.tracks.length > 0;
  const trackDur = Number.isFinite(ui.audio.duration) && ui.audio.duration > 0 ? ui.audio.duration : 0;
  const cur = isMulti ? getGlobalTimeSec(book) : (ui.audio.currentTime || 0);
  const dur = isMulti
    ? Math.max((book.durationMs || 0) / 1000, cur)
    : (trackDur > 0 ? trackDur : (book.durationMs || 0) / 1000);

  if (!state.isSeekingBook) {
    ui.bookScrubber.value = dur > 0 ? String(Math.round((cur / dur) * 1000)) : '0';
  }
  syncLyricsHighlight(book);
  syncMiniRibbon(book, cur, dur);
  ui.bookElapsed.textContent = fmtTime(cur);
  ui.bookTotal.textContent = fmtTime(dur);
  ui.bookPct.textContent = dur > 0 ? `${Math.round((cur / dur) * 100)}%` : '0%';

  // Chapter tracking
  if (isMulti) {
    const idx = state.activeTrackIdx;
    const ch = book.tracks[idx];
    const chDur = Math.max(0.1, trackDur || (ch.durationMs || 0) / 1000);
    const chPos = Math.max(0, Math.min(chDur, ui.audio.currentTime || 0));
    ui.chScrubGroup.classList.remove('hidden');
    ui.nowChapter.textContent = ch.title;
    ui.chLabel.textContent = `Track ${idx + 1} / ${book.tracks.length}`;
    ui.chElapsed.textContent = fmtTime(chPos);
    ui.chRemaining.textContent = `-${fmtTime(chDur - chPos)}`;
    if (!state.isSeekingChapter) {
      ui.chScrubber.value = String(Math.round((chPos / chDur) * 1000));
    }
  } else if (book.chapters && book.chapters.length > 0) {
    const idx = findChapterIndex(book.chapters, cur * 1000);
    if (idx !== state.activeChapterIdx) {
      if (state.sleepEndOfChapter && state.activeChapterIdx !== -1 && idx > state.activeChapterIdx) {
        ui.audio.pause();
        state.sleepEndOfChapter = false;
        ui.sleepSelect.value = '0';
        setToast('Sleep timer paused at end of chapter.');
      }
      state.activeChapterIdx = idx;
      renderChapters();
      updateMediaSession(book);
    }
    const ch = book.chapters[idx];
    const chStart = ch.start_ms / 1000;
    const chEnd = ch.end_ms > ch.start_ms ? ch.end_ms / 1000 : dur;
    const chDur = Math.max(0.1, chEnd - chStart);
    const chPos = Math.max(0, Math.min(chDur, cur - chStart));
    ui.chScrubGroup.classList.remove('hidden');
    ui.nowChapter.textContent = ch.title;
    ui.chLabel.textContent = `Ch. ${idx + 1} / ${book.chapters.length}`;
    ui.chElapsed.textContent = fmtTime(chPos);
    ui.chRemaining.textContent = `-${fmtTime(chDur - chPos)}`;
    if (!state.isSeekingChapter) {
      ui.chScrubber.value = String(Math.round((chPos / chDur) * 1000));
    }
  } else {
    ui.chScrubGroup.classList.add('hidden');
    ui.nowChapter.textContent = '';
  }
}

// ---------------- Event Wiring ----------------
// ---------------- ZIP Archive Extractor (local File & remote HTTP Range URL) ----------------
async function extractAllZipEntriesFromReader(reader, filterFn = null) {
  const tailLen = Math.min(reader.size, 65557);
  const tailStart = reader.size - tailLen;
  const tail = await reader.read(tailStart, reader.size - 1);
  const tailDv = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);

  // Locate End of Central Directory (0x06054b50)
  let eocdOff = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--) {
    if (tailDv.getUint32(i, true) === 0x06054b50) {
      eocdOff = i;
      break;
    }
  }
  if (eocdOff < 0) throw new Error('Invalid ZIP file (missing End of Central Directory)');

  const cdSize = tailDv.getUint32(eocdOff + 12, true);
  const cdOffset = tailDv.getUint32(eocdOff + 16, true);
  if (cdOffset === 0xffffffff || cdSize === 0xffffffff) {
    throw new Error('ZIP64 archives are not supported yet');
  }

  const cd = await reader.read(cdOffset, cdOffset + cdSize - 1);
  const cdDv = new DataView(cd.buffer, cd.byteOffset, cd.byteLength);
  const entries = [];
  let p = 0;

  while (p + 46 <= cd.byteLength) {
    if (cdDv.getUint32(p, true) !== 0x02014b50) break;
    const method = cdDv.getUint16(p + 10, true);
    const compSize = cdDv.getUint32(p + 20, true);
    const uncompSize = cdDv.getUint32(p + 24, true);
    const nameLen = cdDv.getUint16(p + 28, true);
    const extraLen = cdDv.getUint16(p + 30, true);
    const commentLen = cdDv.getUint16(p + 32, true);
    const localHeaderOff = cdDv.getUint32(p + 42, true);
    const name = textDecoder.decode(cd.subarray(p + 46, p + 46 + nameLen));
    p += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith('/') || name.includes('__MACOSX/')) continue;
    if (filterFn && !filterFn(name)) continue;

    entries.push({ name, method, compSize, uncompSize, localHeaderOff });
  }
  return entries;
}

async function extractZipEntriesFromReader(reader) {
  return extractAllZipEntriesFromReader(reader, (name) => /\.(mp3|m4b|m4a)$/i.test(name));
}

async function readZipEntryFromReader(reader, entry) {
  const lh = await reader.read(entry.localHeaderOff, entry.localHeaderOff + 29);
  const lhDv = new DataView(lh.buffer, lh.byteOffset, lh.byteLength);
  if (lhDv.getUint32(0, true) !== 0x04034b50) {
    throw new Error(`Corrupt ZIP entry header: ${entry.name}`);
  }
  const nameLen = lhDv.getUint16(26, true);
  const extraLen = lhDv.getUint16(28, true);
  const dataStart = entry.localHeaderOff + 30 + nameLen + extraLen;
  const rawBytes = await reader.read(dataStart, dataStart + entry.compSize - 1);
  const baseName = entry.name.split('/').pop() || entry.name;
  const mime = /\.mp3$/i.test(baseName) ? 'audio/mpeg' : 'audio/mp4';

  if (entry.method === 0) {
    return new File([rawBytes], baseName, { type: mime });
  }
  if (entry.method === 8) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('This browser does not support DecompressionStream for DEFLATE ZIP entries');
    }
    const stream = new Blob([rawBytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const blob = await new Response(stream).blob();
    return new File([blob], baseName, { type: mime });
  }
  throw new Error(`Unsupported ZIP compression method (${entry.method}) for ${baseName}`);
}

async function extractZipEntries(zipFile) {
  return extractZipEntriesFromReader(makeFileReader(zipFile));
}

async function readZipEntryFile(zipFile, entry) {
  return readZipEntryFromReader(makeFileReader(zipFile), entry);
}

async function addRemoteZipUrl(url) {
  setToast('Probing remote ZIP for Range & CORS support…');
  const probeRes = await fetch(url, { headers: { Range: 'bytes=0-31' } });
  if (probeRes.status !== 206) {
    throw new Error(`Server must return 206 Partial Content for remote ZIP (got HTTP ${probeRes.status})`);
  }
  const cr = probeRes.headers.get('content-range') || '';
  const m = cr.match(/\/(\d+)$/);
  const totalBytes = m ? Number(m[1]) : 0;
  if (!totalBytes) throw new Error('Missing total size in Content-Range header');

  const reader = makeUrlReader(url, totalBytes);
  const entries = await extractZipEntriesFromReader(reader);
  if (entries.length === 0) throw new Error('No .mp3 or .m4b files found inside the remote ZIP');
  entries.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

  const u = new URL(url);
  const bookTitle = cleanFileName(decodeURIComponent(u.pathname.split('/').pop() || 'Remote ZIP Book').replace(/\.zip$/i, ''));
  const mp3s = entries.filter((e) => /\.mp3$/i.test(e.name));
  const useEntries = mp3s.length > 0 ? mp3s : entries;
  const id = makeId();

  const tracks = useEntries.map((entry, i) => {
    const baseName = entry.name.split('/').pop() || entry.name;
    return {
      index: i,
      title: cleanFileName(baseName),
      fileName: baseName,
      url: null,
      opfsPath: null,
      zipEntry: entry,
      durationMs: 0,
      startMs: 0,
      endMs: 0,
    };
  });

  const book = {
    id,
    source: 'url',
    isRemoteZip: true,
    zipUrl: url,
    zipTotalBytes: totalBytes,
    opfsDir: id,
    opfsName: null,
    fileName: `${bookTitle}.zip`,
    url,
    etag: probeRes.headers.get('etag') || '',
    supportsRange: true,
    totalBytes,
    bytesDownloaded: 0,
    offlineReady: false,
    format: 'mp3-multi',
    title: bookTitle,
    author: '',
    album: '',
    narrator: '',
    year: '',
    durationMs: 0,
    tracks,
    chapters: [],
    coverBlob: null,
    positionSec: 0,
    activeTrackIdx: 0,
    playbackRate: 1,
    addedAt: Date.now(),
  };

  rebuildMultiChapters(book);
  await idbPut(STORE_BOOKS, book);
  state.books.unshift(book);
  renderLibrary();
  await selectBook(book.id);
  setToast(`Indexed remote ZIP "${book.title}" · ${tracks.length} tracks (fetches 1 track at a time)`, 'ok');
}

async function addLocalZipFile(zipFile) {
  setToast(`Reading ZIP archive ${zipFile.name}…`);
  try {
    const entries = await extractZipEntries(zipFile);
    if (entries.length === 0) {
      setToast('No .mp3 or .m4b files found inside the ZIP.', 'error');
      return;
    }
    entries.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

    const m4bs = entries.filter((e) => /\.(m4b|m4a)$/i.test(e.name));
    const mp3s = entries.filter((e) => /\.mp3$/i.test(e.name));

    if (mp3s.length > 0) {
      const files = [];
      for (let i = 0; i < mp3s.length; i++) {
        setToast(`Extracting ${i + 1}/${mp3s.length}: ${mp3s[i].name.split('/').pop()}…`);
        files.push(await readZipEntryFile(zipFile, mp3s[i]));
      }
      await addMultiMp3Files(files);
    } else if (m4bs.length > 0) {
      for (const e of m4bs) {
        setToast(`Extracting ${e.name.split('/').pop()}…`);
        const f = await readZipEntryFile(zipFile, e);
        await addLocalFile(f);
      }
    }
  } catch (err) {
    console.error(err);
    setToast(`ZIP import failed: ${err.message}`, 'error');
  }
}

// Cover <-> YouTube Music-style live transcript toggle
ui.coverFrame.addEventListener('click', () => {
  const book = getActiveBook();
  if (!book) return;
  state.lyricsMode = !state.lyricsMode;
  renderStageCoverOrLyrics(book);
});
ui.coverFrame.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    ui.coverFrame.click();
  }
});
ui.subtitleInput.addEventListener('change', async () => {
  const f = ui.subtitleInput.files?.[0];
  if (f) await attachTranscriptToActiveBook(f);
  ui.subtitleInput.value = '';
});

// EPUB chapter mapping modal handlers
const closeMap = () => ui.mapModal.classList.add('hidden');
ui.closeMapBtn.addEventListener('click', closeMap);
ui.cancelMapBtn.addEventListener('click', closeMap);
ui.mapModal.addEventListener('click', (e) => {
  if (e.target === ui.mapModal) closeMap();
});
ui.applyMapBtn.addEventListener('click', async () => {
  const book = getActiveBook();
  const selects = ui.mapModal._selects || [];
  const audioChapters = ui.mapModal._audioChapters || [];
  if (!book || !Array.isArray(book.epubChapters)) return;
  const mapping = selects.map((s) => (s.value === '' ? null : Number(s.value)));
  const cues = buildCuesFromChapterMap(audioChapters, book.epubChapters, mapping);
  if (cues.length === 0) {
    setToast('Select at least one EPUB chapter to map.', 'error');
    return;
  }
  book.chapterMap = mapping;
  book.transcript = cues;
  await idbPut(STORE_BOOKS, book);
  closeMap();
  state.activeCueIdx = -1;
  renderStageCoverOrLyrics(book);
  const count = mapping.filter((x) => x !== null).length;
  setToast(`Applied custom mapping (${count} chapters synced).`, 'ok');
});

async function handleSelectedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (files.length === 0) return;
  const subs = files.filter((f) => /\.(srt|vtt|lrc|epub)$/i.test(f.name));
  const zips = files.filter((f) => /\.zip$/i.test(f.name) || f.type === 'application/zip');
  const mp3s = files.filter((f) => !subs.includes(f) && !zips.includes(f) && (/\.mp3$/i.test(f.name) || f.type === 'audio/mpeg'));
  const others = files.filter((f) => !subs.includes(f) && !zips.includes(f) && !mp3s.includes(f));
  for (const z of zips) {
    await addLocalZipFile(z);
  }
  if (mp3s.length > 1) {
    await addMultiMp3Files(mp3s);
  } else if (mp3s.length === 1) {
    await addLocalFile(mp3s[0]);
  }
  for (const f of others) {
    await addLocalFile(f);
  }
  for (const sf of subs) {
    await attachTranscriptToActiveBook(sf);
  }
}

ui.pickFileBtn.addEventListener('click', () => ui.fileInput.click());
ui.fileInput.addEventListener('change', async () => {
  await handleSelectedFiles(ui.fileInput.files);
  ui.fileInput.value = '';
});

ui.dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  ui.dropZone.classList.add('drag-over');
});
ui.dropZone.addEventListener('dragleave', () => ui.dropZone.classList.remove('drag-over'));
ui.dropZone.addEventListener('drop', async (e) => {
  e.preventDefault();
  ui.dropZone.classList.remove('drag-over');
  await handleSelectedFiles(e.dataTransfer?.files);
});

ui.toggleUrlBtn.addEventListener('click', () => ui.urlForm.classList.toggle('hidden'));
ui.urlForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  await addUrlBook(ui.urlInput.value, ui.saveOfflineToggle.checked);
  ui.urlInput.value = '';
  ui.urlForm.classList.add('hidden');
});

ui.playBtn.addEventListener('click', () => {
  if (!ui.audio.src) return;
  if (ui.audio.paused) {
    // Smart Auto-Rewind on Resume: rewind 3-8s if paused for >= 60s
    if (state.smartRewind && state.pausedAt) {
      const pausedMs = Date.now() - state.pausedAt;
      if (pausedMs >= 60000) {
        const rewindSec = pausedMs >= 3600000 ? 8 : pausedMs >= 600000 ? 5 : 3;
        ui.audio.currentTime = Math.max(0, (ui.audio.currentTime || 0) - rewindSec);
        setToast(`Smart rewind −${rewindSec}s`);
      }
      state.pausedAt = null;
    }
    updateAudioFx();
    ui.audio.play().catch((err) => setToast(err.message, 'error'));
  } else {
    ui.audio.pause();
  }
});
// Free-Flow Reader & sticky mini play/pause ribbon controls
ui.openFreeFlowBtn.addEventListener('click', openFreeFlowReader);
ui.closeReaderBtn.addEventListener('click', () => {
  releaseWakeLock();
  ui.readerOverlay.classList.add('hidden');
});
ui.readerThemeSelect.addEventListener('change', () => {
  state.readerTheme = ui.readerThemeSelect.value;
  localStorage.setItem('bb_reader_theme', state.readerTheme);
  ui.readerOverlay.dataset.theme = state.readerTheme;
});
ui.readerFontSelect?.addEventListener('change', () => {
  state.readerFamily = ui.readerFontSelect.value;
  localStorage.setItem('bb_reader_family', state.readerFamily);
  applyReaderTypography();
});
ui.readerWidthSelect?.addEventListener('change', () => {
  state.readerWidth = Number(ui.readerWidthSelect.value);
  localStorage.setItem('bb_reader_width', String(state.readerWidth));
  applyReaderTypography();
});
ui.readerWakeBtn.addEventListener('click', toggleWakeLock);
ui.readerSearchToggle.addEventListener('click', () => {
  ui.readerSearchBar.classList.toggle('hidden');
  if (!ui.readerSearchBar.classList.contains('hidden')) ui.readerSearchInput.focus();
});
ui.readerSearchInput.addEventListener('input', runReaderSearch);
ui.readerPrevMatch.addEventListener('click', () => {
  if (state.searchMatches.length === 0) return;
  state.searchMatchIdx = (state.searchMatchIdx - 1 + state.searchMatches.length) % state.searchMatches.length;
  highlightActiveMatch();
});
ui.readerNextMatch.addEventListener('click', () => {
  if (state.searchMatches.length === 0) return;
  state.searchMatchIdx = (state.searchMatchIdx + 1) % state.searchMatches.length;
  highlightActiveMatch();
});
let readerScrollSaveTimer = null;
ui.readerScroll.addEventListener('scroll', () => {
  clearTimeout(readerScrollSaveTimer);
  readerScrollSaveTimer = setTimeout(() => {
    const book = getActiveBook();
    if (book) {
      book.readerScrollTop = ui.readerScroll.scrollTop;
      idbPut(STORE_BOOKS, book);
    }
  }, 400);
});
ui.readerChapterSelect.addEventListener('change', () => {
  const book = getActiveBook();
  if (!book) return;
  const v = ui.readerChapterSelect.value;
  renderFreeFlowContent(book, v === '' ? null : Number(v));
  ui.readerScroll.scrollTop = 0;
});
ui.readerFontDown.addEventListener('click', () => {
  state.readerFontRem = Math.max(0.82, state.readerFontRem - 0.08);
  localStorage.setItem('bb_reader_font', String(state.readerFontRem));
  ui.readerArticle.style.setProperty('--reader-font', `${state.readerFontRem.toFixed(2)}rem`);
});
ui.readerFontUp.addEventListener('click', () => {
  state.readerFontRem = Math.min(1.65, state.readerFontRem + 0.08);
  localStorage.setItem('bb_reader_font', String(state.readerFontRem));
  ui.readerArticle.style.setProperty('--reader-font', `${state.readerFontRem.toFixed(2)}rem`);
});
ui.readerJumpNowBtn.addEventListener('click', () => {
  const curEl = ui.readerArticle.querySelector('p.is-current');
  if (curEl) curEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
  else setToast('No timed paragraph marker at current position.');
});
ui.miniPlayBtn.addEventListener('click', () => ui.playBtn.click());
ui.miniBack15Btn.addEventListener('click', () => ui.back15Btn.click());
ui.miniFwd30Btn.addEventListener('click', () => ui.fwd30Btn.click());

ui.audio.addEventListener('play', () => {
  ui.playBtn.textContent = '❚❚';
  ui.miniPlayBtn.textContent = '❚❚';
  state.lastTickAt = performance.now();
  updateAudioFx();
});
ui.audio.addEventListener('pause', () => {
  ui.playBtn.textContent = '▶';
  ui.miniPlayBtn.textContent = '▶';
  state.pausedAt = Date.now();
  state.lastTickAt = 0;
  persistPosition(true);
  if (state.autoSyncOnPause) {
    if (getDbxState().token) runDropboxSync();
    if (getGdState().token) runGoogleDriveSync();
  }
});
ui.audio.addEventListener('timeupdate', () => {
  syncProgressUI();
  if (!ui.audio.paused && state.lastTickAt > 0) {
    const now = performance.now();
    const dt = (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;
    if (dt > 0 && dt < 5) recordListeningSeconds(dt);
  }
  if (state.sleepTimerEnd && Date.now() >= state.sleepTimerEnd) {
    ui.audio.pause();
    state.sleepTimerEnd = null;
    ui.sleepSelect.value = '0';
    setToast('Sleep timer finished.');
  }
  maybePreloadNextTrack();
  persistPosition(false);
});

async function maybePreloadNextTrack() {
  const book = getActiveBook();
  if (!book || book.format !== 'mp3-multi' || !Array.isArray(book.tracks)) return;
  const nextIdx = state.activeTrackIdx + 1;
  if (nextIdx >= book.tracks.length) return;
  const dur = ui.audio.duration || 0;
  const cur = ui.audio.currentTime || 0;
  if (!Number.isFinite(dur) || dur <= 0 || dur - cur > 20) return;
  if (state.preloadInFlight) return;
  if (state.preloadedTrack && state.preloadedTrack.bookId === book.id && state.preloadedTrack.trackIdx === nextIdx) return;

  state.preloadInFlight = true;
  try {
    const nextTrack = book.tracks[nextIdx];
    let file = null;
    if (nextTrack.opfsPath) {
      file = await readOpfsPath(nextTrack.opfsPath);
    } else if (book.isRemoteZip && nextTrack.zipEntry) {
      const reader = makeUrlReader(book.zipUrl, book.zipTotalBytes);
      file = await readZipEntryFromReader(reader, nextTrack.zipEntry);
      if (!state.zipStreamOnly) {
        try {
          nextTrack.opfsPath = await saveTrackToOpfs(book.id, nextIdx, file);
          await idbPut(STORE_BOOKS, book);
        } catch {}
      }
    } else if (book.zeroCopyFolder && nextTrack.fileName) {
      file = await readFromZeroCopyHandle(book, nextTrack.fileName);
    } else {
      const tr = state.transientMultiFiles.get(book.id);
      if (tr && tr[nextIdx]) file = tr[nextIdx];
    }
    if (file) {
      if (state.preloadedTrack && state.preloadedTrack.url) {
        URL.revokeObjectURL(state.preloadedTrack.url);
      }
      state.preloadedTrack = {
        bookId: book.id,
        trackIdx: nextIdx,
        url: URL.createObjectURL(file),
      };
    }
  } catch {} finally {
    state.preloadInFlight = false;
  }
}

async function persistPosition(force) {
  const book = getActiveBook();
  if (!book) return;
  const now = performance.now();
  if (!force && now - state.lastSaveAt < 3000) return;
  state.lastSaveAt = now;
  book.positionSec = getGlobalTimeSec(book);
  if (book.format === 'mp3-multi') book.activeTrackIdx = state.activeTrackIdx;
  await idbPut(STORE_BOOKS, book);
  if (state.autoEvictFinished && book.offlineReady && getBookProgressPct(book) >= 98 && book.id !== state.activeBookId) {
    await clearBookAudioCacheOnly(book);
  }
}

ui.audio.addEventListener('ended', async () => {
  const book = getActiveBook();
  if (!book) return;
  if (book.format !== 'mp3-multi' || !Array.isArray(book.tracks)) {
    if (state.autoEvictFinished && book.offlineReady) {
      await clearBookAudioCacheOnly(book);
      renderLibrary();
      updateOfflineUI(book);
      setToast('Finished! Offline cache auto-cleared (progress & notes kept).', 'ok');
    }
    return;
  }
  if (state.sleepEndOfChapter) {
    state.sleepEndOfChapter = false;
    ui.sleepSelect.value = '0';
    setToast('Sleep timer paused at end of track.');
    return;
  }
  if (state.activeTrackIdx + 1 < book.tracks.length) {
    loadMultiTrack(book, state.activeTrackIdx + 1, 0, true);
  } else {
    if (state.autoEvictFinished && (book.offlineReady || book.opfsDir)) {
      await clearBookAudioCacheOnly(book);
      renderLibrary();
      setToast('Finished! Offline cache auto-cleared (progress & notes kept).', 'ok');
    } else {
      setToast('Finished audiobook!', 'ok');
    }
  }
});

function applySkipLabels() {
  const b = state.skipBackSec;
  const f = state.skipFwdSec;
  ui.back15Btn.textContent = `-${b}`;
  ui.back15Btn.title = `Back ${b}s (←)`;
  ui.fwd30Btn.textContent = `+${f}`;
  ui.fwd30Btn.title = `Forward ${f}s (→)`;
  ui.miniBack15Btn.textContent = `−${b}`;
  ui.miniBack15Btn.title = `Back ${b}s`;
  ui.miniFwd30Btn.textContent = `+${f}`;
  ui.miniFwd30Btn.title = `Forward ${f}s`;
  if (ui.skipIntervalSelect) ui.skipIntervalSelect.value = `${b},${f}`;
}

function applyAccent(name) {
  const safe = ['crimson', 'amber', 'emerald', 'ocean', 'violet'].includes(name) ? name : 'crimson';
  state.accent = safe;
  document.documentElement.dataset.accent = safe;
  localStorage.setItem('bb_accent', safe);
  document.querySelectorAll('.accent-swatch').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.accent === safe);
  });
}

applySkipLabels();
applyAccent(state.accent);

ui.skipIntervalSelect?.addEventListener('change', () => {
  const [b, f] = ui.skipIntervalSelect.value.split(',').map(Number);
  if (b > 0 && f > 0) {
    state.skipBackSec = b;
    state.skipFwdSec = f;
    localStorage.setItem('bb_skip_back', String(b));
    localStorage.setItem('bb_skip_fwd', String(f));
    applySkipLabels();
  }
});

if (ui.mediaKeysSelect) {
  ui.mediaKeysSelect.value = state.mediaKeysMode;
  ui.mediaKeysSelect.addEventListener('change', () => {
    state.mediaKeysMode = ui.mediaKeysSelect.value;
    localStorage.setItem('bb_media_keys', state.mediaKeysMode);
    const label = state.mediaKeysMode === 'chapter'
      ? 'Media keys set to change chapters.'
      : state.mediaKeysMode === 'seekStep'
        ? `Media keys set to skip −${state.skipBackSec}s / +${state.skipFwdSec}s.`
        : 'Media keys set to seek ±15s.';
    setToast(label);
  });
}

ui.accentSwatches?.querySelectorAll('.accent-swatch').forEach((btn) => {
  btn.addEventListener('click', () => applyAccent(btn.dataset.accent));
});

ui.back15Btn.addEventListener('click', () => { ui.audio.currentTime = Math.max(0, (ui.audio.currentTime || 0) - state.skipBackSec); });
ui.fwd30Btn.addEventListener('click', () => { ui.audio.currentTime = (ui.audio.currentTime || 0) + state.skipFwdSec; });

ui.prevChBtn.addEventListener('click', () => {
  const book = getActiveBook();
  if (!book || !book.chapters.length) return;
  if (book.format === 'mp3-multi') {
    const target = Math.max(0, state.activeTrackIdx - 1);
    loadMultiTrack(book, target, 0, !ui.audio.paused);
    return;
  }
  const target = Math.max(0, state.activeChapterIdx - 1);
  ui.audio.currentTime = book.chapters[target].start_ms / 1000;
});
ui.nextChBtn.addEventListener('click', () => {
  const book = getActiveBook();
  if (!book || !book.chapters.length) return;
  if (book.format === 'mp3-multi') {
    const target = Math.min(book.tracks.length - 1, state.activeTrackIdx + 1);
    loadMultiTrack(book, target, 0, !ui.audio.paused);
    return;
  }
  const target = Math.min(book.chapters.length - 1, state.activeChapterIdx + 1);
  ui.audio.currentTime = book.chapters[target].start_ms / 1000;
});

ui.bookScrubber.addEventListener('input', () => { state.isSeekingBook = true; });
ui.bookScrubber.addEventListener('change', () => {
  const book = getActiveBook();
  const dur = book && book.format === 'mp3-multi'
    ? (book.durationMs || 0) / 1000
    : (ui.audio.duration || 0);
  if (dur > 0) seekBookGlobal((Number(ui.bookScrubber.value) / 1000) * dur, false);
  state.isSeekingBook = false;
});

ui.chScrubber.addEventListener('input', () => { state.isSeekingChapter = true; });
ui.chScrubber.addEventListener('change', () => {
  const book = getActiveBook();
  if (book && book.format === 'mp3-multi') {
    const dur = ui.audio.duration || 0;
    if (dur > 0) ui.audio.currentTime = (Number(ui.chScrubber.value) / 1000) * dur;
  } else if (book && book.chapters[state.activeChapterIdx]) {
    const ch = book.chapters[state.activeChapterIdx];
    const start = ch.start_ms / 1000;
    const end = ch.end_ms > ch.start_ms ? ch.end_ms / 1000 : (ui.audio.duration || start);
    ui.audio.currentTime = start + (Number(ui.chScrubber.value) / 1000) * Math.max(0, end - start);
  }
  state.isSeekingChapter = false;
});

// Custom speed selector popover (0.50x - 4.00x, step 0.05x)
ui.speedBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  ui.fxPopover.classList.add('hidden');
  ui.speedPopover.classList.toggle('hidden');
});
ui.speedPopover.addEventListener('click', (e) => e.stopPropagation());
ui.fxBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  ui.speedPopover.classList.add('hidden');
  ui.fxPopover.classList.toggle('hidden');
});
ui.fxPopover.addEventListener('click', (e) => e.stopPropagation());
document.addEventListener('click', () => {
  ui.speedPopover.classList.add('hidden');
  ui.fxPopover.classList.add('hidden');
});

ui.smartRewindToggle.checked = state.smartRewind;
ui.voiceBoostToggle.checked = state.voiceBoost;
ui.skipSilenceToggle.checked = state.skipSilence;
ui.autoEvictToggle.checked = state.autoEvictFinished;
ui.zipStreamOnlyToggle.checked = state.zipStreamOnly;
ui.autoEvictToggle.addEventListener('change', () => {
  state.autoEvictFinished = ui.autoEvictToggle.checked;
  localStorage.setItem('bb_auto_evict', state.autoEvictFinished ? '1' : '0');
});
ui.zipStreamOnlyToggle.addEventListener('change', () => {
  state.zipStreamOnly = ui.zipStreamOnlyToggle.checked;
  localStorage.setItem('bb_zip_stream_only', state.zipStreamOnly ? '1' : '0');
});
ui.clearAllCacheBtn?.addEventListener('click', clearAllAudioCache);
ui.smartRewindToggle.addEventListener('change', () => {
  state.smartRewind = ui.smartRewindToggle.checked;
  localStorage.setItem('bb_smart_rewind', state.smartRewind ? '1' : '0');
});
ui.voiceBoostToggle.addEventListener('change', () => {
  state.voiceBoost = ui.voiceBoostToggle.checked;
  localStorage.setItem('bb_voice_boost', state.voiceBoost ? '1' : '0');
  updateAudioFx();
});
ui.skipSilenceToggle.addEventListener('change', () => {
  state.skipSilence = ui.skipSilenceToggle.checked;
  localStorage.setItem('bb_skip_silence', state.skipSilence ? '1' : '0');
  updateAudioFx();
});

// Zero-copy desktop folder button (Chromium only)
if ('showDirectoryPicker' in window && !window.matchMedia('(pointer: coarse)').matches) {
  ui.pickFolderBtn.classList.remove('hidden');
  ui.pickFolderBtn.addEventListener('click', addLocalFolderZeroCopy);
}

// Cloud sync modal (Dropbox PKCE + Google Drive appDataFolder)
ui.openSyncBtn.addEventListener('click', () => {
  refreshSyncUI();
  refreshGdUI();
  ui.syncModal.classList.remove('hidden');
});
ui.closeSyncBtn.addEventListener('click', () => ui.syncModal.classList.add('hidden'));
ui.syncModal.addEventListener('click', (e) => {
  if (e.target === ui.syncModal) ui.syncModal.classList.add('hidden');
});
ui.syncTabDbx.addEventListener('click', () => {
  ui.syncTabDbx.classList.add('active');
  ui.syncTabGdrive.classList.remove('active');
  ui.syncPaneDbx.classList.remove('hidden');
  ui.syncPaneGdrive.classList.add('hidden');
});
ui.syncTabGdrive.addEventListener('click', () => {
  ui.syncTabGdrive.classList.add('active');
  ui.syncTabDbx.classList.remove('active');
  ui.syncPaneGdrive.classList.remove('hidden');
  ui.syncPaneDbx.classList.add('hidden');
});
ui.dbxConnectBtn.addEventListener('click', startDropboxPkce);
ui.dbxSyncNowBtn.addEventListener('click', runDropboxSync);
ui.dbxDisconnectBtn.addEventListener('click', () => {
  localStorage.removeItem('bb_dbx_token');
  refreshSyncUI();
  setToast('Disconnected from Dropbox.');
});
ui.gdConnectBtn.addEventListener('click', startGoogleDriveAuth);
ui.gdSyncNowBtn.addEventListener('click', runGoogleDriveSync);
ui.gdDisconnectBtn.addEventListener('click', () => {
  localStorage.removeItem('bb_gd_token');
  refreshGdUI();
  setToast('Disconnected from Google Drive.');
});
ui.autoSyncToggle.checked = state.autoSyncOnPause;
ui.autoSyncToggle.addEventListener('change', () => {
  state.autoSyncOnPause = ui.autoSyncToggle.checked;
  localStorage.setItem('bb_auto_sync', state.autoSyncOnPause ? '1' : '0');
});

// Live cover preview inside Edit Book modal
ui.editCoverInput.addEventListener('change', () => {
  const f = ui.editCoverInput.files?.[0];
  if (!f) return;
  const purl = URL.createObjectURL(f);
  ui.editCoverPreview.innerHTML = '';
  const img = document.createElement('img');
  img.src = purl;
  img.alt = 'Preview';
  img.className = 'book-thumb';
  img.style.cssText = 'width:58px;height:58px;';
  img.onload = () => URL.revokeObjectURL(purl);
  ui.editCoverPreview.append(img);
});

// Re-parse chapters & metadata from URL without losing progress or notes
ui.reparseChaptersBtn.addEventListener('click', async () => {
  const book = state.books.find((b) => b.id === state.editingBookId);
  const targetUrl = ui.editUrlInput.value.trim() || book?.url;
  if (!book || !targetUrl) return;
  ui.reparseChaptersBtn.disabled = true;
  ui.reparseChaptersBtn.textContent = 'Re-parsing…';
  try {
    const probe = await fetch(targetUrl, { headers: { Range: 'bytes=0-31' } });
    if (probe.status !== 206) throw new Error(`HTTP ${probe.status} (needs 206 Range)`);
    const cr = probe.headers.get('content-range') || '';
    const m = cr.match(/\/(\d+)$/);
    const total = m ? Number(m[1]) : book.totalBytes || 0;
    if (!total) throw new Error('Missing total size in Content-Range');
    const res = await parseBookFromReader(makeUrlReader(targetUrl, total), book.fileName || targetUrl);
    if (res.parsed) {
      book.chapters = res.parsed.chapters || book.chapters;
      if (res.parsed.duration_ms) book.durationMs = res.parsed.duration_ms;
      if (res.coverBlob && !ui.editCoverInput.files?.[0]) book.coverBlob = res.coverBlob;
      book.totalBytes = total;
      book.etag = probe.headers.get('etag') || book.etag;
      await idbPut(STORE_BOOKS, book);
      if (state.activeBookId === book.id) renderChapters();
      setToast(`Re-parsed ${book.chapters.length} chapters cleanly.`, 'ok');
    }
  } catch (err) {
    setToast(`Re-parse failed: ${err.message}`, 'error');
  } finally {
    ui.reparseChaptersBtn.disabled = false;
    ui.reparseChaptersBtn.textContent = '↻ Re-parse Chapters';
  }
});

// Export active book's notes & quote highlights as Markdown (.md)
ui.exportMdBtn?.addEventListener('click', () => {
  const book = getActiveBook();
  if (!book) {
    setToast('Open a book first.', 'error');
    return;
  }
  const list = state.bookmarks
    .filter((bm) => bm.bookId === book.id)
    .sort((a, b) => a.timeSec - b.timeSec);
  if (list.length === 0) {
    setToast('No bookmarks or highlights to export for this book.', 'error');
    return;
  }
  const lines = [
    `# ${book.title}`,
    book.author ? `**Author:** ${book.author}` : '',
    book.series ? `**Series:** ${book.series}` : '',
    Array.isArray(book.tags) && book.tags.length ? `**Tags:** ${book.tags.map((t) => `#${t.replace(/\s+/g, '-')}`).join(' ')}` : '',
    `**Exported:** ${new Date().toISOString().slice(0, 10)}`,
    '',
    '---',
    '',
  ].filter(Boolean);

  let lastCh = null;
  for (const bm of list) {
    const chTitle = bm.chapterTitle || 'Notes';
    if (chTitle !== lastCh) {
      lines.push(`## ${chTitle}`, '');
      lastCh = chTitle;
    }
    const note = (bm.note || '').trim() || '*(bookmark)*';
    lines.push(`- **${fmtTime(bm.timeSec)}** — ${note}`);
  }
  lines.push('');

  const safeName = (book.title || 'notes').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-') || 'notes';
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${safeName}-notes.md`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  setToast(`Exported ${list.length} note(s) to ${safeName}-notes.md`, 'ok');
});

// Edit book metadata & custom cover modal
const closeEditBook = () => ui.editBookModal.classList.add('hidden');
ui.closeEditBookBtn.addEventListener('click', closeEditBook);
ui.cancelEditBookBtn.addEventListener('click', closeEditBook);
ui.editBookModal.addEventListener('click', (e) => {
  if (e.target === ui.editBookModal) closeEditBook();
});
ui.editBookForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const book = state.books.find((b) => b.id === state.editingBookId);
  if (!book) return;
  book.title = ui.editTitle.value.trim() || book.title;
  book.author = ui.editAuthor.value.trim();
  book.series = ui.editSeries.value.trim();
  book.year = ui.editYear.value.trim();
  book.tags = ui.editTags.value.split(',').map((t) => t.trim()).filter(Boolean);
  const coverFile = ui.editCoverInput.files?.[0];
  if (coverFile) {
    book.coverBlob = coverFile;
  }
  const newUrl = ui.editUrlInput.value.trim();
  const oldUrl = book.zipUrl || book.url || '';
  let urlReplaced = false;
  let cacheKept = false;
  if (newUrl && newUrl !== oldUrl && (book.source === 'url' || oldUrl)) {
    try {
      const probe = await fetch(newUrl, { headers: { Range: 'bytes=0-31' } });
      if (probe.status !== 206 && probe.status !== 200) {
        throw new Error(`HTTP ${probe.status}`);
      }
      const newEtag = probe.headers.get('etag') || '';
      const cr = probe.headers.get('content-range') || '';
      const m = cr.match(/\/(\d+)$/);
      const newSize = m ? Number(m[1]) : Number(probe.headers.get('content-length') || 0);
      const sameFile =
        (newEtag && book.etag && newEtag === book.etag) ||
        (newSize > 0 && book.totalBytes > 0 && newSize === book.totalBytes);

      if (book.isRemoteZip) book.zipUrl = newUrl;
      book.url = newUrl;
      book.supportsRange = probe.status === 206;
      if (newEtag) book.etag = newEtag;
      if (newSize > 0) book.totalBytes = newSize;

      if (sameFile) {
        cacheKept = true;
      } else if (!book.offlineReady && book.bytesDownloaded > 0) {
        // Different file size/ETag -> safely reset partial download so bytes never corrupt
        if (book.opfsName) await removeOpfsFile(book.opfsName);
        book.bytesDownloaded = 0;
        book.opfsName = null;
      }
      urlReplaced = true;
    } catch (err) {
      setToast(`New URL check failed: ${err.message}`, 'error');
      return;
    }
  }
  await idbPut(STORE_BOOKS, book);
  closeEditBook();
  renderLibrary();
  if (state.activeBookId === book.id) {
    ui.nowTitle.textContent = book.title;
    ui.nowAuthor.textContent = book.author || book.year || book.format.toUpperCase();
    if (coverFile) {
      if (state.activeCoverUrl) URL.revokeObjectURL(state.activeCoverUrl);
      state.activeCoverUrl = URL.createObjectURL(coverFile);
      renderStageCoverOrLyrics(book);
      updateMediaSession(book);
    }
    if (urlReplaced && !book.offlineReady && !book.isRemoteZip) {
      const resumeAt = book.positionSec || 0;
      const wasPlaying = !ui.audio.paused;
      ui.audio.src = book.url;
      ui.audio.addEventListener('loadedmetadata', () => {
        if (resumeAt > 0 && resumeAt < ui.audio.duration) ui.audio.currentTime = resumeAt;
        if (wasPlaying) ui.audio.play().catch(() => {});
      }, { once: true });
    }
    updateOfflineUI(book);
  }
  setToast(
    urlReplaced
      ? cacheKept
        ? `URL replaced — progress & partial cache preserved!`
        : `URL replaced — progress, chapters & notes preserved!`
      : `Updated "${book.title}".`,
    'ok'
  );
});
ui.speedSlider.addEventListener('input', () => applySpeed(ui.speedSlider.value, true));
ui.speedInput.addEventListener('change', () => applySpeed(ui.speedInput.value, true));
ui.speedMinusBtn.addEventListener('click', () => applySpeed(Number(ui.speedSlider.value) - 0.05, true));
ui.speedPlusBtn.addEventListener('click', () => applySpeed(Number(ui.speedSlider.value) + 0.05, true));
document.querySelectorAll('.speed-preset').forEach((btn) => {
  btn.addEventListener('click', () => applySpeed(btn.dataset.speed, true));
});

// Library grid overlay controls
ui.openGridBtn.addEventListener('click', () => {
  renderLibraryGrid();
  ui.libraryOverlay.classList.remove('hidden');
});
ui.closeGridBtn.addEventListener('click', () => {
  ui.libraryOverlay.classList.add('hidden');
  setBottomNavActive('player');
});
ui.gridAddFileBtn.addEventListener('click', () => ui.fileInput.click());
ui.gridAddUrlBtn?.addEventListener('click', () => {
  ui.gridUrlForm.classList.toggle('hidden');
  if (!ui.gridUrlForm.classList.contains('hidden')) ui.gridUrlInput.focus();
});
ui.gridUrlCancelBtn?.addEventListener('click', () => {
  ui.gridUrlForm.classList.add('hidden');
  ui.gridUrlInput.value = '';
});
ui.gridUrlForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = ui.gridUrlInput.value.trim();
  if (!url) return;
  const saveOffline = ui.gridSaveOfflineToggle.checked;
  ui.gridUrlInput.value = '';
  ui.gridUrlForm.classList.add('hidden');
  ui.libraryOverlay.classList.add('hidden');
  setBottomNavActive('player');
  await addUrlBook(url, saveOffline);
});
ui.gridSearch.addEventListener('input', renderLibraryGrid);
ui.gridSort.addEventListener('change', renderLibraryGrid);
ui.gridFilters.querySelectorAll('.pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.gridFilter = btn.dataset.filter || 'all';
    ui.gridFilters.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderLibraryGrid();
  });
});

ui.sleepSelect.addEventListener('change', () => {
  const v = ui.sleepSelect.value;
  state.sleepTimerEnd = null;
  state.sleepEndOfChapter = false;
  if (v === 'chapter') {
    state.sleepEndOfChapter = true;
    setToast('Will pause at end of current chapter.');
  } else if (Number(v) > 0) {
    state.sleepTimerEnd = Date.now() + Number(v) * 1000;
    setToast(`Sleep timer set for ${Math.round(Number(v) / 60)} min.`);
  }
});

ui.volumeRange.addEventListener('input', () => {
  ui.audio.volume = Number(ui.volumeRange.value);
});

ui.dlToggleBtn.addEventListener('click', () => {
  const book = getActiveBook();
  if (book) startResumableDownload(book);
});
ui.dlDeleteBtn.addEventListener('click', async () => {
  const book = getActiveBook();
  if (!book || !book.opfsName) return;
  await removeOpfsFile(book.opfsName);
  book.opfsName = null;
  book.bytesDownloaded = 0;
  book.offlineReady = false;
  await idbPut(STORE_BOOKS, book);
  updateOfflineUI(book);
  renderLibrary();
  setToast('Offline cache removed.');
});

ui.tabChapters.addEventListener('click', () => {
  ui.tabChapters.classList.add('active');
  ui.tabBookmarks.classList.remove('active');
  ui.chaptersPanel.classList.remove('hidden');
  ui.bookmarksPanel.classList.add('hidden');
});
ui.tabBookmarks.addEventListener('click', () => {
  ui.tabBookmarks.classList.add('active');
  ui.tabChapters.classList.remove('active');
  ui.bookmarksPanel.classList.remove('hidden');
  ui.chaptersPanel.classList.add('hidden');
});
ui.chapterSearch.addEventListener('input', renderChapters);

ui.bookmarkForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const book = getActiveBook();
  if (!book) return;
  const ch = book.chapters[state.activeChapterIdx];
  const bm = {
    id: makeId(),
    bookId: book.id,
    timeSec: getGlobalTimeSec(book),
    chapterTitle: ch ? ch.title : '',
    note: ui.bookmarkNote.value.trim(),
    createdAt: Date.now(),
  };
  await idbPut(STORE_BOOKMARKS, bm);
  state.bookmarks.push(bm);
  ui.bookmarkNote.value = '';
  renderBookmarks();
  setToast('Bookmark saved.', 'ok');
});

ui.exportStateBtn.addEventListener('click', () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    books: state.books.map(({ coverBlob, ...rest }) => rest),
    bookmarks: state.bookmarks,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'thebloodbook-backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

ui.importStateBtn.addEventListener('click', () => ui.importInput.click());
ui.importInput.addEventListener('change', async () => {
  const file = ui.importInput.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    for (const bm of data.bookmarks || []) {
      await idbPut(STORE_BOOKMARKS, bm);
    }
    for (const b of data.books || []) {
      const existing = state.books.find((x) => x.id === b.id);
      if (existing) {
        existing.positionSec = Math.max(existing.positionSec || 0, b.positionSec || 0);
        await idbPut(STORE_BOOKS, existing);
      } else {
        await idbPut(STORE_BOOKS, { ...b, coverBlob: null });
      }
    }
    state.books = (await idbAll(STORE_BOOKS)).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
    state.bookmarks = await idbAll(STORE_BOOKMARKS);
    renderLibrary();
    renderBookmarks();
    setToast('Backup imported.', 'ok');
  } catch (err) {
    setToast(`Import failed: ${err.message}`, 'error');
  }
  ui.importInput.value = '';
});

// Mobile drawers & Android Phone bottom navigation
function setBottomNavActive(tab) {
  const map = {
    player: ui.navPlayer,
    library: ui.navLibrary,
    chapters: ui.navChapters,
    bookmarks: ui.navBookmarks,
  };
  Object.entries(map).forEach(([k, btn]) => {
    if (btn) btn.classList.toggle('active', k === tab);
  });
}

function closeAllOverlays() {
  ui.leftPane.classList.remove('open');
  ui.rightPane.classList.remove('open');
  ui.libraryOverlay.classList.add('hidden');
  ui.speedPopover.classList.add('hidden');
  ui.readerOverlay.classList.add('hidden');
  setBottomNavActive('player');
}

function pushOverlayHistory(name) {
  if (window.matchMedia('(max-width: 1024px)').matches) {
    history.pushState({ bloodbookOverlay: name }, '');
  }
}

window.addEventListener('popstate', () => {
  closeAllOverlays();
});

ui.openLeftBtn.addEventListener('click', () => {
  ui.leftPane.classList.add('open');
  pushOverlayHistory('left');
});
ui.closeLeftBtn.addEventListener('click', () => {
  ui.leftPane.classList.remove('open');
  setBottomNavActive('player');
});
ui.openRightBtn.addEventListener('click', () => {
  ui.rightPane.classList.add('open');
  pushOverlayHistory('right');
});
ui.closeRightBtn.addEventListener('click', () => {
  ui.rightPane.classList.remove('open');
  setBottomNavActive('player');
});

ui.navPlayer?.addEventListener('click', () => {
  closeAllOverlays();
});
ui.navLibrary?.addEventListener('click', () => {
  ui.rightPane.classList.remove('open');
  ui.leftPane.classList.remove('open');
  renderLibraryGrid();
  ui.libraryOverlay.classList.remove('hidden');
  setBottomNavActive('library');
  pushOverlayHistory('grid');
});
ui.navChapters?.addEventListener('click', () => {
  ui.libraryOverlay.classList.add('hidden');
  ui.leftPane.classList.remove('open');
  ui.tabChapters.click();
  ui.rightPane.classList.add('open');
  setBottomNavActive('chapters');
  pushOverlayHistory('chapters');
});
ui.navBookmarks?.addEventListener('click', () => {
  ui.libraryOverlay.classList.add('hidden');
  ui.leftPane.classList.remove('open');
  ui.tabBookmarks.click();
  ui.rightPane.classList.add('open');
  setBottomNavActive('bookmarks');
  pushOverlayHistory('bookmarks');
});

// Keyboard shortcuts
window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); ui.playBtn.click(); }
  else if (e.code === 'ArrowLeft') ui.back15Btn.click();
  else if (e.code === 'ArrowRight') ui.fwd30Btn.click();
  else if (e.key === '[') ui.prevChBtn.click();
  else if (e.key === ']') ui.nextChBtn.click();
});

// Media Session controls
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => ui.audio.play());
  navigator.mediaSession.setActionHandler('pause', () => ui.audio.pause());
  navigator.mediaSession.setActionHandler('seekbackward', () => {
    const sec = state.mediaKeysMode === 'seekStep' ? state.skipBackSec : 15;
    ui.audio.currentTime = Math.max(0, (ui.audio.currentTime || 0) - sec);
  });
  navigator.mediaSession.setActionHandler('seekforward', () => {
    const sec = state.mediaKeysMode === 'seekStep' ? state.skipFwdSec : 15;
    ui.audio.currentTime = (ui.audio.currentTime || 0) + sec;
  });
  navigator.mediaSession.setActionHandler('previoustrack', () => {
    if (state.mediaKeysMode === 'chapter') {
      ui.prevChBtn.click();
    } else {
      const sec = state.mediaKeysMode === 'seekStep' ? state.skipBackSec : 15;
      ui.audio.currentTime = Math.max(0, (ui.audio.currentTime || 0) - sec);
    }
  });
  navigator.mediaSession.setActionHandler('nexttrack', () => {
    if (state.mediaKeysMode === 'chapter') {
      ui.nextChBtn.click();
    } else {
      const sec = state.mediaKeysMode === 'seekStep' ? state.skipFwdSec : 15;
      ui.audio.currentTime = (ui.audio.currentTime || 0) + sec;
    }
  });
}

// PWA install & Service Worker with one-click Update Available banner
if ('serviceWorker' in navigator) {
  let reloadingForSw = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadingForSw) return;
    reloadingForSw = true;
    window.location.reload();
  });

  function showSwUpdateBanner(worker) {
    if (!ui.updateBanner || !worker) return;
    ui.updateBanner.classList.remove('hidden');
    ui.updateBanner.onclick = () => {
      ui.updateBanner.classList.add('hidden');
      worker.postMessage({ type: 'SKIP_WAITING' });
    };
  }

  navigator.serviceWorker.register('./sw.js').then((reg) => {
    if (reg.waiting) showSwUpdateBanner(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const installing = reg.installing;
      if (!installing) return;
      installing.addEventListener('statechange', () => {
        if (installing.state === 'installed' && navigator.serviceWorker.controller) {
          showSwUpdateBanner(installing);
        }
      });
    });
  }).catch(() => {});
}
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstall = e;
  ui.installBtn.classList.remove('hidden');
});
ui.installBtn.addEventListener('click', async () => {
  if (!state.deferredInstall) return;
  state.deferredInstall.prompt();
  await state.deferredInstall.userChoice;
  state.deferredInstall = null;
  ui.installBtn.classList.add('hidden');
});

// Progressive platform tagging (desktop / tablet / phone + ios / android)
function applyPlatformClasses() {
  const w = window.innerWidth;
  const device = w <= 680 ? 'phone' : w <= 1024 ? 'tablet' : 'desktop';
  const ua = navigator.userAgent || '';
  const isIpadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  const os = /iPhone|iPad|iPod/i.test(ua) || isIpadOS ? 'ios' : /Android/i.test(ua) ? 'android' : 'other';
  document.documentElement.dataset.device = device;
  document.documentElement.dataset.os = os;
  document.documentElement.dataset.standalone = window.matchMedia('(display-mode: standalone)').matches ? '1' : '0';
}
applyPlatformClasses();
window.addEventListener('resize', applyPlatformClasses);

// Request persistent OPFS storage on Android/Chromium so offline books aren't evicted
async function requestPersistentStorage() {
  try {
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      const already = await navigator.storage.persisted?.();
      if (!already) await navigator.storage.persist();
    }
  } catch {}
}

// ---------------- Boot ----------------
(async function init() {
  requestPersistentStorage();
  state.db = await openDb();
  state.books = (await idbAll(STORE_BOOKS)).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  state.bookmarks = await idbAll(STORE_BOOKMARKS);
  state.stats = await idbAll(STORE_STATS);
  await loadWasm();
  await finishDropboxPkceIfPresent();
  await finishGoogleDriveAuthIfPresent();
  renderLibrary();
  if (state.books.length > 0) {
    await selectBook(state.books[0].id);
  }
  const params = new URLSearchParams(window.location.search);
  const qUrl = params.get('url');
  const openLibrary =
    params.get('view') === 'library' ||
    (!qUrl && window.matchMedia('(display-mode: standalone)').matches);
  if (qUrl) {
    await addUrlBook(qUrl, false);
  } else if (openLibrary) {
    renderLibraryGrid();
    ui.libraryOverlay.classList.remove('hidden');
    setBottomNavActive('library');
  }

  // OS File Handler launchQueue (installed desktop PWA "Open with TheBloodBook")
  if ('launchQueue' in window && typeof window.launchQueue.setConsumer === 'function') {
    window.launchQueue.setConsumer(async (launchParams) => {
      if (!launchParams || !Array.isArray(launchParams.files) || launchParams.files.length === 0) return;
      const files = [];
      for (const h of launchParams.files) {
        try { files.push(await h.getFile()); } catch {}
      }
      if (files.length > 0) {
        ui.libraryOverlay.classList.add('hidden');
        setBottomNavActive('player');
        await handleSelectedFiles(files);
      }
    });
  }
})();
