const STORAGE_KEY = 'veloce_session_id_v1';

let cachedSessionId: string | null = null;

/**
 * Anonymous session id used as the Convex key for cart, wishlist and orders.
 * There is no account system yet, so state follows this browser until it is cleared.
 */
export function getSessionId(): string {
  if (cachedSessionId) return cachedSessionId;

  try {
    let id = localStorage.getItem(STORAGE_KEY);
    if (!id) {
      id =
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      localStorage.setItem(STORAGE_KEY, id);
    }
    cachedSessionId = id;
    return id;
  } catch {
    cachedSessionId = 'anonymous';
    return cachedSessionId;
  }
}
