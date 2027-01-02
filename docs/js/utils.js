// Shared formatting, sorting, and byte-range reader helpers for TheBloodBook.

export function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) sec = 0;
  const s = Math.floor(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function fmtBytes(n) {
  if (!Number.isFinite(n) || n <= 0) return '0 B';
  if (n >= 1024 * 1024 * 1024) return `${(n / (1024 ** 3)).toFixed(2)} GB`;
  if (n >= 1024 * 1024) return `${(n / (1024 ** 2)).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${n} B`;
}

export function cleanFileName(name) {
  return decodeURIComponent(name || 'Untitled Audiobook')
    .replace(/\.(m4b|mp3|m4a|mp4)$/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function naturalSortFiles(files) {
  return Array.from(files).sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' })
  );
}

export function getBookProgressPct(b) {
  const totalSec = (b.durationMs || 0) / 1000;
  return totalSec > 0 ? Math.min(100, Math.round(((b.positionSec || 0) / totalSec) * 100)) : 0;
}

export function findChapterIndex(chapters, ms) {
  if (!chapters || chapters.length === 0) return -1;
  let idx = 0;
  for (let i = 0; i < chapters.length; i++) {
    if (ms >= chapters[i].start_ms) idx = i;
    else break;
  }
  return idx;
}

export function rebuildMultiChapters(book) {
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

export function makeFileReader(file) {
  return {
    size: file.size,
    async read(start, endInclusive) {
      const safeEnd = Math.min(endInclusive + 1, file.size);
      const buf = await file.slice(start, safeEnd).arrayBuffer();
      return new Uint8Array(buf);
    },
  };
}

export function makeUrlReader(url, totalSize) {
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

export function parseAtomHeaderJsFallback(hdr) {
  if (hdr.byteLength < 8) return null;
  const dv = new DataView(hdr.buffer, hdr.byteOffset, hdr.byteLength);
  let size = dv.getUint32(0, false);
  const type = String.fromCharCode(hdr[4], hdr[5], hdr[6], hdr[7]);
  if (size === 1 && hdr.byteLength >= 16) {
    size = Number(dv.getBigUint64(8, false));
  }
  return { type, size };
}

export function probeAudioDurationMs(fileOrUrl) {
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
