import { useEffect, useState } from "react";
import { loadUpdates, saveUpdates } from "../api/updateStorage";

export default function useUpdates() {
  const [state, setState] = useState(() => {
    try {
      return { updates: loadUpdates(), error: "" };
    } catch {
      return {
        updates: [],
        error: "Unable to read updates from this browser.",
      };
    }
  });
  useEffect(() => {
    function sync(event) {
      if (event.key && event.key !== "gsg-demo-updates-v1") return;
      try {
        setState({ updates: loadUpdates(), error: "" });
      } catch {
        setState({
          updates: [],
          error: "Unable to read updates from this browser.",
        });
      }
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function commit(updates) {
    try {
      saveUpdates(updates);
      setState({ updates, error: "" });
      return true;
    } catch {
      setState((previous) => ({
        ...previous,
        error: "Unable to save updates in this browser.",
      }));
      return false;
    }
  }
  function addUpdate(title, message) {
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `update-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return commit([
      { id, title, message, createdAt: new Date().toISOString() },
      ...state.updates,
    ]);
  }
  function deleteUpdate(id) {
    return commit(state.updates.filter((item) => item.id !== id));
  }
  return { ...state, addUpdate, deleteUpdate };
}
