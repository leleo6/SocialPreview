const DB_NAME = 'instapreview';
const STORE_NAME = 's';
const KEY = 'p';

function req(r) {
  return new Promise((ok, no) => {
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
}

/**
 * Opens the IndexedDB database for SocialPreview.
 * @returns {Promise<IDBDatabase>}
 */
export function openDb() {
  const o = indexedDB.open(DB_NAME, 1);
  o.onupgradeneeded = () => {
    if (!o.result.objectStoreNames.contains(STORE_NAME)) {
      o.result.createObjectStore(STORE_NAME);
    }
  };
  return req(o);
}

/**
 * Loads the persisted profile state from IndexedDB.
 * @param {IDBDatabase} db
 * @returns {Promise<object|undefined>}
 */
export function getProfile(db) {
  return req(db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(KEY));
}

/**
 * Persists the profile state into IndexedDB.
 * @param {IDBDatabase} db
 * @param {object} state
 * @returns {Promise<IDBValidKey>}
 */
export function putProfile(db, state) {
  return req(db.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(state, KEY));
}
