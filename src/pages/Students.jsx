import { useState } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import Section from "../components/common/Section";
import SchoolButton from "../components/common/SchoolButton";
import SchoolCard from "../components/common/SchoolCard";
import { FormInput } from "../components/common/FormFields";
import { showNotice } from "../lib/notifications";
import StudentForm from "../components/student-demo/StudentForm";
import { useStudents } from "../store/StudentStore";

export default function Students() {
  const { students, error, editStudent, deleteStudent } = useStudents();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState("");
  const term = search.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    [student.fullName, student.fatherName, student.grade].some((value) =>
      String(value).toLowerCase().includes(term),
    ),
  );

  function saveEdit(values) {
    if (editStudent(editing.id, values)) {
      setNotice("Student details updated.");
      showNotice(
        "Student updated",
        "The record has been saved in this browser.",
        "success",
      );
      setEditing(null);
    }
  }
  function confirmDelete() {
    if (deleteStudent(deleting.id)) {
      setNotice("Student removed.");
      showNotice(
        "Student removed",
        "The record was deleted from this browser.",
        "success",
      );
      setDeleting(null);
    }
  }
  return (
    <Section
      id="students"
      title="Student Records"
      description="Explore the admission workflow using the sample students below."
      tone="cream"
    >
      <div className="student-toolbar">
        <div>
          <p className="demo-note">
            Demo records are saved only in this browser. Please use fictional
            information.
          </p>
          <p className="student-count">
            {students.length} {students.length === 1 ? "student" : "students"}
          </p>
        </div>
        <FormInput
          isRequired={false}
          aria-label="Search students"
          placeholder="Search by name or grade"
          value={search}
          onValueChange={setSearch}
          variant="bordered"
          radius="sm"
          className="student-search"
          isClearable
          onClear={() => setSearch("")}
        />
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      {notice && (
        <p className="status-message" role="status">
          {notice}
        </p>
      )}
      {filteredStudents.length ? (
        <div className="student-grid">
          {filteredStudents.map((student) => (
            <SchoolCard key={student.id} className="student-card">
              <div className="student-card-top">
                <div className="student-avatar" aria-hidden="true">
                  {student.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="grade-badge">Grade {student.grade}</span>
              </div>
              <h3>{student.fullName}</h3>
              <p>Father: {student.fatherName}</p>
              <p>{student.email}</p>
              <p>{student.contact}</p>
              <div className="student-actions">
                <SchoolButton
                  size="sm"
                  variant="bordered"
                  color="primary"
                  onPress={() => {
                    setNotice("");
                    setEditing(student);
                  }}
                >
                  Edit
                </SchoolButton>
                <SchoolButton
                  size="sm"
                  variant="light"
                  color="danger"
                  onPress={() => {
                    setNotice("");
                    setDeleting(student);
                  }}
                >
                  Delete
                </SchoolButton>
              </div>
            </SchoolCard>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          {term
            ? "No students match your search."
            : "No students yet. Use Apply Now to add one."}
        </div>
      )}
      <Modal
        isOpen={Boolean(editing)}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
        size="2xl"
        scrollBehavior="inside"
        placement="center"
        classNames={{
          header: "modal-heading",
          closeButton: "text-white z-10 hover:bg-white/20",
        }}
      >
        <ModalContent>
          <ModalHeader>Edit Student</ModalHeader>
          <ModalBody>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {editing && (
              <StudentForm
                key={editing.id}
                student={editing}
                onSave={saveEdit}
                submitLabel="Save Changes"
              />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
      <Modal
        isOpen={Boolean(deleting)}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        placement="center"
      >
        <ModalContent>
          <ModalHeader>Delete Student?</ModalHeader>
          <ModalBody>
            <p>Remove {deleting?.fullName} from this browser's demo records?</p>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
          </ModalBody>
          <ModalFooter>
            <SchoolButton variant="light" onPress={() => setDeleting(null)}>
              Cancel
            </SchoolButton>
            <SchoolButton color="danger" onPress={confirmDelete}>
              Delete Student
            </SchoolButton>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Section>
  );
}
