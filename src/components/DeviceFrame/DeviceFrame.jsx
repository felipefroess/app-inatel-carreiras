import React, { useState } from 'react';
import styles from './DeviceFrame.module.css';
import { 
  Smartphone, 
  Monitor, 
  BookOpen, 
  Wifi, 
  Battery, 
  Signal,
  CheckCircle2
} from 'lucide-react';

export default function DeviceFrame({ 
  children, 
  onOpenDocs, 
  onHTAStepClick, 
  activeHTAStep,
  toastMessage 
}) {
  const [viewMode, setViewMode] = useState('mobile'); // 'mobile' ou 'full'

  return (
    <div className={styles.outerContainer}>
      {/* Barra de Ferramentas do Avaliador / Didática */}
      <header className={styles.evaluatorBar}>
        <div className={styles.projectInfo}>
          <div className={styles.inatelLogoPill}>INATEL</div>
          <div className={styles.projectText}>
            <span className={styles.projectName}>App Inatel • Módulo Mercado de Trabalho</span>
            <span className={styles.studentInfo}>Felipe Fróes Pereira • GES • Matrícula 566</span>
          </div>
        </div>

        {/* Atalhos Rápidos da Metodologia HTA */}
        <div className={styles.htaQuickNav}>
          <span className={styles.htaNavLabel}>Fluxo HTA:</span>
          <button 
            type="button"
            className={`${styles.htaBtn} ${activeHTAStep === 'home' ? styles.htaBtnActive : ''}`}
            onClick={() => onHTAStepClick('home')}
            title="Fase 1: Acessar área de Carreiras a partir do Menu Principal"
          >
            Fase 1: Home
          </button>
          <button 
            type="button"
            className={`${styles.htaBtn} ${activeHTAStep === 'mural' ? styles.htaBtnActive : ''}`}
            onClick={() => onHTAStepClick('mural')}
            title="Fase 2: Buscar vagas adequadas com filtros de Estágio e GES"
          >
            Fase 2: Mural
          </button>
          <button 
            type="button"
            className={`${styles.htaBtn} ${activeHTAStep === 'detail' ? styles.htaBtnActive : ''}`}
            onClick={() => onHTAStepClick('detail')}
            title="Fase 3: Detalhes e confirmação da candidatura"
          >
            Fase 3: Vaga/Envio
          </button>
          <button 
            type="button"
            className={`${styles.htaBtn} ${activeHTAStep === 'applications' ? styles.htaBtnActive : ''}`}
            onClick={() => onHTAStepClick('applications')}
            title="Fase 4: Acompanhar status do processo seletivo"
          >
            Fase 4: Status
          </button>
        </div>

        {/* Controles de Visualização e Documentação */}
        <div className={styles.topActions}>
          <div className={styles.modeToggleGroup}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${viewMode === 'mobile' ? styles.toggleBtnActive : ''}`}
              onClick={() => setViewMode('mobile')}
              title="Visualizar em moldura mobile (390px)"
            >
              <Smartphone size={15} />
              <span>Mobile</span>
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${viewMode === 'full' ? styles.toggleBtnActive : ''}`}
              onClick={() => setViewMode('full')}
              title="Visualizar layout fluido responsivo"
            >
              <Monitor size={15} />
              <span>Responsivo</span>
            </button>
          </div>

          <button 
            type="button" 
            className={styles.docsButton}
            onClick={onOpenDocs}
            title="Abrir documentação de IHC e Diagramas"
          >
            <BookOpen size={15} />
            <span>Documentação</span>
          </button>
        </div>
      </header>

      {/* Toast de Feedback de Interação */}
      {toastMessage && (
        <div className={styles.globalToast}>
          <CheckCircle2 size={18} color="#15803D" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Área Central de Visualização */}
      <main className={`${styles.viewportArea} ${viewMode === 'full' ? styles.viewportAreaFull : ''}`}>
        {viewMode === 'mobile' ? (
          <div className={styles.deviceMockup}>
            {/* Barra de Status do Sistema Operacional Mobile */}
            <div className={styles.statusBar}>
              <span className={styles.statusTime}>09:41</span>
              <div className={styles.dynamicIsland} />
              <div className={styles.statusIcons}>
                <Signal size={13} />
                <Wifi size={13} />
                <Battery size={13} />
              </div>
            </div>

            {/* Conteúdo rolável do app */}
            <div className={styles.screenScrollArea}>
              {children}
            </div>

            {/* Home Indicator */}
            <div className={styles.homeIndicatorBar}>
              <div className={styles.homeIndicator} />
            </div>
          </div>
        ) : (
          <div className={styles.fluidContainer}>
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
