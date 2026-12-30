type Area = 'localStorage' | 'sessionStorage';

const safe = (area: Area) => ({
  get(key: string) {
    try {
      return window[area].getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      window[area].setItem(key, value);
    } catch {
      // Depolama engelli: değer yalnızca bu sayfa açıkken geçerli olur.
    }
  }
});

/** Ziyaretler arasında kalan tercihler. */
export const storage = safe('localStorage');
/** Yalnızca bu oturumda (sekme kapanana kadar) kalanlar. */
export const session = safe('sessionStorage');
