import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface RiskAlertProps {
  title: string;
  description: string;
  severity?: "warning" | "error";
}

export const RiskAlert = ({ title, description, severity = "warning" }: RiskAlertProps) => {
  return (
    <Alert variant={severity === "error" ? "destructive" : "default"} className="border-l-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  );
};
