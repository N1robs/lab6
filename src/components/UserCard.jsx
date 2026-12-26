import { Link } from 'react-router-dom';
import styles from './UserCard.module.css';

export default function UserCard({ user }) {
  return (
    <Link to={`/users/${user.id}`} className={styles.card}>
      <div className={styles.name}>{user.name}</div>
      <div className={styles.email}>{user.email}</div>
      <div className={styles.company}>{user.company?.name}</div>
    </Link>
  );
}