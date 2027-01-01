export function validateApplication(values) {
  const errors = {};
  if (values.studentName.trim().length < 2) errors.studentName = 'Please enter the student name (at least 2 characters).';
  if (!values.city) errors.city = 'Please select a city.';
  if (!values.campus) errors.campus = 'Please select a campus.';
  if (!values.grade) errors.grade = 'Please select a class level.';
  if (values.parentName.trim().length < 2) errors.parentName = 'Please enter the parent name (at least 2 characters).';
  if (!/^03\d{9}$/.test(values.parentPhone)) errors.parentPhone = 'Enter an 11-digit mobile number, for example 03031234567.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.parentEmail.trim())) errors.parentEmail = 'Please enter a valid email address.';
  return errors;
}
