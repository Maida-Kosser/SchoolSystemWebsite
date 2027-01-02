import { useState } from "react";
import Section from "../common/Section";
import SchoolCard from "../common/SchoolCard";
import SchoolButton from "../common/SchoolButton";
import {
  loadApplications,
  removeApplication,
} from "../../api/applicationStorage";

export default function TestApplications() {
  const [state, setState] = useState(() => {
    try {
      return { applications: loadApplications(), error: "" };
    } catch {
      return {
        applications: [],
        error: "Unable to read applications from this browser.",
      };
    }
  });
  const [removing, setRemoving] = useState(null);
  function remove(id) {
    try {
      removeApplication(id);
      setState({ applications: loadApplications(), error: "" });
      setRemoving(null);
    } catch {
      setState((previous) => ({
        ...previous,
        error: "Unable to remove the test application.",
      }));
    }
  }
  return (
    <Section
      id="test-applications"
      title="Test applications"
      description="Fictional entries from the admission form, stored only in this browser."
    >
      {state.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
      {state.applications.length ? (
        <div className="update-list">
          {state.applications.map((item) => (
            <SchoolCard key={item.id} bodyClassName="update-body">
              <h3>{item.studentName}</h3>
              <p>
                {/^\d+$/.test(item.grade) ? `Class ${item.grade}` : item.grade}{" "}
                · {item.parentName}
              </p>
              <p>
                {item.parentEmail} ·{" "}
                {item.countryCode ? `${item.countryCode} ` : ""}
                {item.parentPhone}
              </p>
              {removing === item.id ? (
                <div className="student-actions">
                  <span>Remove this test application?</span>
                  <SchoolButton
                    size="sm"
                    variant="bordered"
                    onPress={() => setRemoving(null)}
                  >
                    Cancel
                  </SchoolButton>
                  <SchoolButton
                    size="sm"
                    color="danger"
                    onPress={() => remove(item.id)}
                  >
                    Confirm delete
                  </SchoolButton>
                </div>
              ) : (
                <SchoolButton
                  size="sm"
                  variant="light"
                  color="danger"
                  onPress={() => setRemoving(item.id)}
                >
                  Delete
                </SchoolButton>
              )}
            </SchoolCard>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          No test applications saved in this browser.
        </div>
      )}
    </Section>
  );
}
