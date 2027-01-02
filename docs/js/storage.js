// IndexedDB and Origin Private File System (OPFS) persistence helpers.

export const DB_NAME = 'thebloodbook-db';
export const DB_VERSION = 2;
export const STORE_BOOKS = 'books';
export const STORE_BOOKMARKS = 'bookmarks';
export const STORE_STATS = 'stats';
export const STORE_HANDLES = 'handles';

export function openDb() {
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

export function idbAll(db, storeName) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export function idbPut(db, storeName, value) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function idbDelete(db, storeName, key) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function opfsSupported() {
  return Boolean(navigator.storage && navigator.storage.getDirectory);
}

export async function getOpfsFileHandle(name, create = false) {
  const root = await navigator.storage.getDirectory();
  return root.getFileHandle(name, { create });
}

export async function saveFileToOpfs(bookId, file) {
  if (!(await opfsSupported())) return null;
  const opfsName = `${bookId}.${file.name.toLowerCase().endsWith('.mp3') ? 'mp3' : 'm4b'}`;
  const fh = await getOpfsFileHandle(opfsName, true);
  const writable = await fh.createWritable();
  await writable.write(file);
  await writable.close();
  return opfsName;
}

export async function readOpfsFile(opfsName) {
  if (!(await opfsSupported()) || !opfsName) return null;
  try {
    const fh = await getOpfsFileHandle(opfsName, false);
    return await fh.getFile();
  } catch {
    return null;
  }
}

export async function removeOpfsFile(opfsName) {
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

export async function saveTrackToOpfs(bookId, idx, file) {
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

export async function readOpfsPath(opfsPath) {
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

export async function removeOpfsDir(dirName) {
  if (!(await opfsSupported()) || !dirName) return;
  try {
    const root = await navigator.storage.getDirectory();
    await root.removeEntry(dirName, { recursive: true });
  } catch {}
}
