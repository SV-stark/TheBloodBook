// Transcript parsing (SRT, VTT, LRC), EPUB chapter matching, and speech-aware timing model.

export function parseTimestampMs(raw) {
  const clean = raw.trim().replace(',', '.');
  const parts = clean.split(':').map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 3) return Math.round((parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000);
  if (parts.length === 2) return Math.round((parts[0] * 60 + parts[1]) * 1000);
  return Math.round(parts[0] * 1000);
}

export function parseSrtOrVtt(text) {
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

export function parseLrc(text) {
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

export function parseTranscriptFile(fileName, text) {
  if (/\.lrc$/i.test(fileName)) return parseLrc(text);
  return parseSrtOrVtt(text);
}

export function resolveZipPath(baseDir, relPath) {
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

export function parseSmilTimeMs(val) {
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

export function normalizeChapterKey(raw, bookTitle = '') {
  let s = (raw || '').toLowerCase();
  if (bookTitle) {
    const bt = bookTitle.toLowerCase().trim();
    if (bt.length >= 4) s = s.replace(bt, ' ');
  }
  s = s.replace(/^\s*\d+\s*[-–—:.]\s*/, '');
  s = s.replace(/[^a-z0-9\s]+/g, ' ').replace(/\s+/g, ' ').trim();
  s = s.split(' ').map((w) => NUM_WORDS[w] || w).join(' ');
  return s;
}

export function isFrontOrBackMatter(label) {
  return /^(cover|title\s*page|title|copyright|dedication|table\s*of\s*contents|contents|toc|nav|opening\s*credits|end\s*credits|credits|about\s*the\s*author|also\s*by|acknowledg|praise|publisher)/i.test((label || '').trim());
}

export function chapterMatchScore(audioNorm, epubNorm) {
  if (!audioNorm || !epubNorm) return 0;
  if (audioNorm === epubNorm) return 100;
  if (audioNorm.includes(epubNorm) || epubNorm.includes(audioNorm)) return 75;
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

export function isSceneBreakText(text) {
  return /^[\s*•·.\-—_#◆◇~]+$/.test((text || '').trim()) && (text || '').trim().length > 0;
}

export function estimateSpeechWeight(text, isHeading = false) {
  const s = (text || '').trim();
  if (!s) return 0.5;
  if (isSceneBreakText(s)) return 4.2;

  const words = s.split(/\s+/).filter(Boolean).length;
  const alphaChars = (s.match(/[a-zA-Z]/g) || []).length;
  const digits = (s.match(/\d/g) || []).length;
  const sentenceEnds = (s.match(/[.!?]+/g) || []).length;
  const clauseBreaks = (s.match(/[;:—…–]+/g) || []).length;
  const commas = (s.match(/,/g) || []).length;

  let w = (words * 1.0) + (alphaChars * 0.065) + (digits * 0.65);
  w += (sentenceEnds * 1.15) + (clauseBreaks * 0.55) + (commas * 0.25);
  w += 1.1;

  if (isHeading) {
    w = (w * 1.25) + 2.4;
  }
  return Math.max(1.2, w);
}

export function distributeParagraphsOverRange(paragraphs, startMs, endMs, chapterIdx = -1) {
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

export function buildCuesFromChapterMap(audioChapters, epubChapters, mapping) {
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
