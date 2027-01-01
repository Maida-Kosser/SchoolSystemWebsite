import { useState } from 'react';
import { RadioGroup, Radio } from '@heroui/react';
import { FormInput, FormSelect } from './FormFields';
import SchoolButton from './SchoolButton';
import { campusOptions, cityOptions, classOptions } from '../data/admissions';
import { validateApplication } from '../lib/validateApplication';

const emptyForm = { studentName: '', gender: '', city: '', campus: '', grade: '', parentName: '', parentPhone: '', parentEmail: '' };

export default function ApplicationForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);

  function update(field, value) {
    const next = { ...values, [field]: value };
    if (field === 'city') next.campus = '';
    setValues(next);
    if (attempted) setErrors(validateApplication(next));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateApplication(values);
    setErrors(validationErrors);
    setAttempted(true);
    if (Object.keys(validationErrors).length) return;
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://formsubmit.co/maidakosser01@gmail.com';
    const details = { ...values, studentName: values.studentName.trim(), parentName: values.parentName.trim(), parentEmail: values.parentEmail.trim(), _subject: 'New school admission enquiry', _template: 'table' };
    Object.entries(details).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden'; input.name = name; input.value = value;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
  }

  function fieldError(name) { return { isInvalid: Boolean(errors[name]), errorMessage: errors[name] }; }

  return <form className="form-grid application-form" onSubmit={handleSubmit} noValidate>
    <FormInput className="full-width" name="studentName" label="Student Name" placeholder="Enter student name" maxLength={100} value={values.studentName} onValueChange={(value) => update('studentName', value)} validationBehavior="aria" {...fieldError('studentName')} />
    <RadioGroup className="full-width" name="gender" label="Student Gender" orientation="horizontal" value={values.gender} onValueChange={(value) => update('gender', value)} color="primary"><Radio value="male">Male</Radio><Radio value="female">Female</Radio></RadioGroup>
    <FormSelect name="city" label="Select City" placeholder="Select a city" value={values.city} onChange={(event) => update('city', event.target.value)} options={cityOptions} error={errors.city} />
    <FormSelect name="campus" label="Select Campus" placeholder={values.city ? 'Select a campus' : 'Choose a city first'} value={values.campus} onChange={(event) => update('campus', event.target.value)} options={campusOptions[values.city] || []} disabled={!values.city} error={errors.campus} />
    <FormSelect className="full-width" name="grade" label="Class Level" placeholder="Select a class" value={values.grade} onChange={(event) => update('grade', event.target.value)} options={classOptions.map((item) => ({ key: item, label: /^\d+$/.test(item) ? `Class ${item}` : item }))} error={errors.grade} />
    <FormInput className="full-width" name="parentName" label="Parent Name" placeholder="Enter parent name" maxLength={100} value={values.parentName} onValueChange={(value) => update('parentName', value)} validationBehavior="aria" {...fieldError('parentName')} />
    <FormInput className="full-width" name="parentPhone" label="Parent Contact Number" placeholder="03031234567" type="tel" inputMode="numeric" maxLength={11} value={values.parentPhone} onValueChange={(value) => update('parentPhone', value.replace(/\D/g, ''))} validationBehavior="aria" {...fieldError('parentPhone')} />
    <FormInput className="full-width" name="parentEmail" label="Parent Email Address" placeholder="parent@example.com" type="email" maxLength={254} value={values.parentEmail} onValueChange={(value) => update('parentEmail', value)} validationBehavior="aria" {...fieldError('parentEmail')} />
    <div className="full-width form-actions"><SchoolButton type="submit" size="lg">Apply</SchoolButton></div>
  </form>;
}
