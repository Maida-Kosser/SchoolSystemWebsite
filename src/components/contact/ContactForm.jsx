import { useState } from "react";
import { FormInput, FormSelect, FormTextarea } from "../common/FormFields";
import SchoolButton from "../common/SchoolButton";
import SubmissionModal from "../common/SubmissionModal";
import { sendSchoolEnquiry } from "../../lib/sendSchoolEnquiry";

const initial = {
  queryType: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  city: "",
  message: "",
};
function validate(values) {
  const errors = {};
  if (!values.queryType) errors.queryType = "Please choose a topic.";
  if (values.firstName.trim().length < 2)
    errors.firstName = "Please enter your first name.";
  if (values.lastName.trim().length < 2)
    errors.lastName = "Please enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!/^03\d{9}$/.test(values.phone))
    errors.phone = "Please enter an 11-digit mobile number starting with 03.";
  if (values.city.trim().length < 2) errors.city = "Please enter your city.";
  if (!values.message.trim()) errors.message = "Please write a short message.";
  return errors;
}

const topics = ["Admissions", "Classes", "School life", "Other"].map(
  (label) => ({ key: label, label }),
);

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  function update(field, value) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  }
  function fieldError(name) {
    return {
      isInvalid: Boolean(errors[name]),
      errorMessage: errors[name],
      validationBehavior: "aria",
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setAttempted(true);
    setNotice(null);
    if (sending || Object.keys(nextErrors).length) return;
    setSending(true);
    try {
      await sendSchoolEnquiry({
        subject: "New school website enquiry",
        from_name: "GSG Contact",
        ...values,
      });
      setValues(initial);
      setErrors({});
      setAttempted(false);
      setNotice({
        type: "success",
        text: "Your query has been sent successfully.",
      });
    } catch {
      setNotice({
        type: "error",
        text: "Your query could not be sent. Please check your connection and try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      className="form-grid contact-query-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <FormSelect
        name="queryType"
        className="full-width"
        label="Type of Query"
        placeholder="Select a topic"
        value={values.queryType}
        onChange={(event) => update("queryType", event.target.value)}
        options={topics}
        error={errors.queryType}
      />
      <FormInput
        name="firstName"
        label="First Name"
        placeholder="First Name"
        maxLength={100}
        value={values.firstName}
        onValueChange={(value) => update("firstName", value)}
        {...fieldError("firstName")}
      />
      <FormInput
        name="lastName"
        label="Last Name"
        placeholder="Last Name"
        maxLength={100}
        value={values.lastName}
        onValueChange={(value) => update("lastName", value)}
        {...fieldError("lastName")}
      />
      <FormInput
        name="email"
        label="Email"
        type="email"
        placeholder="email@example.com"
        maxLength={254}
        value={values.email}
        onValueChange={(value) => update("email", value)}
        {...fieldError("email")}
      />
      <FormInput
        name="phone"
        label="Mobile Number"
        type="tel"
        placeholder="03XXXXXXXXX"
        inputMode="numeric"
        maxLength={11}
        value={values.phone}
        onValueChange={(value) => update("phone", value.replace(/\D/g, ""))}
        {...fieldError("phone")}
      />
      <FormInput
        className="full-width"
        name="city"
        label="City"
        placeholder="Enter city"
        maxLength={100}
        value={values.city}
        onValueChange={(value) => update("city", value)}
        {...fieldError("city")}
      />
      <FormTextarea
        className="full-width"
        name="message"
        label="Message"
        placeholder="How can we help?"
        maxLength={1000}
        value={values.message}
        onValueChange={(value) => update("message", value)}
        {...fieldError("message")}
      />
      {notice?.type === "error" && (
        <p
          className={`full-width application-notice ${notice.type}`}
          role={notice.type === "error" ? "alert" : "status"}
        >
          {notice.text}
        </p>
      )}
      <SubmissionModal notice={notice?.type !== "error" ? notice : null} onClose={() => setNotice(null)} title="Message sent" />
      <div className="full-width form-actions">
        <SchoolButton
          type="submit"
          size="lg"
          isLoading={sending}
          isDisabled={sending}
        >
          {sending ? "Sending..." : "Send Query"}
        </SchoolButton>
      </div>
    </form>
  );
}
