"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./AuthHeader.module.css";

export default function AuthNav() {
  const pathname = usePathname();
  const isSignUp = pathname === "/sign-up" || pathname === "/";
  const isLogIn = pathname === "/log-in";

  return (
    <nav className={styles.nav} aria-label="Authentication navigation">
      <Link
        href="/sign-up"
        className={`nav-pill ${isSignUp ? "active" : ""}`}
      >
        Sign Up
      </Link>
      <Link
        href="/log-in"
        className={`nav-pill ${isLogIn ? "active" : ""}`}
      >
        Log In
      </Link>
    </nav>
  );
}
