import { useEffect, useState } from "react";
import { Spinner } from "@heroui/react";
import { useReducedMotion } from "framer-motion";

// A brief, non-blocking welcome indicator; it does not delay the page content.
export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible || reduceMotion) return null;
  return (
    <div className="page-loader" role="status">
      <Spinner size="sm" color="current" />
      <span>Welcome to GSG</span>
    </div>
  );
}
