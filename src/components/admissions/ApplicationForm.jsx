import { useState } from "react";
import { RadioGroup, Radio } from "@heroui/react";
import { FormInput, FormSelect } from "../common/FormFields";
import SchoolButton from "../common/SchoolButton";
import SubmissionModal from "../common/SubmissionModal";
import {
  campusOptions,
  cityOptions,
  classOptions,
} from "../../data/admissions";
import { validateApplication } from "../../lib/validateApplication";
import { sendSchoolEnquiry } from "../../lib/sendSchoolEnquiry";
import { sendAdmissionConfirmation } from "../../lib/sendAdmissionConfirmation";

const emptyForm = {
  studentName: "",
  gender: "",
  city: "",
  campus: "",
  grade: "",
  parentName: "",
  parentPhone: "",
  parentEmail: "",
};

export default function ApplicationForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);

  function update(field, value) {
    const next = { ...values, [field]: value };
    if (field === "city") next.campus = "";
    setValues(next);
    if (attempted) setErrors(validateApplication(next));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateApplication(values);
    setErrors(validationErrors);
    setAttempted(true);
    setNotice(null);
    if (Object.keys(validationErrors).length || sending) return;

    setSending(true);
    try {
      await sendSchoolEnquiry({
        subject: "New school admission enquiry",
        from_name: "GSG Admissions",
        ...values,
        studentName: values.studentName.trim(),
        parentName: values.parentName.trim(),
        parentEmail: values.parentEmail.trim(),
        email: values.parentEmail.trim(),
      });
      let confirmationAccepted = false;
      try {
        const city = cityOptions.find((option) => option.key === values.city);
        const campus = (campusOptions[values.city] || []).find(
          (option) => option.key === values.campus,
        );
        confirmationAccepted = await sendAdmissionConfirmation({
          to_email: values.parentEmail.trim(),
          parent_name: values.parentName.trim(),
          student_name: values.studentName.trim(),
          gender: values.gender,
          city: city?.label || values.city,
          campus: campus?.label || values.campus,
          grade: /^\d+$/.test(values.grade) ? `Class ${values.grade}` : values.grade,
          parent_phone: values.parentPhone,
        });
      } catch {
        // The school already received the enquiry; don't invite a duplicate submission.
      }
      setValues(emptyForm);
      setErrors({});
      setAttempted(false);
      setNotice({
        type: confirmationAccepted ? "success" : "warning",
        text: confirmationAccepted
          ? "Your admission enquiry was submitted. A confirmation email has been requested."
          : "Your admission enquiry was submitted, but we could not send a confirmation email. Please contact the school if you need a copy.",
      });
    } catch {
      setNotice({
        type: "error",
        text: "Your enquiry could not be sent. Please check your connection and try again.",
      });
    } finally {
      setSending(false);
    }
  }

  function fieldError(name) {
    return { isInvalid: Boolean(errors[name]), errorMessage: errors[name] };
  }

  return (
    <form
      className="form-grid application-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <FormInput
        className="full-width"
        name="studentName"
        label="Student Name"
        placeholder="Enter student name"
        maxLength={100}
        value={values.studentName}
        onValueChange={(value) => update("studentName", value)}
        validationBehavior="aria"
        {...fieldError("studentName")}
      />
      <RadioGroup
        className="full-width"
        name="gender"
        label="Student Gender"
        orientation="horizontal"
        value={values.gender}
        onValueChange={(value) => update("gender", value)}
        color="primary"
      >
        <Radio value="male">Male</Radio>
        <Radio value="female">Female</Radio>
      </RadioGroup>
      <FormSelect
        name="city"
        label="Select City"
        placeholder="Select a city"
        value={values.city}
        onChange={(event) => update("city", event.target.value)}
        options={cityOptions}
        error={errors.city}
      />
      <FormSelect
        name="campus"
        label="Select Campus"
        placeholder={values.city ? "Select a campus" : "Choose a city first"}
        value={values.campus}
        onChange={(event) => update("campus", event.target.value)}
        options={campusOptions[values.city] || []}
        disabled={!values.city}
        error={errors.campus}
      />
      <FormSelect
        className="full-width"
        name="grade"
        label="Class Level"
        placeholder="Select a class"
        value={values.grade}
        onChange={(event) => update("grade", event.target.value)}
        options={classOptions.map((item) => ({
          key: item,
          label: /^\d+$/.test(item) ? `Class ${item}` : item,
        }))}
        error={errors.grade}
      />
      <FormInput
        className="full-width"
        name="parentName"
        label="Parent Name"
        placeholder="Enter parent name"
        maxLength={100}
        value={values.parentName}
        onValueChange={(value) => update("parentName", value)}
        validationBehavior="aria"
        {...fieldError("parentName")}
      />
      <FormInput
        className="full-width"
        name="parentPhone"
        label="Parent Contact Number"
        placeholder="03031234567"
        type="tel"
        inputMode="numeric"
        maxLength={11}
        value={values.parentPhone}
        onValueChange={(value) =>
          update("parentPhone", value.replace(/\D/g, ""))
        }
        validationBehavior="aria"
        {...fieldError("parentPhone")}
      />
      <FormInput
        className="full-width"
        name="parentEmail"
        label="Parent Email Address"
        placeholder="parent@example.com"
        type="email"
        maxLength={254}
        value={values.parentEmail}
        onValueChange={(value) => update("parentEmail", value)}
        validationBehavior="aria"
        {...fieldError("parentEmail")}
      />
      {notice?.type === "error" && (
        <p
          className={`full-width application-notice ${notice.type}`}
          role={notice.type === "error" ? "alert" : "status"}
        >
          {notice.text}
        </p>
      )}
      <SubmissionModal notice={notice?.type !== "error" ? notice : null} onClose={() => setNotice(null)} title="Application received" />
      <div className="full-width form-actions">
        <SchoolButton
          type="submit"
          size="lg"
          isLoading={sending}
          isDisabled={sending}
        >
          {sending ? "Sending..." : "Apply"}
        </SchoolButton>
      </div>
    </form>
  );
}
