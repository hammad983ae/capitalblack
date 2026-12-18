import { fleet } from "./site";

export type FieldType = "text" | "email" | "tel" | "date" | "time" | "number" | "select" | "textarea" | "radio";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: readonly string[];
  autoComplete?: string;
  placeholder?: string;
  /** Grid span on wide screens: 1 = half width, 2 = full width. */
  span?: 1 | 2;
};

export const bookingFields: Field[] = [
  { name: "firstName", label: "First name", type: "text", required: true, autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", required: true, autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Telephone number", type: "tel", required: true, autoComplete: "tel" },
  { name: "date", label: "Date Needed", type: "date", required: true },
  { name: "time", label: "Time Needed", type: "time", required: true },
  { name: "passengers", label: "Number of passengers", type: "number", required: true },
  { name: "carType", label: "Type of Car", type: "select", options: fleet },
  { name: "pickup", label: "Pick Up Location", type: "text", required: true, span: 2, autoComplete: "off" },
  { name: "stops", label: "Any Stops or wait time", type: "text", required: true, span: 2 },
  { name: "dropoff", label: "Drop Off Location", type: "text", required: true, span: 2, autoComplete: "off" },
  { name: "message", label: "Message", type: "textarea", span: 2 },
];

export const corporateFields: Field[] = [
  { name: "company", label: "Company Name", type: "text", required: true, autoComplete: "organization" },
  { name: "contactName", label: "Contact Person Name", type: "text", required: true, autoComplete: "name" },
  { name: "title", label: "Title / Position", type: "text", required: true, autoComplete: "organization-title" },
  { name: "email", label: "Business Email", type: "email", required: true, autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, autoComplete: "tel" },
  { name: "address", label: "Company Address", type: "text", required: true, autoComplete: "street-address" },
  { name: "monthlyTrips", label: "Estimated Monthly Trips", type: "number" },
  { name: "billing", label: "Preferred Billing", type: "radio", options: ["Monthly Invoice", "Credit Card"] },
  { name: "notes", label: "Special Requirements or Notes", type: "textarea", span: 2 },
];

export const forms = {
  booking: { subject: "New ride request", fields: bookingFields },
  corporate: { subject: "New corporate account application", fields: corporateFields },
} as const;

export type FormKind = keyof typeof forms;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates untrusted input against a field list. Returns cleaned values or errors by field. */
export function validate(fields: Field[], input: Record<string, unknown>) {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const raw = input[f.name];
    const v = typeof raw === "string" ? raw.trim().slice(0, f.type === "textarea" ? 4000 : 300) : "";
    if (f.required && !v) {
      errors[f.name] = `${f.label} is required.`;
      continue;
    }
    if (v && f.type === "email" && !EMAIL_RE.test(v)) errors[f.name] = "Enter a valid email address.";
    if (v && f.type === "tel" && v.replace(/\D/g, "").length < 7) errors[f.name] = "Enter a valid phone number.";
    if (v && f.type === "number" && !/^\d{1,4}$/.test(v)) errors[f.name] = "Enter a number.";
    if (v && f.options && !f.options.includes(v)) errors[f.name] = "Choose one of the options.";
    values[f.name] = v;
  }
  return { values, errors, ok: Object.keys(errors).length === 0 };
}
