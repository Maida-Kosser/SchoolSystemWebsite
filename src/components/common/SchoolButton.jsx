import { Button } from "@heroui/react";

// A single place for the site's button sizes and corners.
export default function SchoolButton({
  children,
  color = "primary",
  radius = "sm",
  ...props
}) {
  return (
    <Button color={color} radius={radius} {...props}>
      {children}
    </Button>
  );
}
