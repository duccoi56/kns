// IndexedDB Durable Mirror & BroadcastChannel Multi-Tab Sync — Cẩm Nang Kỹ Năng Sống v16.4.0
(function (global) {
  'use strict';

  const DB_NAME = 'cam_nang_kns_db_v1';
  const DB_VERSION = 1;
  const STORE_NAME = 'kv';
  const STATE_KEY = 'state_v3';
  const CHANNEL_NAME = 'cam_nang_kns_sync_v1';
  const TAB_ID = 'tab_' + Math.random().toString(36).slice(2) + '_' + Date.now();

  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
        req.onblocked = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function saveStateToIDB(stateObj) {
    try {
      const db = await openDB();
      if (!db) return false;
      return await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put({ state: stateObj, updatedAt: Date.now() }, STATE_KEY);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
          tx.onabort = () => resolve(false);
        } catch (e) {
          resolve(false);
        }
      });
    } catch (e) {
      return false;
    }
  }

  async function loadStateFromIDB() {
    try {
      const db = await openDB();
      if (!db) return null;
      return await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get(STATE_KEY);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (e) {
          resolve(null);
        }
      });
    } catch (e) {
      return null;
    }
  }

  function initMultiTabSync(opts) {
    const storageKey = (opts && opts.storageKey) || 'cam_nang_kns_state_v3';
    const onExternalUpdate = opts && typeof opts.onExternalUpdate === 'function' ? opts.onExternalUpdate : null;
    let channel = null;

    if (typeof BroadcastChannel !== 'undefined') {
      try {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = (ev) => {
          const msg = ev && ev.data;
          if (!msg || msg.senderId === TAB_ID || msg.type !== 'STATE_UPDATED') return;
          if (onExternalUpdate) onExternalUpdate(msg);
        };
      } catch (e) {
        channel = null;
      }
    }

    if (typeof global.addEventListener === 'function') {
      global.addEventListener('storage', (ev) => {
        if (ev && ev.key === storageKey && ev.newValue && onExternalUpdate) {
          onExternalUpdate({ type: 'STATE_UPDATED', source: 'storage' });
        }
      });
    }

    return {
      notifyStateUpdated() {
        if (!channel) return;
        try {
          channel.postMessage({ type: 'STATE_UPDATED', senderId: TAB_ID, updatedAt: Date.now() });
        } catch (e) {}
      },
      close() {
        if (channel) {
          try { channel.close(); } catch (e) {}
          channel = null;
        }
      }
    };
  }

  global.KNS_IDB_SYNC = {
    saveStateToIDB,
    loadStateFromIDB,
    initMultiTabSync
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNS_IDB_SYNC;
  }
})(typeof window !== 'undefined' ? window : globalThis);
