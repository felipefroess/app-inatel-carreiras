import React, { useState } from 'react';
import styles from './JobDetailScreen.module.css';
import { 
  ArrowLeft, 
  Share2, 
  Bookmark, 
  BookmarkCheck,
  CheckCircle2, 
  Building2, 
  Briefcase, 
  Coins, 
  Clock, 
  FileText, 
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function JobDetailScreen({ 
  job, 
  onBack, 
  onOpenApplyModal, 
  isAlreadyApplied 
}) {
  const [isSaved, setIsSaved] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  return (
    <div className={styles.container}>
      {/* Top Header */}
      <div className={styles.topNavigation}>
        <button 
          className={styles.backButton} 
          onClick={onBack}
          aria-label="Voltar para o mural de vagas"
        >
          <ArrowLeft size={20} />
          <span>VAGAS</span>
        </button>

        <h2 className={styles.screenTitle}>DETALHES DA OPORTUNIDADE</h2>

        <div className={styles.actionButtons}>
          <button 
            type="button" 
            className={styles.iconBtn} 
            onClick={() => setIsSaved(!isSaved)}
            title={isSaved ? 'Remover dos salvos' : 'Salvar vaga'}
            aria-label="Salvar vaga"
          >
            {isSaved ? <BookmarkCheck size={18} color="#005696" /> : <Bookmark size={18} />}
          </button>
          
          <button 
            type="button" 
            className={styles.iconBtn} 
            onClick={handleShare}
            title="Compartilhar oportunidade"
            aria-label="Compartilhar oportunidade"
          >
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {copyFeedback && (
        <div className={styles.toast}>
          <span>Link da oportunidade copiado para a área de transferência!</span>
        </div>
      )}

      {/* Card Principal da Oportunidade */}
      <section className={styles.mainCard}>
        <div className={styles.companyBadgeRow}>
          <div className={styles.companyAvatar}>
            <Building2 size={22} />
          </div>
          <div className={styles.companyInfo}>
            <span className={styles.companyName}>{job.empresa}</span>
            <span className={styles.locationText}>{job.local}</span>
          </div>
        </div>

        <h1 className={styles.jobTitle}>{job.titulo}</h1>

        <div className={styles.convenioTag}>
          <ShieldCheck size={16} />
          <span>Convênio NESP Ativo ✓</span>
          <span className={styles.convenioAudit}>Validado pelo Inatel</span>
        </div>
      </section>

      {/* Seção 1: Bolsa-Auxílio & Benefícios */}
      <section className={styles.sectionCard}>
        <div className={styles.sectionTitleRow}>
          <Coins size={18} className={styles.sectionIcon} />
          <h3 className={styles.sectionTitle}>Bolsa-Auxílio & Benefícios</h3>
        </div>

        <div className={styles.salaryHighlight}>
          <span className={styles.salaryAmount}>
            R$ {job.bolsa.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
          <span className={styles.salaryPeriod}>/ mês</span>
        </div>

        <ul className={styles.bulletList}>
          {job.beneficios.map((beneficio, index) => (
            <li key={index} className={styles.bulletItem}>
              <Check size={15} className={styles.bulletCheck} />
              <span>{beneficio}</span>
            </li>
          ))}
        </ul>

        <div className={styles.metaBox}>
          <div className={styles.metaItem}>
            <Clock size={15} />
            <span>Regime: <strong>{job.regime}</strong></span>
          </div>
          <div className={styles.metaItem}>
            <Briefcase size={15} />
            <span>Carga horária: <strong>{job.cargaHoraria}</strong></span>
          </div>
        </div>
      </section>

      {/* Seção 2: Requisitos & Perfil Desejado */}
      <section className={styles.sectionCard}>
        <div className={styles.sectionTitleRow}>
          <FileText size={18} className={styles.sectionIcon} />
          <h3 className={styles.sectionTitle}>Requisitos & Perfil Desejado</h3>
        </div>

        <ul className={styles.bulletList}>
          {job.requisitos.map((req, index) => (
            <li key={index} className={styles.bulletItem}>
              <div className={styles.bulletDot} />
              <span>{req}</span>
            </li>
          ))}
        </ul>

        <div className={styles.skillsTags}>
          <span className={styles.skillsLabel}>Conhecimentos abordados na vaga:</span>
          <div className={styles.tagsContainer}>
            <span className={styles.skillTag}>HTML5 & CSS3</span>
            <span className={styles.skillTag}>JavaScript ES6+</span>
            <span className={styles.skillTag}>React</span>
            <span className={styles.skillTag}>Git / GitHub</span>
            <span className={styles.skillTag}>Ergonomia & IHC</span>
            <span className={styles.skillTag}>Design Responsivo</span>
          </div>
        </div>
      </section>

      {/* Seção 3: Sobre a Empresa Parceira */}
      <section className={styles.sectionCard}>
        <div className={styles.sectionTitleRow}>
          <Sparkles size={18} className={styles.sectionIcon} />
          <h3 className={styles.sectionTitle}>Sobre a Empresa Parceira</h3>
        </div>
        <p className={styles.companyDescription}>{job.sobreEmpresa}</p>
      </section>

      {/* Barra Inferior Fixa com Botão de Ação */}
      <div className={styles.bottomActionBar}>
        {isAlreadyApplied ? (
          <div className={styles.appliedBanner}>
            <CheckCircle2 size={18} color="#15803D" />
            <span>Você já se candidatou a esta oportunidade!</span>
          </div>
        ) : (
          <button 
            type="button" 
            className={styles.applyButton}
            onClick={onOpenApplyModal}
          >
            <span>CANDIDATAR-SE AGORA</span>
          </button>
        )}
      </div>
    </div>
  );
}
