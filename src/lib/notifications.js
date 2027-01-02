import { addToast } from "@heroui/react";

export function showNotice(title, description, color = "default") {
  addToast({ title, description, color, timeout: 4500 });
}
