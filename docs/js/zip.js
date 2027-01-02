// Zero-dependency ZIP reader supporting local File.slice and remote HTTP 206 Range readers.
// Handles method 0 (STORE) and method 8 (DEFLATE via native DecompressionStream).

import { makeFileReader } from './utils.js';

const textDecoder = new TextDecoder();

export async function extractAllZipEntriesFromReader(reader, filterFn = null) {
  const tailLen = Math.min(reader.size, 65557);
  const tailStart = reader.size - tailLen;
  const tail = await reader.read(tailStart, reader.size - 1);
  const tailDv = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);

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

export async function extractZipEntriesFromReader(reader) {
  return extractAllZipEntriesFromReader(reader, (name) => /\.(mp3|m4b|m4a)$/i.test(name));
}

export async function readZipEntryFromReader(reader, entry) {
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

export async function extractZipEntries(zipFile) {
  return extractZipEntriesFromReader(makeFileReader(zipFile));
}

export async function readZipEntryFile(zipFile, entry) {
  return readZipEntryFromReader(makeFileReader(zipFile), entry);
}
