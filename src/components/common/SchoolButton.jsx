import { Button } from "@heroui/react";

// A single place for the site's button sizes and corners.
export default function SchoolButton({
  children,
  color = "primary",
  radius = "sm",
  variant = "solid",
  isIconOnly = false,
  className = "",
  ...props
}) {
  return (
    <Button color={color} radius={radius} variant={variant} isIconOnly={isIconOnly} className={`${!isIconOnly && color === "primary" ? `school-button school-button--${variant}` : ""} ${className}`} {...props}>
      {children}
    </Button>
  );
}
