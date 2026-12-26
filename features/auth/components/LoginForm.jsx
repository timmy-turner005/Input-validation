"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FormField from "@/components/ui/FormField";
import { DEMO_CREDENTIALS, useAuthStore } from "@/stores/useAuthStore";
import { useUIStore } from "@/stores/useUIStore";
import { parseLoginFormData } from "../schemas";
import styles from "./AuthForm.module.css";

export default function LoginForm() {
  const router = useRouter();
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});

  const authenticateUser = useAuthStore((state) => state.authenticateUser);
  const currentUser = useAuthStore((state) => state.currentUser);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const authNotice = useUIStore((state) => state.authNotice);
  const clearAuthNotice = useUIStore((state) => state.clearAuthNotice);

  useEffect(() => {
    if (hasHydrated && currentUser) {
      router.replace("/landing");
    }
  }, [hasHydrated, currentUser, router]);

  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const parsed = parseLoginFormData(formData);

    if (!parsed.ok) {
      setErrors(parsed.errors);
      return;
    }

    const result = authenticateUser(parsed.data);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    clearAuthNotice();
    e.currentTarget.reset();
    router.push("/landing");
  }

  function handleReset() {
    setErrors({});
    clearAuthNotice();
  }

  function handleFillDemo() {
    if (!formRef.current) return;
    formRef.current.elements.email.value = DEMO_CREDENTIALS.email;
    formRef.current.elements.password.value = DEMO_CREDENTIALS.password;
    setErrors({});
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      onReset={handleReset}
      noValidate
    >
      <h2 className={styles.heading}>Login</h2>
      <p className={styles.subtitle}>
        Sign in to access your Turner&apos;s Forms workspace.
      </p>

      {authNotice && (
        <div className={styles.banner}>
          <span>{authNotice}</span>
        </div>
      )}

      {errors.general && (
        <div className={`${styles.banner} ${styles.bannerError}`} role="alert">
          <span>{errors.general}</span>
        </div>
      )}

      <div className={styles.row}>
        <FormField id="email" label="Email" error={errors.email} noMargin>
          <input
            id="email"
            type="email"
            name="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            required
          />
        </FormField>

        <FormField
          id="password"
          label="Password"
          error={errors.password}
          noMargin
        >
          <input
            id="password"
            type="password"
            name="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            required
          />
        </FormField>
      </div>

      <div className={styles.demoHint}>
        <span>
          Demo account: <code>{DEMO_CREDENTIALS.email}</code> /{" "}
          <code>{DEMO_CREDENTIALS.password}</code>
        </span>
        <button
          type="button"
          className="button button-flat button-compact"
          onClick={handleFillDemo}
        >
          Fill demo
        </button>
      </div>

      <div className={styles.actions}>
        <button className="button button-flat" type="reset">
          Reset
        </button>
        <button type="submit" className="button">
          Login
        </button>
      </div>

      <p className={styles.footer}>
        Don&apos;t have an account yet?{" "}
        <Link href="/sign-up" className="inline-link">
          Sign up
        </Link>
      </p>
    </form>
  );
}
