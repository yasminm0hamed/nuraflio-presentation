/** Resolve a file in /public respecting Vite's `base` setting. */
export const asset = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;
