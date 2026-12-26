import styles from "./FormField.module.css";

export default function FormField({
  id,
  label,
  error,
  noMargin = false,
  children,
}) {
  return (
    <div className={`${styles.control} ${noMargin ? styles.noMargin : ""}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      {children}
      <div className={styles.error} role="alert" aria-live="polite">
        {error && <p>{error}</p>}
      </div>
    </div>
  );
}
