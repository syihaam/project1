import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🎓</span>
          <h1 className={styles.logoText}>Yearbook 2026</h1>
        </div>
        <div className={styles.tagline}>
          <p>Kenangan Terindah Bersama</p>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
