import { Link } from 'react-router-dom';
import styles from './Home.module.css';

export default function Home() {
  return (
    <div className={styles.home}>
      <h1 className={styles.title}>Добро пожаловать в UserCatalog</h1>
      <p className={styles.subtitle}>
        Простое приложение для просмотра пользователей и их публикаций.
        Данные загружаются из открытого API JSONPlaceholder.
      </p>
      <div className={styles.features}>
        <div className={styles.feature}>
          <h3>👥 Пользователи</h3>
          <p>Список из 10 пользователей с контактной информацией.</p>
        </div>
        <div className={styles.feature}>
          <h3>📝 Публикации</h3>
          <p>Посты каждого пользователя с возможностью просмотра.</p>
        </div>
        <div className={styles.feature}>
          <h3>📱 Адаптивность</h3>
          <p>Интерфейс корректно отображается на мобильных устройствах.</p>
        </div>
      </div>
      <Link to="/users" className={styles.button}>
        Перейти к пользователям →
      </Link>
    </div>
  );
}