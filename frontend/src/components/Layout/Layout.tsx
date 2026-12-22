import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import styles from './Layout.module.scss';

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  path: string;
  label: string;
  section?: string;
}

const navItems: NavItem[] = [
  // Справочники
  { path: '/robots', label: 'Роботы', section: 'Справочники' },
  { path: '/welding-equipments', label: 'Оборудование', section: 'Справочники' },
  { path: '/welding-gases', label: 'Газы',  section: 'Справочники' },
  { path: '/welding-wires', label: 'Проволока', section: 'Справочники' },
  { path: '/defects', label: 'Дефекты',  section: 'Справочники' },
  { path: '/models-3d', label: '3D-модели', section: 'Справочники' },
  // Сварка
  { path: '/configurations', label: 'Конфигурации',  section: 'Сварка' },
  { path: '/weld-results', label: 'Результаты сварки',section: 'Сварка' },
  // Персонал
  { path: '/positions', label: 'Должности',  section: 'Персонал' },
  { path: '/employees', label: 'Сотрудники',  section: 'Персонал' },
  { path: '/app-users', label: 'Пользователи',  section: 'Персонал' },
];

const Layout: React.FC<LayoutProps> = ({ children }) => {
  // Группируем пункты по секциям, сохраняя порядок появления в массиве
  const sections = new Map<string, NavItem[]>();
  navItems.forEach((item) => {
    const title = item.section ?? '';
    if (!sections.has(title)) sections.set(title, []);
    sections.get(title)!.push(item);
  });

  return (
    <div className={styles.layout}>
      {/* ===== Верхняя шапка ===== */}
      <header className={styles.header}>
        {/* Верхняя строка: логотип + навигация */}
        <div className={styles.headerTop}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoIcon}>⚡</span>
          </Link>

          <nav className={styles.nav}>
            {Array.from(sections.entries()).map(([title, items]) => (
              <div key={title} className={styles.navSection}>
                {items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `${styles.navItem} ${isActive ? styles.active : ''}`
                    }
                  >
                     <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>
        </div>
      </header>

      {/* ===== Контент ===== */}
      <main className={styles.content}>{children}</main>
    </div>
  );
};

export default Layout;  