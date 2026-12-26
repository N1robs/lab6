import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <NavLink to="/" className={styles.logo}>
          UserCatalog
        </NavLink>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.link + ' ' + styles.active : styles.link}>
            Главная
          </NavLink>
          <NavLink to="/users" className={({ isActive }) => isActive ? styles.link + ' ' + styles.active : styles.link}>
            Пользователи
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? styles.link + ' ' + styles.active : styles.link}>
            О нас
          </NavLink>
        </nav>
        <button className={styles.burger} aria-label="Меню">☰</button>
      </div>
    </header>
  );
}