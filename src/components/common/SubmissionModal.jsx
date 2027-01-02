import { useEffect, useRef } from "react";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/react";

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function SubmissionModal({ notice, onClose, title }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const isWarning = notice?.type === "warning";

  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(() => closeRef.current(), isWarning ? 9000 : 6000);
    return () => window.clearTimeout(timer);
  }, [notice, isWarning]);

  return (
    <Modal
      isOpen={Boolean(notice)}
      onOpenChange={(open) => !open && onClose()}
      placement="center"
      size="md"
      isDismissable
      hideCloseButton
      classNames={{ base: "submission-modal" }}
    >
      <ModalContent onClick={onClose}>
        <button type="button" aria-label="Close confirmation" className="submission-modal-close" onClick={(event) => { event.stopPropagation(); onClose(); }}>
          <CloseIcon />
        </button>
        <ModalHeader className="submission-modal-header">
          <span className={`submission-modal-icon${isWarning ? " is-warning" : ""}`} aria-hidden="true">
            {isWarning ? "!" : <svg viewBox="0 0 52 52" fill="none"><path d="M14 27l8 8 16-18" /></svg>}
          </span>
          <span>{title}</span>
        </ModalHeader>
        <ModalBody className="submission-modal-body">
          <p>{notice?.text}</p>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
