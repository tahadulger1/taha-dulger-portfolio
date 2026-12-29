/** localStorage; engelliyse tercih yalnızca bu ziyaret için geçerli olur. */
export const storage = {
  get(key: string) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Depolama engelli.
    }
  }
};
