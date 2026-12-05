// Shared keys connect the specialty page and database-backed booking labels.
export const CARDIOLOGY_SERVICES = [
  { key: "consult", name: "Cardiology Consultation" },
  { key: "ecg", name: "ECG (Electrocardiogram)" },
  { key: "echo", name: "Echocardiography (2D/4D)" },
  { key: "stress", name: "Stress Echocardiography" },
  { key: "holter", name: "Holter Monitoring" },
  { key: "risk", name: "Cardiovascular Risk Review" },
] as const;