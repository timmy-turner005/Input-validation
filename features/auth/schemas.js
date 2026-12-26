import { z } from "zod";

export const ROLE_OPTIONS = [
  { value: "student", label: "Student" },
  { value: "teacher", label: "Teacher" },
  { value: "employee", label: "Employee" },
  { value: "founder", label: "Founder" },
  { value: "other", label: "Other" },
];

export const ACQUISITION_OPTIONS = [
  { value: "google", label: "Google" },
  { value: "friend", label: "Referred by friend" },
  { value: "other", label: "Other" },
];

export const ROLE_LABELS = Object.fromEntries(
  ROLE_OPTIONS.map((item) => [item.value, item.label])
);

export const ACQUISITION_LABELS = Object.fromEntries(
  ACQUISITION_OPTIONS.map((item) => [item.value, item.label])
);

const VALID_ROLE_VALUES = ROLE_OPTIONS.map((r) => r.value);

export const signupSchema = z
  .object({
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email("Please enter a valid email address."),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters long."),
    confirmPassword: z.string(),
    firstName: z.string().trim().min(1, "First name is required."),
    lastName: z.string().trim().min(1, "Last name is required."),
    role: z.enum(VALID_ROLE_VALUES, {
      error: "Please select a role.",
    }),
    acquisition: z.array(z.string()).default([]),
    terms: z.literal(true, {
      error: "You must agree to the terms and conditions.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long."),
});

export const profileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required."),
  lastName: z.string().trim().min(1, "Last name is required."),
  role: z.enum(VALID_ROLE_VALUES, {
    error: "Please select a role.",
  }),
  acquisition: z.array(z.string()).default([]),
});

function formatZodErrors(zodError) {
  const fieldErrors = {};
  for (const issue of zodError.issues) {
    const key = String(issue.path[0] ?? "general");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export function parseSignupFormData(formData) {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    confirmPassword: String(formData.get("confirm-password") ?? ""),
    firstName: String(formData.get("first-name") ?? ""),
    lastName: String(formData.get("last-name") ?? ""),
    role: String(formData.get("role") ?? ""),
    acquisition: formData.getAll("acquisition").map(String),
    terms: formData.get("terms") !== null,
  };

  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: formatZodErrors(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}

export function parseLoginFormData(formData) {
  const raw = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: formatZodErrors(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}

export function parseProfileFormData(formData) {
  const raw = {
    firstName: String(formData.get("first-name") ?? ""),
    lastName: String(formData.get("last-name") ?? ""),
    role: String(formData.get("role") ?? ""),
    acquisition: formData.getAll("acquisition").map(String),
  };

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: formatZodErrors(parsed.error) };
  }
  return { ok: true, data: parsed.data };
}
