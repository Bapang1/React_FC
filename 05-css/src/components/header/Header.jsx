import React from 'react'
import styles from './Header.module.css';
const Header = () => {
  return (
    <div className={styles.header}>
      <h1>Riya</h1>
      <button className={styles.btn}>log in</button>
    </div>
  )
}

export default Header
