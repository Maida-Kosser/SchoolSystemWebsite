import { useState } from "react";
import Section from "../common/Section";
import SchoolButton from "../common/SchoolButton";
import SchoolCard from "../common/SchoolCard";
import { FormInput, FormTextarea } from "../common/FormFields";
import useUpdates from "../../hooks/useUpdates";

export default function ManageUpdates() {
  const { updates, error, addUpdate, deleteUpdate } = useUpdates();
  const [message, setMessage] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") || "").trim();
    const body = String(data.get("message") || "").trim();
    if (!title || !body) {
      setMessage("Please fill in both fields.");
      return;
    }
    if (addUpdate(title, body)) {
      form.reset();
      setMessage("Update saved in this browser only.");
    }
  }
  return (
    <Section id="manage-updates" title="Manage Updates" tone="cream">
      <p className="demo-note">
        Testing only: updates are stored in this browser and are not published
        online.
      </p>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      {message && (
        <p role="status" className="status-message">
          {message}
        </p>
      )}
      <SchoolCard bodyClassName="portal-form-body">
        <form className="portal-form" onSubmit={submit}>
          <FormInput
            name="title"
            label="Update title"
            maxLength={100}
            placeholder="Enter a title"
          />
          <FormTextarea
            name="message"
            label="Update details"
            maxLength={500}
            placeholder="Write an update"
          />
          <SchoolButton type="submit">Add Update</SchoolButton>
        </form>
      </SchoolCard>
      <div className="update-list">
        {updates.map((item) => (
          <SchoolCard key={item.id} bodyClassName="update-body">
            <h3>{item.title}</h3>
            <p>{item.message}</p>
            {deleteId === item.id ? (
              <div className="student-actions">
                <span>Remove this update?</span>
                <SchoolButton
                  size="sm"
                  variant="bordered"
                  onPress={() => setDeleteId(null)}
                >
                  Cancel
                </SchoolButton>
                <SchoolButton
                  size="sm"
                  color="danger"
                  onPress={() => {
                    if (deleteUpdate(item.id)) {
                      setDeleteId(null);
                      setMessage("Update removed from this browser.");
                    }
                  }}
                >
                  Confirm delete
                </SchoolButton>
              </div>
            ) : (
              <SchoolButton
                size="sm"
                variant="light"
                color="danger"
                onPress={() => setDeleteId(item.id)}
              >
                Delete
              </SchoolButton>
            )}
          </SchoolCard>
        ))}
      </div>
    </Section>
  );
}
