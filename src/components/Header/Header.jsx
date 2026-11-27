import React from 'react';
import styles from './Header.module.css';
import { Bell, Menu, User } from 'lucide-react';

export default function Header({ student, onOpenProfile, onOpenNotif }) {
  return (
    <header className={styles.headerContainer}>
      <div className={styles.topBar}>
        <button 
          className={styles.iconButton} 
          aria-label="Abrir menu de navegação"
          title="Menu institucional"
        >
          <Menu size={22} color="#FFFFFF" />
        </button>
        
        <div className={styles.brandTitle}>
          <span className={styles.brandLogo}>INATEL</span>
          <span className={styles.brandApp}>Portal do Aluno</span>
        </div>

        <div className={styles.actionButtons}>
          <button 
            className={styles.iconButton} 
            aria-label="Notificações institucionais"
            onClick={onOpenNotif}
            title="Notificações"
          >
            <Bell size={20} color="#FFFFFF" />
            <span className={styles.notificationDot} />
          </button>
          
          <button 
            className={styles.avatarButton} 
            aria-label="Ver perfil do aluno"
            onClick={onOpenProfile}
            title="Perfil do Estudante"
          >
            <User size={18} color="#003865" />
          </button>
        </div>
      </div>

      <div className={styles.studentInfoBar}>
        <div className={styles.studentAvatar}>
          <span>FF</span>
        </div>
        <div className={styles.studentDetails}>
          <h2 className={styles.studentName}>{student.nome}</h2>
          <p className={styles.studentMeta}>
            <span className={styles.badgeCourse}>{student.cursoSigla}</span>
            <span className={styles.metaDivider}>•</span>
            <span>Matrícula: <strong>{student.matricula}</strong></span>
            <span className={styles.metaDivider}>•</span>
            <span>{student.periodo}º Período</span>
          </p>
        </div>
      </div>
    </header>
  );
}
