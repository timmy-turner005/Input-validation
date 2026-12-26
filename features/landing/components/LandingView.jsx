"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUIStore } from "@/stores/useUIStore";
import { ACQUISITION_LABELS, ROLE_LABELS } from "@/features/auth/schemas";
import styles from "./LandingView.module.css";

const EditProfileModal = dynamic(() => import("./EditProfileModal"), {
  ssr: false,
});

function formatDate(isoString) {
  if (!isoString) return "Recently";
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(isoString));
  } catch {
    return "Recently";
  }
}

export default function LandingView() {
  const router = useRouter();
  const currentUser = useAuthStore((state) => state.currentUser);
  const users = useAuthStore((state) => state.users);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);
  const logout = useAuthStore((state) => state.logout);

  const activeModal = useUIStore((state) => state.activeModal);
  const openModal = useUIStore((state) => state.openModal);
  const closeModal = useUIStore((state) => state.closeModal);
  const setAuthNotice = useUIStore((state) => state.setAuthNotice);

  useEffect(() => {
    if (hasHydrated && !currentUser) {
      router.replace("/log-in");
    }
  }, [hasHydrated, currentUser, router]);

  function handleLogout() {
    closeModal();
    logout();
    setAuthNotice("You have been logged out.");
    router.push("/log-in");
  }

  if (!hasHydrated || !currentUser) {
    return (
      <main className={styles.landing}>
        <section className={`${styles.card} ${styles.loading}`}>
          <p className={styles.eyebrow}>Loading session</p>
          <h2>Checking your workspace...</h2>
        </section>
      </main>
    );
  }

  const initials = `${currentUser.firstName?.[0] ?? ""}${
    currentUser.lastName?.[0] ?? ""
  }`.toUpperCase();
  const roleLabel = ROLE_LABELS[currentUser.role] ?? currentUser.role;
  const channels = currentUser.acquisition ?? [];

  return (
    <main className={styles.landing}>
      <div className={styles.topBar}>
        <button
          type="button"
          onClick={handleLogout}
          className="nav-pill nav-pill-logout"
        >
          Log out
        </button>
      </div>

      <section className={`${styles.card} ${styles.hero}`}>
          <div className={styles.heroTop}>
            <div className={styles.avatar} aria-hidden="true">
              {initials || "TF"}
            </div>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Authenticated Workspace</p>
              <h2>
                Welcome back, {currentUser.firstName} {currentUser.lastName}
              </h2>
              <p className={styles.heroMeta}>
                <span>{currentUser.email}</span>
                <span className={styles.metaDot}>•</span>
                <span className={styles.roleBadge}>{roleLabel}</span>
              </p>
            </div>
          </div>

          <div className={styles.heroActions}>
            <button
              type="button"
              className="button"
              onClick={() => openModal("profile")}
            >
              Edit Profile
            </button>
          </div>
        </section>

        <section className={styles.statsGrid} aria-label="Account summary">
          <article className={`${styles.card} ${styles.statCard}`}>
            <span className={styles.statLabel}>Your Role</span>
            <strong className={styles.statValue}>{roleLabel}</strong>
            <span className={styles.statSub}>Captured from signup form</span>
          </article>

          <article className={`${styles.card} ${styles.statCard}`}>
            <span className={styles.statLabel}>Discovery Channels</span>
            <strong className={styles.statValue}>
              {channels.length > 0 ? `${channels.length} Selected` : "Direct"}
            </strong>
            <span className={styles.statSub}>Multi-value FormData fields</span>
          </article>

          <article className={`${styles.card} ${styles.statCard}`}>
            <span className={styles.statLabel}>Workspace Accounts</span>
            <strong className={styles.statValue}>{users.length}</strong>
            <span className={styles.statSub}>Managed in Zustand store</span>
          </article>
        </section>

        <div className={styles.columns}>
          <section className={styles.card}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>Profile Details</p>
                <h3>Submitted Form Data</h3>
              </div>
              <button
                type="button"
                className="button button-flat button-compact"
                onClick={() => openModal("profile")}
              >
                Update
              </button>
            </div>

            <dl className={styles.profileList}>
              <div className={styles.profileRow}>
                <dt>Full Name</dt>
                <dd>
                  {currentUser.firstName} {currentUser.lastName}
                </dd>
              </div>
              <div className={styles.profileRow}>
                <dt>Email</dt>
                <dd>{currentUser.email}</dd>
              </div>
              <div className={styles.profileRow}>
                <dt>Role</dt>
                <dd>{roleLabel}</dd>
              </div>
              <div className={styles.profileRow}>
                <dt>Member Since</dt>
                <dd>{formatDate(currentUser.createdAt)}</dd>
              </div>
              <div className={styles.profileRow}>
                <dt>Found Us Via</dt>
                <dd className={styles.tagList}>
                  {channels.length > 0 ? (
                    channels.map((channel) => (
                      <span key={channel} className={styles.tagChip}>
                        {ACQUISITION_LABELS[channel] ?? channel}
                      </span>
                    ))
                  ) : (
                    <span className={styles.mutedText}>Not specified</span>
                  )}
                </dd>
              </div>
            </dl>
          </section>

          <section className={styles.card}>
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>Directory</p>
                <h3>Registered Accounts</h3>
              </div>
              <Link href="/sign-up" className="inline-link">
                + New account
              </Link>
            </div>

            <ul className={styles.accountList}>
              {users.map((user) => {
                const isCurrent = user.id === currentUser.id;
                return (
                  <li
                    key={user.id}
                    className={`${styles.accountItem} ${
                      isCurrent ? styles.isCurrent : ""
                    }`}
                  >
                    <div>
                      <p className={styles.accountName}>
                        {user.firstName} {user.lastName}
                        {isCurrent && (
                          <span className={styles.activePill}>Active</span>
                        )}
                      </p>
                      <p className={styles.accountEmail}>{user.email}</p>
                    </div>
                    <span className={styles.accountRole}>
                      {ROLE_LABELS[user.role] ?? user.role}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {activeModal === "profile" && (
          <EditProfileModal user={currentUser} onClose={closeModal} />
        )}
    </main>
  );
}
