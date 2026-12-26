"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "@/components/ui/FormField";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUIStore } from "@/stores/useUIStore";
import {
  ACQUISITION_OPTIONS,
  ROLE_OPTIONS,
  parseSignupFormData,
} from "../schemas";
import styles from "./AuthForm.module.css";

export default function SignupForm() {
  const router = useRouter();
  const [errors, setErrors] = useState({});

  const registerUser = useAuthStore((state) => state.registerUser);
  const currentUser = useAuthStore((state) => state.currentUser);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const setAuthNotice = useUIStore((state) => state.setAuthNotice);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const parsed = parseSignupFormData(formData);

    if (!parsed.ok) {
      setErrors(parsed.errors);
      return;
    }

    const result = registerUser(parsed.data);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setAuthNotice(
      `Account created for ${result.user.firstName} (${result.user.email}). Log in below to continue.`
    );
    e.currentTarget.reset();
    router.push("/log-in");
  }

  function handleReset() {
    setErrors({});
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      onReset={handleReset}
      noValidate
    >
      <h2 className={styles.heading}>Welcome on board!</h2>
      <p className={styles.subtitle}>
        We just need a little bit of data from you to get you started 🚀
      </p>

      {hasHydrated && currentUser && (
        <div className={styles.banner}>
          <span>
            Signed in as <strong>{currentUser.firstName}</strong>.
          </span>
          <Link href="/landing" className="inline-link">
            Go to Landing Page →
          </Link>
        </div>
      )}

      <FormField id="email" label="Email" error={errors.email}>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          required
        />
      </FormField>

      <div className={styles.row}>
        <FormField id="password" label="Password" error={errors.password}>
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            required
            minLength={6}
          />
        </FormField>

        <FormField
          id="confirm-password"
          label="Confirm Password"
          error={errors.confirmPassword}
        >
          <input
            id="confirm-password"
            type="password"
            name="confirm-password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            required
          />
        </FormField>
      </div>

      <hr className={styles.divider} />

      <div className={styles.row}>
        <FormField
          id="first-name"
          label="First Name"
          error={errors.firstName}
        >
          <input
            type="text"
            id="first-name"
            name="first-name"
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            required
          />
        </FormField>

        <FormField id="last-name" label="Last Name" error={errors.lastName}>
          <input
            type="text"
            id="last-name"
            name="last-name"
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            required
          />
        </FormField>
      </div>

      <FormField
        id="role"
        label="What best describes your role?"
        error={errors.role}
      >
        <select
          id="role"
          name="role"
          defaultValue=""
          aria-invalid={Boolean(errors.role)}
          required
        >
          <option value="" disabled>
            Select one
          </option>
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FormField>

      <fieldset className={styles.fieldset}>
        <legend>How did you find us?</legend>
        {ACQUISITION_OPTIONS.map((option) => (
          <div className={styles.checkboxRow} key={option.value}>
            <label htmlFor={`acq-${option.value}`}>
              <input
                type="checkbox"
                id={`acq-${option.value}`}
                name="acquisition"
                value={option.value}
              />
              {option.label}
            </label>
          </div>
        ))}
      </fieldset>

      <div className={styles.checkboxRow}>
        <label htmlFor="terms-and-conditions" className={styles.checkboxLabel}>
          <input
            type="checkbox"
            id="terms-and-conditions"
            name="terms"
            aria-invalid={Boolean(errors.terms)}
            required
          />
          I agree to the terms and conditions
        </label>
      </div>
      <div className={styles.termsError} role="alert" aria-live="polite">
        {errors.terms && <p>{errors.terms}</p>}
      </div>

      <div className={styles.actions}>
        <button type="reset" className="button button-flat">
          Reset
        </button>
        <button type="submit" className="button">
          Sign up
        </button>
      </div>

      <p className={styles.footer}>
        Already have an account?{" "}
        <Link href="/log-in" className="inline-link">
          Log in
        </Link>
      </p>
    </form>
  );
}
