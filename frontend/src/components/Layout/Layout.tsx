import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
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
  { path: '/welding-equipments', label: 'Сварочное оборудование', icon: '🔧' },
  { path: '/welding-gases', label: 'Газы', icon: '💨' },
  { path: '/welding-wires', label: 'Проволока', icon: '🧵' },
  { path: '/defects', label: 'Дефекты', icon: '⚠️' },
  { path: '/models-3d', label: '3D-модели', icon: '📦' },
  // Персонал
  { path: '/positions', label: 'Должности', icon: '📋', section: 'Персонал' },
  { path: '/employees', label: 'Сотрудники', icon: '👷' },
  { path: '/app-users', label: 'Пользователи', icon: '👤' },
  // Сварка
  { path: '/configurations', label: 'Конфигурации', icon: '⚙️', section: 'Сварка' },
  { path: '/weld-results', label: 'Результаты сварки', icon: '📊' },
];

// Сопоставление пути и заголовка страницы
const pageTitles: Record<string, string> = {
  '/': 'Главная',
  '/robots': 'Управление роботами',
  '/welding-equipments': 'Сварочное оборудование',
  '/welding-gases': 'Газы для сварки',
  '/welding-wires': 'Проволока для сварки',
  '/defects': 'Справочник дефектов',
  '/models-3d': '3D-модели / заготовки',
  '/positions': 'Управление должностями',
  '/employees': 'Сотрудники',
  '/app-users': 'Пользователи системы',
  '/configurations': 'Конфигурации интеллектуальной сварки',
  '/weld-results': 'Результаты сварки',
};

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const currentTitle = pageTitles[location.pathname] || 'WeldingUniversity';

  // Группируем пункты по секциям
  const sections: { title: string; items: NavItem[] }[] = [];
  navItems.forEach((item) => {
    const sectionTitle = item.section || '';
    let section = sections.find((s) => s.title === sectionTitle);
    if (!section) {
      section = { title: sectionTitle, items: [] };
      sections.push(section);
    }
    section.items.push(item);
  });

  return (
    <div className={styles.layout}>
      {/* ===== Сайдбар ===== */}
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>⚡</span>
          <div className={styles.logoText}>
            WeldingUniversity
            <span>Intelligent Welding</span>
          </div>
        </div>

        <nav className={styles.nav}>
          {sections.map((section, idx) => (
            <div key={idx} className={styles.navSection}>
              {section.title && (
                <div className={styles.navSectionTitle}>{section.title}</div>
              )}
              {section.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.active : ''}`
                  }
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span className={styles.navLabel}>{item.label}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>А</div>
            <div className={styles.userDetails}>
              <div className={styles.userName}>Администратор</div>
              <div className={styles.userRole}>admin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ===== Основная область ===== */}
      <div className={`${styles.main} ${collapsed ? styles.expanded : ''}`}>
        {/* Хедер */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <button
              className={styles.toggleButton}
              onClick={() => setCollapsed((prev) => !prev)}
              title={collapsed ? 'Развернуть меню' : 'Свернуть меню'}
            >
              ☰
            </button>
            <h1 className={styles.pageTitle}>{currentTitle}</h1>
          </div>
          <div className={styles.headerRight}>
            <button className={styles.headerIcon} title="Уведомления">
              🔔
            </button>
            <button className={styles.headerIcon} title="Настройки">
              ⚙️
            </button>
            <button className={styles.headerIcon} title="Выход">
              🚪
            </button>
          </div>
        </header>

        {/* Контент страницы */}
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
};

export default Layout;