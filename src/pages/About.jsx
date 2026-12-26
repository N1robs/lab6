import styles from './About.module.css';

export default function About() {
  return (
    <div className={styles.about}>
      <h1 className={styles.title}>О проекте</h1>
      <div className={styles.card}>
        <h2>Технологии</h2>
        <ul>
          <li><strong>React 18</strong> — библиотека для построения интерфейса</li>
          <li><strong>React Router</strong> — навигация между страницами</li>
          <li><strong>CSS Modules</strong> — изолированные стили для каждого компонента</li>
          <li><strong>Vite</strong> — быстрый сборщик проекта</li>
          <li><strong>JSONPlaceholder API</strong> — источник данных</li>
        </ul>
      </div>
      <div className={styles.card}>
        <h2>Структура приложения</h2>
        <p>
          Приложение состоит из 4 страниц: Главная, Пользователи,
          Профиль пользователя и О нас. Общие элементы (шапка и подвал)
          вынесены в отдельные компоненты и используются на всех страницах.
        </p>
      </div>
      <div className={styles.card}>
        <h2>Адаптивность</h2>
        <p>
          Интерфейс корректно отображается на экранах любой ширины
          благодаря CSS Grid, Flexbox и медиа-запросам.
        </p>
      </div>
    </div>
  );
}