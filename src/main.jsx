import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider, ToastProvider } from "@heroui/react";
import App from "./App";
import { StudentProvider } from "./store/StudentStore";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HeroUIProvider>
      <ToastProvider placement="top-center" />
      <StudentProvider>
        <App />
      </StudentProvider>
    </HeroUIProvider>
  </StrictMode>,
);
