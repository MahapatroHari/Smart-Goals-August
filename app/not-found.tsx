// app/not-found.tsx (or app/not-found.js)
import styles from "@/app/_styles/demo.module.scss";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className={styles.notFoundContainer}>
      <div className={styles.nfContent}>
        <h1 className={styles.heading}>404 - Page Not Found</h1>
        <p className={styles.message}>
          The page you are looking for does not exist.
        </p>

        <Link href="/">
          <p className={styles.goHome}>Go back to Home</p>
        </Link>
      </div>
    </div>
  );
}
