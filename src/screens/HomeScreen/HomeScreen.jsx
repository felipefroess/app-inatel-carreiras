import React from 'react';
import styles from './HomeScreen.module.css';
import { 
  GraduationCap, 
  Clock, 
  CreditCard, 
  BookOpen, 
  Briefcase, 
  ChevronRight, 
  ArrowRight
} from 'lucide-react';

export default function HomeScreen({ onNavigateToMural, onNavigateToMyApps, activeApplicationsCount }) {
  const studentServices = [
    { id: 'notas', label: 'Notas / Faltas', icon: GraduationCap },
    { id: 'horarios', label: 'Horário Aulas', icon: Clock },
    { id: 'financeiro', label: 'Financeiro', icon: CreditCard },
    { id: 'biblioteca', label: 'Biblioteca', icon: BookOpen },
  ];

  return (
    <div className={styles.container}>
      {/* Seção de Serviços Básicos do Aluno */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Serviços do Aluno</h3>
        </div>

        <div className={styles.servicesGrid}>
          {studentServices.map((service) => {
            const Icon = service.icon;
            return (
              <button 
                key={service.id} 
                className={styles.serviceCard}
                type="button"
                onClick={() => alert(`Acesso ao módulo institucional: ${service.label}`)}
              >
                <div className={styles.serviceIconWrapper}>
                  <Icon size={20} className={styles.serviceIcon} />
                </div>
                <span className={styles.serviceLabel}>{service.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Card em Destaque: Mercado de Trabalho */}
      <section className={styles.featureSection}>
        <div className={styles.featureCard}>
          <div className={styles.featureTopRow}>
            <div className={styles.featureTitleGroup}>
              <div className={styles.featureBadge}>
                <Briefcase size={16} />
                <span>Mercado de Trabalho</span>
              </div>
            </div>
          </div>

          <p className={styles.featureDescription}>
            Vagas de estágio para o seu perfil acadêmico em Engenharia de Software.
          </p>

          <button 
            type="button" 
            className={styles.ctaButton}
            onClick={onNavigateToMural}
          >
            <span>ACESSAR MURAL DE VAGAS</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Card Informativo de Acompanhamento */}
      {activeApplicationsCount > 0 && (
        <section className={styles.statusSection}>
          <div 
            className={styles.statusCard}
            onClick={onNavigateToMyApps}
            role="button"
            tabIndex={0}
          >
            <div className={styles.statusInfo}>
              <span className={styles.statusAlert}>Acompanhamento</span>
              <p className={styles.statusText}>
                Você tem <strong>{activeApplicationsCount} candidatura(s)</strong> em análise no momento.
              </p>
            </div>
            <ChevronRight size={18} className={styles.statusChevron} />
          </div>
        </section>
      )}
    </div>
  );
}
