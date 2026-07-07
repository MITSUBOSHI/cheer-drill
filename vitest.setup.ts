import "@testing-library/jest-dom/vitest";

// Node 24+は --localstorage-file 未指定だと localStorage グローバルが undefined になり、
// jsdom の実装を隠してしまう。テスト用にインメモリ実装を提供する。
function isStorageUsable(): boolean {
  try {
    globalThis.localStorage.setItem("__probe__", "1");
    globalThis.localStorage.removeItem("__probe__");
    return true;
  } catch {
    return false;
  }
}

if (!isStorageUsable()) {
  const data = new Map<string, string>();
  const memoryStorage: Storage = {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    getItem: (key) => (data.has(key) ? data.get(key)! : null),
    key: (index) => [...data.keys()][index] ?? null,
    removeItem: (key) => {
      data.delete(key);
    },
    setItem: (key, value) => {
      data.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, "localStorage", {
    value: memoryStorage,
    writable: true,
    configurable: true,
  });
}
