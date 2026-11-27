import React, { useState } from 'react';
import styles from './MyApplicationsScreen.module.css';
import { 
  RotateCw, 
  CheckCircle2, 
  Building, 
  Info 
} from 'lucide-react';

export default function MyApplicationsScreen({ applications, onRefresh }) {
  const [activeTab, setActiveTab] = useState('andamento'); // 'andamento' ou 'concluidas'
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshClick = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      onRefresh?.();
      setIsRefreshing(false);
    }, 600);
  };

  const pendingApps = applications.filter(app => !app.concluida);
  const completedApps = applications.filter(app => app.concluida);

  const currentList = activeTab === 'andamento' ? pendingApps : completedApps;

  const stepsList = ['Enviado', 'Em Análise', 'Entrevista', 'Resultado'];

  return (
    <div className={styles.container}>
      {/* Top Header */}
      <div className={styles.topNavigation}>
        <h2 className={styles.screenTitle}>MINHAS CANDIDATURAS</h2>
        
        <button 
          type="button" 
          className={`${styles.refreshBtn} ${isRefreshing ? styles.refreshing : ''}`} 
          onClick={handleRefreshClick}
          title="Sincronizar com NESP/Inatel"
          aria-label="Atualizar candidaturas"
        >
          <RotateCw size={17} />
        </button>
      </div>

      {/* Tabs Seletoras (Fiel ao Wireframe: EM ANDAMENTO (2) | CONCLUÍDAS (1)) */}
      <div className={styles.tabsContainer} role="tablist">
        <button 
          type="button"
          role="tab"
          aria-selected={activeTab === 'andamento'}
          className={`${styles.tabButton} ${activeTab === 'andamento' ? styles.tabButtonActive : ''}`}
          onClick={() => setActiveTab('andamento')}
        >
          <span>EM ANDAMENTO</span>
          <span className={styles.tabBadge}>{pendingApps.length}</span>
        </button>

        <button 
          type="button"
          role="tab"
          aria-selected={activeTab === 'concluidas'}
          className={`${styles.tabButton} ${activeTab === 'concluidas' ? styles.tabButtonActive : ''}`}
          onClick={() => setActiveTab('concluidas')}
        >
          <span>CONCLUÍDAS</span>
          <span className={styles.tabBadge}>{completedApps.length}</span>
        </button>
      </div>

      {/* Lista de Candidaturas */}
      <div className={styles.applicationsList}>
        {currentList.length === 0 ? (
          <div className={styles.emptyCard}>
            <p className={styles.emptyTitle}>Nenhuma candidatura nesta seção</p>
            <p className={styles.emptySubtitle}>
              {activeTab === 'andamento' 
                ? 'Você não possui processos em andamento. Acesse o Mural de Vagas para se candidatar!'
                : 'Você ainda não possui processos concluídos neste semestre.'}
            </p>
          </div>
        ) : (
          currentList.map((app) => (
            <article key={app.id} className={styles.applicationCard}>
              {/* Header do Card com Título e Badge */}
              <div className={styles.cardHeader}>
                <div className={styles.titleArea}>
                  <h3 className={styles.jobTitle}>{app.tituloVaga}</h3>
                  <div className={styles.companyMeta}>
                    <Building size={13} />
                    <span>{app.empresa} • {app.dataEnvio}</span>
                  </div>
                </div>

                <span className={
                  app.statusTag === 'EM ANÁLISE' ? styles.badgeEmAnalise :
                  app.statusTag === 'CV ENVIADO' ? styles.badgeCvEnviado :
                  app.statusTag === 'APROVADO' ? styles.badgeAprovado :
                  styles.badgeGeneric
                }>
                  {app.statusTag}
                </span>
              </div>

              {/* Stepper Horizontal Visual (Fiel ao Wireframe) */}
              <div className={styles.stepperContainer}>
                <div className={styles.stepperTrack}>
                  {stepsList.map((stepName, index) => {
                    const isCompleted = index < app.statusIndex;
                    const isCurrent = index === app.statusIndex;
                    const isUpcoming = index > app.statusIndex;

                    return (
                      <React.Fragment key={stepName}>
                        <div className={styles.stepItem}>
                          <div className={`
                            ${styles.stepNode}
                            ${isCompleted ? styles.stepNodeCompleted : ''}
                            ${isCurrent ? styles.stepNodeCurrent : ''}
                            ${isUpcoming ? styles.stepNodeUpcoming : ''}
                          `}>
                            {isCompleted ? (
                              <CheckCircle2 size={14} />
                            ) : (
                              <span>{index + 1}</span>
                            )}
                          </div>
                          <span className={`
                            ${styles.stepLabel}
                            ${isCurrent ? styles.stepLabelCurrent : ''}
                          `}>
                            {stepName}
                          </span>
                        </div>

                        {index < stepsList.length - 1 && (
                          <div className={`
                            ${styles.stepLine}
                            ${index < app.statusIndex ? styles.stepLineActive : ''}
                          `} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* Descrição / Feedback de Status */}
              <div className={styles.statusDescriptionBox}>
                <Info size={14} className={styles.infoIcon} />
                <p className={styles.statusDescriptionText}>
                  {app.etapaDescricao}
                </p>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
