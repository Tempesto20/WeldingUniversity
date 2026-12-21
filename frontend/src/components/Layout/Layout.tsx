import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import styles from './Layout.module.scss';

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  path: string;
  label: string;
  icon: string;
  section?: string;
}

const navItems: NavItem[] = [
  // Справочники
  { path: '/robots', label: 'Роботы', icon: '🤖', section: 'Справочники' },
  { path: '/welding-equipments', label: 'Оборудование', icon: '🔧', section: 'Справочники' },
  { path: '/welding-gases', label: 'Газы', icon: '💨', section: 'Справочники' },
  { path: '/welding-wires', label: 'Проволока', icon: '🧵', section: 'Справочники' },
  { path: '/defects', label: 'Дефекты', icon: '⚠️', section: 'Справочники' },
  { path: '/models-3d', label: '3D-модели', icon: '📦', section: 'Справочники' },
  // Сварка
  { path: '/configurations', label: 'Конфигурации', icon: '⚙️', section: 'Сварка' },
  { path: '/weld-results', label: 'Результаты сварки', icon: '📊', section: 'Сварка' },
  // Персонал
  { path: '/positions', label: 'Должности', icon: '📋', section: 'Персонал' },
  { path: '/employees', label: 'Сотрудники', icon: '👷', section: 'Персонал' },
  { path: '/app-users', label: 'Пользователи', icon: '👤', section: 'Персонал' },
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
                    <span className={styles.navIcon}>{item.icon}</span>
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