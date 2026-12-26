import { useState, useEffect } from 'react';
import UserCard from '../components/UserCard.jsx';
import styles from './Users.module.css';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Ошибка загрузки');
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className={styles.status}>Загрузка...</p>;
  if (error) return <p className={styles.error}>Ошибка: {error}</p>;

  return (
    <div>
      <h1 className={styles.title}>Пользователи</h1>
      <p className={styles.subtitle}>Нажмите на карточку, чтобы увидеть публикации пользователя.</p>
      <div className={styles.grid}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}