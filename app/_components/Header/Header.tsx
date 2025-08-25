import React from "react";
import styles from "./Header.module.scss";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <div className={styles.headerTop}>
        <Link href="/">Smart Goals Demo</Link>
      </div>
      <div className={styles.headerBottom}>
        <ul>
          <li className={styles.navItem}>
            <Link href="/">Basic Form</Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/csr/demo">CSR</Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/ssr/demo">SSR</Link>
          </li>
          <li className={styles.navItem}>
            <Link href="/ssg/demo">SSG/ISR</Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
