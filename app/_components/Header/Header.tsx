import React from "react";
import styles from "./Header.module.scss";

const Header = () => {
  return (
    <>
      <div className={styles.headerTop}>
        <a href="/">Smart Goals Demo</a>
      </div>
      <div className={styles.headerBottom}>
        <ul>
          <li className={styles.navItem}>
            <a href="/">Basic Form</a>
          </li>
          <li className={styles.navItem}>
            <a href="/csr/demo">CSR</a>
          </li>
          <li className={styles.navItem}>
            <a href="/ssr/demo">SSR</a>
          </li>
          <li className={styles.navItem}>
            <a href="/ssg/demo">SSG/ISR</a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Header;
