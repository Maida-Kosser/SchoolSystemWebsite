import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { useState } from "react";
import SchoolButton from "../common/SchoolButton";
import Section from "../common/Section";
import StudentForm from "./StudentForm";
import { useStudents } from "../../store/StudentStore";
import { image } from "../../data/school";

export default function Admission() {
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const [submitted, setSubmitted] = useState(false);
  const { addStudent, error } = useStudents();
  function openForm() {
    setSubmitted(false);
    onOpen();
  }
  function saveStudent(values) {
    if (addStudent(values)) setSubmitted(true);
  }
  return (
    <Section id="admission" tone="admission-section">
      <div className="admission-grid">
        <img
          src={image("dark-logo.png")}
          alt="Government School for Girls"
          className="admission-logo"
          loading="lazy"
        />
        <div>
          <h2>Join Government School for Girls</h2>
          <p className="lead">
            Empowering the next generation with education, confidence, and
            excellence. Apply now to be a part of our vibrant community.
          </p>
          <SchoolButton
            color="primary"
            radius="sm"
            size="lg"
            onPress={openForm}
          >
            Apply Now
          </SchoolButton>
        </div>
      </div>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        size={submitted ? "md" : "2xl"}
        scrollBehavior="inside"
        placement="center"
        classNames={{
          header: "modal-heading",
          closeButton: "text-white z-10 hover:bg-white/20",
        }}
      >
        <ModalContent>
          {submitted ? (
            <>
              <ModalHeader>Student Added</ModalHeader>
              <ModalBody>
                <p className="py-5">
                  The student was saved in this browser's demo records. No
                  application was sent to the school.
                </p>
              </ModalBody>
              <ModalFooter>
                <SchoolButton
                  as="a"
                  href="#students"
                  color="primary"
                  onPress={onClose}
                >
                  View Students
                </SchoolButton>
                <SchoolButton variant="light" onPress={onClose}>
                  Close
                </SchoolButton>
              </ModalFooter>
            </>
          ) : (
            <>
              <ModalHeader>Student Admission Form</ModalHeader>
              <ModalBody>
                <p className="form-notice">
                  Demo only: enter fictional details. Records are stored in this
                  browser and are not sent to the school.
                </p>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <StudentForm onSave={saveStudent} submitLabel="Add Student" />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </Section>
  );
}
