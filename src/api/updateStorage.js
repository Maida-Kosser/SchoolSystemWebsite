const key = "gsg-demo-updates-v1";
export function loadUpdates() {
  const value = localStorage.getItem(key);
  if (!value) return [];
  const parsed = JSON.parse(value);
  if (!Array.isArray(parsed)) throw new Error("Invalid updates data");
  return parsed;
}
export function saveUpdates(updates) {
  localStorage.setItem(key, JSON.stringify(updates));
}
