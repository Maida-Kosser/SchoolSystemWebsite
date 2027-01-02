import { Card, CardBody } from "@heroui/react";

export default function SchoolCard({
  children,
  className = "",
  bodyClassName = "",
  ...props
}) {
  return (
    <Card
      className={`school-card ${className}`}
      radius="sm"
      shadow="sm"
      {...props}
    >
      <CardBody className={bodyClassName}>{children}</CardBody>
    </Card>
  );
}
