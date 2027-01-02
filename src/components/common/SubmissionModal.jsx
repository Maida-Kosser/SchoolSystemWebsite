import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";
import SchoolButton from "./SchoolButton";

export default function SubmissionModal({ notice, onClose, title }) {
  const isWarning = notice?.type === "warning";

  return (
    <Modal isOpen={Boolean(notice)} onOpenChange={(open) => !open && onClose()} placement="center" size="md" classNames={{ base: "submission-modal", closeButton: "submission-modal-close" }}>
      <ModalContent>
        <ModalHeader className="submission-modal-header">
          <span className={`submission-modal-icon${isWarning ? " is-warning" : ""}`} aria-hidden="true">
            {isWarning ? "!" : <svg viewBox="0 0 52 52" fill="none"><path d="M14 27l8 8 16-18" /></svg>}
          </span>
          <span>{title}</span>
        </ModalHeader>
        <ModalBody className="submission-modal-body">
          <p>{notice?.text}</p>
          <SchoolButton color="primary" onPress={onClose}>Done</SchoolButton>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
