// AES-256-GCM Encrypted Backup Module (PBKDF2-SHA256) — Cẩm Nang Kỹ Năng Sống v14.5.0
(function (global) {
  'use strict';

  const ITERATIONS = 100000;

  function getSubtle() {
    const c = global.crypto || (typeof crypto !== 'undefined' ? crypto : null);
    return c && c.subtle ? c : null;
  }

  function isSupported() {
    return Boolean(getSubtle());
  }

  function isEncryptedEnvelope(obj) {
    return Boolean(
      obj && typeof obj === 'object' && obj.knsEncrypted === true && obj.v === 1 &&
      typeof obj.salt === 'string' && typeof obj.iv === 'string' && typeof obj.ct === 'string'
    );
  }

  function bytesToBase64(bytes) {
    if (typeof Buffer !== 'undefined') return Buffer.from(bytes).toString('base64');
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function base64ToBytes(b64) {
    if (typeof Buffer !== 'undefined') return new Uint8Array(Buffer.from(b64, 'base64'));
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveAesKey(passphrase, saltBytes, iterations) {
    const c = getSubtle();
    if (!c) throw new Error('Trình duyệt không hỗ trợ Web Crypto API (cần HTTPS hoặc localhost).');
    const enc = new TextEncoder();
    const baseKey = await c.subtle.importKey('raw', enc.encode(String(passphrase)), 'PBKDF2', false, ['deriveKey']);
    return c.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: iterations || ITERATIONS, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptBackupPayload(stateObj, passphrase) {
    const pwd = String(passphrase || '');
    if (!pwd) throw new Error('Vui lòng nhập mật khẩu để mã hóa bản sao lưu.');
    const c = getSubtle();
    if (!c) throw new Error('Trình duyệt không hỗ trợ mã hóa Web Crypto.');
    const salt = c.getRandomValues(new Uint8Array(16));
    const iv = c.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(pwd, salt, ITERATIONS);
    const plainBytes = new TextEncoder().encode(JSON.stringify(stateObj));
    const cipherBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, plainBytes);
    return {
      knsEncrypted: true,
      v: 1,
      alg: 'AES-256-GCM',
      kdf: 'PBKDF2-SHA256',
      iter: ITERATIONS,
      salt: bytesToBase64(salt),
      iv: bytesToBase64(iv),
      ct: bytesToBase64(new Uint8Array(cipherBuf))
    };
  }

  async function decryptBackupPayload(envelope, passphrase) {
    if (!isEncryptedEnvelope(envelope)) throw new Error('Định dạng gói mã hóa không hợp lệ.');
    const pwd = String(passphrase || '');
    if (!pwd) throw new Error('Bản sao lưu này được mã hóa — vui lòng nhập mật khẩu vào ô bên trên.');
    const c = getSubtle();
    if (!c) throw new Error('Trình duyệt không hỗ trợ giải mã Web Crypto.');
    const salt = base64ToBytes(envelope.salt);
    const iv = base64ToBytes(envelope.iv);
    const ct = base64ToBytes(envelope.ct);
    const key = await deriveAesKey(pwd, salt, Number(envelope.iter) || ITERATIONS);
    try {
      const plainBuf = await c.subtle.decrypt({ name: 'AES-GCM', iv }, key, ct);
      const text = new TextDecoder().decode(plainBuf);
      return JSON.parse(text);
    } catch (e) {
      throw new Error('Sai mật khẩu hoặc dữ liệu sao lưu đã bị thay đổi.');
    }
  }

  global.KNS_CRYPTO_BACKUP = {
    isSupported,
    isEncryptedEnvelope,
    encryptBackupPayload,
    decryptBackupPayload
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNS_CRYPTO_BACKUP;
  }
})(typeof window !== 'undefined' ? window : globalThis);
