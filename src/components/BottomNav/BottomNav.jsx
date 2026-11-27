import React from 'react';
import styles from './BottomNav.module.css';
import { Home, Briefcase, CheckSquare, User } from 'lucide-react';

export default function BottomNav({ activeTab, onSelectTab, activeApplicationsCount }) {
  const navItems = [
    { id: 'inicio', label: 'Início', icon: Home },
    { id: 'mural', label: 'Mural', icon: Briefcase },
    { 
      id: 'minhas-vagas', 
      label: 'Minhas Vagas', 
      icon: CheckSquare,
      badge: activeApplicationsCount 
    },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  return (
    <nav className={styles.bottomNavContainer} aria-label="Navegação Principal">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`${styles.navButton} ${isActive ? styles.navButtonActive : ''}`}
            onClick={() => onSelectTab(item.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className={styles.iconWrapper}>
              <Icon size={20} strokeWidth={isActive ? 2.4 : 1.8} />
              {item.badge !== undefined && item.badge > 0 && (
                <span className={styles.badge}>{item.badge}</span>
              )}
            </div>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
