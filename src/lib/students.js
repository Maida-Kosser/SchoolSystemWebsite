export const grades = ["6", "7", "8", "9", "10"];
export function today() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");
}
export function readStudentForm(form) {
  const data = new FormData(form);
  return Object.fromEntries(
    [
      "fullName",
      "fatherName",
      "dateOfBirth",
      "contact",
      "email",
      "grade",
      "address",
    ].map((name) => [name, String(data.get(name) ?? "").trim()]),
  );
}
