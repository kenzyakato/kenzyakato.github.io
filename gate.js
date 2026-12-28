/* 非公開作品の復号 — vault.js の暗号データを、正しいパスワードでのみブラウザ内で復号する。 */
(() => {
  const V = window.VAULT;
  const KEY_NAME = "kk-vault-key-v2";
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const store = {
    get() { try { return sessionStorage.getItem(KEY_NAME) || localStorage.getItem(KEY_NAME); } catch (e) { return null; } },
    set(v, remember) { try { sessionStorage.setItem(KEY_NAME, v); if (remember) localStorage.setItem(KEY_NAME, v); } catch (e) {} },
    clear() { try { sessionStorage.removeItem(KEY_NAME); localStorage.removeItem(KEY_NAME); } catch (e) {} }
  };
  const ok = !!(V && window.crypto && crypto.subtle);

  async function deriveRaw(pw) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64(V.salt), iterations: V.iter, hash: "SHA-256" }, base, 256);
  }
  async function decrypt(raw) {
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(V.iv) }, key, b64(V.ct));
    return new TextDecoder().decode(pt);
  }
  function load(code) {
    const s = document.createElement("script");
    s.textContent = code; // window.SITE_PRIVATE を定義する
    document.head.appendChild(s); s.remove();
    return !!window.SITE_PRIVATE;
  }

  window.KKVault = {
    async unlock(pw, remember) {
      if (!ok) return false;
      try {
        const raw = await deriveRaw(pw);
        const loaded = load(await decrypt(raw));
        if (loaded) store.set(toB64(raw), remember);
        return loaded;
      } catch (e) { return false; }
    },
    lock() { store.clear(); delete window.SITE_PRIVATE; }
  };

  // 記憶済みのキーがあれば自動で復号
  const saved = ok && store.get();
  if (saved) decrypt(b64(saved)).then(code => {
    if (load(code) && window.KKApp) window.KKApp.refresh();
  }).catch(() => store.clear());
})();
