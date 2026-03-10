import React from 'react'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>©{new Date().getFullYear()} Aurélien.
      </p>
      <P className={styles.Link}>
        <a href="https://github.com/baamine45" target="_blank">
          Voir mon GitHub
        </a>
      </P>
    </footer>
  );
}
