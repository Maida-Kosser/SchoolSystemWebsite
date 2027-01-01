import { sampleStudents } from '../data/students';
const storageKey = 'gsg-demo-students-v1';

// Data is stored in this browser only; there is no backend.
export function loadStudents() {
  const stored = localStorage.getItem(storageKey);
  if (stored === null) return sampleStudents;
  const students = JSON.parse(stored);
  if (!Array.isArray(students)) throw new Error('Invalid saved data');
  return students;
}
export function saveStudents(students) {
  localStorage.setItem(storageKey, JSON.stringify(students));
}
