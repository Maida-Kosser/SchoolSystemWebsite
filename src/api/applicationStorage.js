const storageKey = "gsg-demo-applications-v1";
export function loadApplications() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [];
  const parsed = JSON.parse(saved);
  if (!Array.isArray(parsed)) throw new Error("Invalid application data");
  return parsed;
}
export function saveApplication(application) {
  const saved = loadApplications();
  const id =
    globalThis.crypto?.randomUUID?.() ??
    `application-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  localStorage.setItem(
    storageKey,
    JSON.stringify([
      { ...application, id, createdAt: new Date().toISOString() },
      ...saved,
    ]),
  );
}
export function removeApplication(id) {
  const applications = loadApplications();
  localStorage.setItem(
    storageKey,
    JSON.stringify(applications.filter((application) => application.id !== id)),
  );
}
