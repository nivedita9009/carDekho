// Generates a stable anonymous identifier stored in localStorage so the
// backend can scope shortlist/search-history per browser without a full
// login flow (out of scope for this assignment).
export function getUserId() {
  const key = "cf-user-id";
  let id = window.localStorage.getItem(key);
  if (!id) {
    id = "u_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    window.localStorage.setItem(key, id);
  }
  return id;
}

export default getUserId;
