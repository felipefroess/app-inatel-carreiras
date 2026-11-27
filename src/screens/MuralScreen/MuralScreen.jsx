import React, { useState, useMemo } from 'react';
import styles from './MuralScreen.module.css';
import { 
  ArrowLeft, 
  Search, 
  X, 
  SlidersHorizontal, 
  MapPin, 
  Clock, 
  Banknote, 
  CheckCircle2, 
  ChevronRight,
  Filter
} from 'lucide-react';

export default function MuralScreen({ 
  jobs, 
  onSelectJob, 
  onBack,
  student 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterModalidade, setFilterModalidade] = useState('Estágio');
  const [filterCurso, setFilterCurso] = useState('GES');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [selectedRegime, setSelectedRegime] = useState('Todos');

  // Filtragem dinâmica dos dados
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchSearch = searchTerm.trim() === '' || 
        job.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.empresa.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.requisitos.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchModalidade = !filterModalidade || job.modalidade === filterModalidade;
      const matchCurso = !filterCurso || job.cursoAlvo === filterCurso || job.cursoAlvo === 'TODOS';
      const matchRegime = selectedRegime === 'Todos' || job.regime.toLowerCase().includes(selectedRegime.toLowerCase());

      return matchSearch && matchModalidade && matchCurso && matchRegime;
    });
  }, [jobs, searchTerm, filterModalidade, filterCurso, selectedRegime]);

  const clearSearch = () => setSearchTerm('');

  return (
    <div className={styles.container}>
      {/* Barra Superior da Tela */}
      <div className={styles.topNavigation}>
        <button 
          className={styles.backButton} 
          onClick={onBack}
          aria-label="Voltar para a tela inicial"
        >
          <ArrowLeft size={20} />
          <span>INÍCIO</span>
        </button>
        <h2 className={styles.screenTitle}>MERCADO DE TRABALHO</h2>
        <div className={styles.rightPlaceholder} />
      </div>

      {/* Barra de Busca (Wireframe: "🔍 Buscar cargo ou tecnologia...") */}
      <div className={styles.searchWrapper}>
        <Search size={18} className={styles.searchIcon} />
        <input 
          type="text"
          className={styles.searchInput}
          placeholder="Buscar cargo, tecnologia ou empresa..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button 
            type="button" 
            className={styles.clearButton} 
            onClick={clearSearch}
            aria-label="Limpar busca"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Chips de Filtro Ativos (Wireframe: Modalidade: Estágio ✕, Curso: GES ✕, + Mais Filtros) */}
      <div className={styles.filtersSection}>
        <div className={styles.chipsScroll}>
          {filterModalidade && (
            <button 
              type="button" 
              className={styles.filterChipActive}
              onClick={() => setFilterModalidade(null)}
              title="Remover filtro de modalidade"
            >
              <span>Modalidade: <strong>{filterModalidade}</strong></span>
              <X size={14} />
            </button>
          )}

          {filterCurso && (
            <button 
              type="button" 
              className={styles.filterChipActive}
              onClick={() => setFilterCurso(null)}
              title="Remover filtro de curso"
            >
              <span>Curso: <strong>{filterCurso}</strong></span>
              <X size={14} />
            </button>
          )}

          <button 
            type="button" 
            className={`${styles.filterChipToggle} ${showMoreFilters ? styles.filterChipToggleActive : ''}`}
            onClick={() => setShowMoreFilters(!showMoreFilters)}
          >
            <SlidersHorizontal size={13} />
            <span>{showMoreFilters ? 'Fechar Filtros' : '+ Mais Filtros'}</span>
          </button>
        </div>

        {/* Painel expansível de mais filtros */}
        {showMoreFilters && (
          <div className={styles.expandedFilterPanel}>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Regime de Trabalho:</label>
              <div className={styles.regimeOptions}>
                {['Todos', 'Híbrido', 'Remoto', 'Presencial'].map((regime) => (
                  <button
                    key={regime}
                    type="button"
                    className={`${styles.regimeBtn} ${selectedRegime === regime ? styles.regimeBtnSelected : ''}`}
                    onClick={() => setSelectedRegime(regime)}
                  >
                    {regime}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterActions}>
              <button 
                type="button" 
                className={styles.resetFiltersBtn}
                onClick={() => {
                  setFilterModalidade('Estágio');
                  setFilterCurso('GES');
                  setSelectedRegime('Todos');
                  setSearchTerm('');
                }}
              >
                Restaurar Padrão Inatel (GES)
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Contagem de Resultados (Wireframe: "12 vagas encontradas para Software:") */}
      <div className={styles.resultsCountBar}>
        <span className={styles.resultsCountText}>
          <strong>{filteredJobs.length} vagas</strong> encontradas para <strong>{filterCurso || 'Todos os Cursos'}</strong>:
        </span>
        <span className={styles.badgeConvenio}>Conveniado NESP</span>
      </div>

      {/* Lista de Cards de Vagas */}
      <div className={styles.jobsList}>
        {filteredJobs.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>Nenhuma oportunidade encontrada</p>
            <p className={styles.emptySubtitle}>Tente ajustar os termos de busca ou remover os filtros aplicados.</p>
            <button 
              type="button" 
              className={styles.resetSearchBtn}
              onClick={() => {
                setSearchTerm('');
                setFilterModalidade('Estágio');
                setFilterCurso('GES');
                setSelectedRegime('Todos');
              }}
            >
              Ver todas as vagas para GES
            </button>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <article 
              key={job.id} 
              className={styles.jobCard}
              onClick={() => onSelectJob(job)}
              tabIndex={0}
              role="button"
            >
              <div className={styles.jobCardHeader}>
                <div className={styles.jobTitleWrapper}>
                  <h3 className={styles.jobTitle}>{job.titulo}</h3>
                  <span className={styles.companyName}>{job.empresa}</span>
                </div>
                
                <span className={job.seloTipo === 'inatel' ? styles.seloInatel : styles.seloParceira}>
                  <CheckCircle2 size={13} />
                  <span>{job.tipoConvenio}</span>
                </span>
              </div>

              <div className={styles.jobDetailsRow}>
                <div className={styles.jobDetailItem}>
                  <MapPin size={14} className={styles.detailIcon} />
                  <span>{job.local}</span>
                </div>
                <div className={styles.jobDetailItem}>
                  <Clock size={14} className={styles.detailIcon} />
                  <span>{job.cargaHoraria}</span>
                </div>
              </div>

              <div className={styles.jobCompensationRow}>
                <div className={styles.salaryBadge}>
                  <Banknote size={15} />
                  <span>R$ {job.bolsa.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} / mês</span>
                </div>
                <span className={styles.regimeTag}>{job.regime}</span>
              </div>

              <div className={styles.cardActions}>
                <button 
                  type="button" 
                  className={styles.viewDetailsBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectJob(job);
                  }}
                >
                  <span>VER REQUISITOS E DETALHES</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
