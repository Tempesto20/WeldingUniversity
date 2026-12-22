import React from 'react';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.scss';

const HomePage: React.FC = () => {
  // const cards = [
  //   { path: '/weld-results', title: 'Результаты сварки', icon: '📊', desc: 'Просмотр и управление записями о сварке' },
  //   { path: '/configurations', title: 'Конфигурации', icon: '⚙️', desc: 'Настройки интеллектуальной сварки' },
  //   { path: '/employees', title: 'Сотрудники', icon: '👷', desc: 'Управление персоналом' },
  //   { path: '/robots', title: 'Роботы', icon: '🤖', desc: 'Справочник роботов' },
  // ];

  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1>Добро пожаловать в WeldingUniversity</h1>
        <p>Система управления интеллектуальной сваркой</p>
      </div>

      <div className={styles.cardsGrid}>
        {/* {cards.map((card) => (
          <Link key={card.path} to={card.path} className={styles.card}>
            <div className={styles.cardIcon}>{card.icon}</div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.desc}</p>
          </Link>
        ))} */}
      <h1>ГЛАВНАЯ СТРАНИЦА - АВТОРИЗАЦИИ  </h1>
      </div>
    </div>
  );
};

export default HomePage;