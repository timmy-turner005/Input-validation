import Image from "next/image";
import Link from "next/link";
import AuthNav from "./AuthNav";
import styles from "./AuthHeader.module.css";

export default function AuthHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brandLink}>
        <Image
          src="/logoImg.jpg"
          alt="A form and a pencil"
          width={80}
          height={80}
          sizes="80px"
          className={styles.logo}
          priority
        />
        <h1 className={styles.title}>Turner&apos;s Forms</h1>
      </Link>
      <AuthNav />
    </header>
  );
}
