export const loadHelpers = async () => {
  if (process.env.IS_OFFLINE) {
    // Local helpers (index.js in your layers/helper_lib folder)
    const localHelpers = await import("./index.js");
    return localHelpers; // everything exported from index.js
  } else {
    // Prod helpers (npm module datman-helpers)
    try {
      const prodHelpers = await import("datman-helpers");
      return prodHelpers; // everything exported from datman-helpers
    } catch (err) {
      console.error("Failed to load 'datman-helpers' in production:", err);
      throw err;
    }
  }
};