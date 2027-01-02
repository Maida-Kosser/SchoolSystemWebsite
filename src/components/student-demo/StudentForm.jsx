import { useState } from "react";
import { Select, SelectItem } from "@heroui/react";
import SchoolButton from "../common/SchoolButton";
import { FormInput, FormTextarea } from "../common/FormFields";
import { grades, readStudentForm, today } from "../../lib/students";

export default function StudentForm({
  student,
  onSave,
  submitLabel = "Save student",
}) {
  const [validationError, setValidationError] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    const values = readStudentForm(event.currentTarget);
    if (Object.values(values).some((value) => !value)) {
      setValidationError("Please complete every field using more than spaces.");
      return;
    }
    setValidationError("");
    onSave(values);
  }
  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      {validationError && (
        <p className="form-error full-width" role="alert">
          {validationError}
        </p>
      )}
      <FormInput
        name="fullName"
        label="Full Name"
        placeholder="Enter student name"
        defaultValue={student?.fullName}
        maxLength={100}
      />
      <FormInput
        name="fatherName"
        label="Father Name"
        placeholder="Enter father name"
        defaultValue={student?.fatherName}
        maxLength={100}
      />
      <FormInput
        name="dateOfBirth"
        label="Date of Birth"
        type="date"
        max={today()}
        defaultValue={student?.dateOfBirth}
      />
      <FormInput
        name="contact"
        label="Contact Number"
        type="tel"
        placeholder="03XX-XXXXXXX"
        defaultValue={student?.contact}
        minLength={7}
        maxLength={20}
      />
      <FormInput
        name="email"
        label="Email Address"
        type="email"
        placeholder="email@example.com"
        defaultValue={student?.email}
        maxLength={254}
      />
      <Select
        name="grade"
        label="Grade Level"
        labelPlacement="outside"
        variant="flat"
        radius="sm"
        color="default"
        classNames={{ trigger: "school-field-wrapper" }}
        isRequired
        validationBehavior="native"
        defaultSelectedKeys={[student?.grade || "6"]}
      >
        {grades.map((grade) => (
          <SelectItem
            key={grade}
            textValue={`Grade ${grade}`}
          >{`Grade ${grade}`}</SelectItem>
        ))}
      </Select>
      <FormTextarea
        className="full-width"
        name="address"
        label="Address"
        placeholder="Enter address"
        defaultValue={student?.address}
        maxLength={250}
      />
      <div className="full-width form-actions">
        <SchoolButton type="submit" color="primary" size="lg" radius="sm">
          {submitLabel}
        </SchoolButton>
      </div>
    </form>
  );
}
