import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PostCard from '../components/PostCard.jsx';
import styles from './UserDetail.module.css';

const API_URL = 'https://jsonplaceholder.typicode.com';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch(`${API_URL}/users/${id}`),
      fetch(`${API_URL}/posts?userId=${id}`),
    ])
      .then(async ([userRes, postsRes]) => {
        if (!userRes.ok || !postsRes.ok) throw new Error('Ошибка загрузки');
        const userData = await userRes.json();
        const postsData = await postsRes.json();
        setUser(userData);
        setPosts(postsData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className={styles.status}>Загрузка...</p>;
  if (error) return <p className={styles.error}>Ошибка: {error}</p>;
  if (!user) return <p>Пользователь не найден.</p>;

  return (
    <div>
      <Link to="/users" className={styles.back}>← Назад к списку</Link>
      <h1 className={styles.title}>{user.name}</h1>
      <div className={styles.info}>
        <div className={styles.infoItem}>
          <strong>Email:</strong> {user.email}
        </div>
        <div className={styles.infoItem}>
          <strong>Телефон:</strong> {user.phone}
        </div>
        <div className={styles.infoItem}>
          <strong>Сайт:</strong> {user.website}
        </div>
        <div className={styles.infoItem}>
          <strong>Компания:</strong> {user.company?.name}
        </div>
        <div className={styles.infoItem}>
          <strong>Адрес:</strong> {user.address?.city}, {user.address?.street}
        </div>
      </div>

      <h2 className={styles.sectionTitle}>
        Публикации ({posts.length})
      </h2>
      {posts.length === 0 ? (
        <p>У пользователя нет публикаций.</p>
      ) : (
        <div className={styles.posts}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}