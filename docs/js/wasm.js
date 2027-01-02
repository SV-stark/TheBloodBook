// Blood WebAssembly loader and typed buffer-marshaling helpers.

const textDecoder = new TextDecoder();

export async function loadWasmModule(url = './bloodbook.wasm') {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const bytes = await res.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const exports = instance.exports;
  if (typeof exports.__wasm_call_ctors === 'function') exports.__wasm_call_ctors();
  return exports;
}

export function callWasmJson(wasm, fnName, inputBytes, initialOutCap = 65536) {
  if (!wasm || typeof wasm[fnName] !== 'function') {
    throw new Error(`Wasm export ${fnName} not available`);
  }
  const inLen = inputBytes.byteLength;
  const inPtr = wasm.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) throw new Error('blood_alloc failed for input buffer');
  try {
    new Uint8Array(wasm.memory.buffer, inPtr, inLen).set(inputBytes);
    let outCap = initialOutCap;
    for (let attempt = 0; attempt < 4; attempt++) {
      const outPtr = wasm.blood_alloc(outCap, 16) >>> 0;
      if (!outPtr) throw new Error('blood_alloc failed for output buffer');
      try {
        const needed = wasm[fnName](inPtr, inLen, outPtr, outCap) >>> 0;
        if (needed === 0) return null;
        if (needed <= outCap) {
          const outSlice = new Uint8Array(wasm.memory.buffer, outPtr, needed);
          return JSON.parse(textDecoder.decode(outSlice));
        }
        outCap = needed + 64;
      } finally {
        wasm.blood_free(outPtr, outCap);
      }
    }
    throw new Error('Wasm output buffer grew past retry limit');
  } finally {
    wasm.blood_free(inPtr, inLen);
  }
}

export function callWasmText(wasm, fnName, inputBytes, initialOutCap = 1024) {
  if (!wasm || typeof wasm[fnName] !== 'function') return '';
  const inLen = inputBytes.byteLength;
  const inPtr = wasm.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) return '';
  try {
    new Uint8Array(wasm.memory.buffer, inPtr, inLen).set(inputBytes);
    let outCap = initialOutCap;
    for (let attempt = 0; attempt < 3; attempt++) {
      const outPtr = wasm.blood_alloc(outCap, 16) >>> 0;
      if (!outPtr) return '';
      try {
        const needed = wasm[fnName](inPtr, inLen, outPtr, outCap) >>> 0;
        if (needed === 0) return '';
        if (needed <= outCap) {
          return textDecoder.decode(new Uint8Array(wasm.memory.buffer, outPtr, needed));
        }
        outCap = needed + 32;
      } finally {
        wasm.blood_free(outPtr, outCap);
      }
    }
    return '';
  } finally {
    wasm.blood_free(inPtr, inLen);
  }
}

export function parseMp3DurationWasm(wasm, headerBytes, totalFileSize) {
  if (!wasm || typeof wasm.bb_parse_mp3_duration !== 'function' || !headerBytes || headerBytes.byteLength < 4) return 0;
  const inLen = headerBytes.byteLength;
  const inPtr = wasm.blood_alloc(inLen, 16) >>> 0;
  if (!inPtr) return 0;
  try {
    new Uint8Array(wasm.memory.buffer, inPtr, inLen).set(headerBytes);
    const lo = totalFileSize >>> 0;
    const hi = Math.floor(totalFileSize / 4294967296) >>> 0;
    return wasm.bb_parse_mp3_duration(inPtr, inLen, lo, hi) >>> 0;
  } finally {
    wasm.blood_free(inPtr, inLen);
  }
}
