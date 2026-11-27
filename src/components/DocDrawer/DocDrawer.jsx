import React, { useState } from 'react';
import styles from './DocDrawer.module.css';
import { 
  X, 
  FileText, 
  Layers, 
  CheckCircle, 
  ExternalLink,
  BookOpen,
  GitBranch,
  ShieldCheck
} from 'lucide-react';

export default function DocDrawer({ isOpen, onClose }) {
  const [activeDocTab, setActiveDocTab] = useState('hta');

  if (!isOpen) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.drawerHeader}>
          <div className={styles.headerTitleGroup}>
            <div className={styles.badgeInatel}>INATEL • IHC & Front-End</div>
            <h2 className={styles.title}>Documentação de Concepção da Interface</h2>
            <p className={styles.author}>Aluno: <strong>Felipe Fróes Pereira</strong> • Matrícula: <strong>566</strong> • GES (4º Período)</p>
          </div>
          <button className={styles.closeButton} onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>

        {/* Abas da documentação */}
        <div className={styles.docTabs}>
          <button 
            className={`${styles.docTab} ${activeDocTab === 'hta' ? styles.docTabActive : ''}`}
            onClick={() => setActiveDocTab('hta')}
          >
            1. User Story & HTA
          </button>
          <button 
            className={`${styles.docTab} ${activeDocTab === 'uml' ? styles.docTabActive : ''}`}
            onClick={() => setActiveDocTab('uml')}
          >
            2. Diagrama de Classes UML
          </button>
          <button 
            className={`${styles.docTab} ${activeDocTab === 'wireframe' ? styles.docTabActive : ''}`}
            onClick={() => setActiveDocTab('wireframe')}
          >
            3. Wireframes & IHC
          </button>
        </div>

        <div className={styles.drawerContent}>
          {activeDocTab === 'hta' && (
            <div className={styles.sectionBlock}>
              <h3 className={styles.sectionHeading}>1. User Story</h3>
              <div className={styles.quoteBox}>
                <p>
                  "Como <strong>Felipe (estudante em busca do primeiro estágio)</strong>, eu quero <strong>poder filtrar e me candidatar a vagas de estágio focadas no meu curso diretamente pelo aplicativo</strong>, para que eu <strong>consiga conquistar minha primeira experiência na área de forma rápida e segura, sem precisar gastar horas procurando em sites externos</strong>."
                </p>
              </div>

              <h3 className={styles.sectionHeading}>2. HTA - Hierarchical Task Analysis</h3>
              <p className={styles.metaText}>
                <strong>Objetivo Principal:</strong> Encontrar e se candidatar a uma vaga de estágio adequada ao seu perfil pelo App Inatel.
              </p>

              <div className={styles.htaTree}>
                <div className={styles.htaCard}>
                  <div className={styles.htaCardTitle}>1. Acessar área de Carreiras</div>
                  <ul className={styles.htaList}>
                    <li>1.1. Abrir o aplicativo Inatel</li>
                    <li>1.2. Fazer login com a matrícula (566)</li>
                    <li>1.3. Acessar o menu "Mercado de Trabalho"</li>
                  </ul>
                </div>

                <div className={styles.htaCard}>
                  <div className={styles.htaCardTitle}>2. Buscar vagas adequadas</div>
                  <ul className={styles.htaList}>
                    <li>2.1. Visualizar o mural geral de vagas</li>
                    <li>2.2. Aplicar filtro "Estágio" e "Software" (GES)</li>
                    <li>2.3. Abrir e ler os requisitos de uma vaga</li>
                  </ul>
                </div>

                <div className={styles.htaCard}>
                  <div className={styles.htaCardTitle}>3. Realizar a candidatura</div>
                  <ul className={styles.htaList}>
                    <li>3.1. Tocar no botão "Candidatar-se"</li>
                    <li>3.2. Selecionar o currículo já salvo no perfil</li>
                    <li>3.3. Confirmar o envio dos dados com histórico SIGA</li>
                  </ul>
                </div>

                <div className={styles.htaCard}>
                  <div className={styles.htaCardTitle}>4. Acompanhar o processo</div>
                  <ul className={styles.htaList}>
                    <li>4.1. Voltar ao menu principal</li>
                    <li>4.2. Acessar a aba "Minhas Candidaturas"</li>
                    <li>4.3. Verificar o status da vaga aplicada (Stepper)</li>
                  </ul>
                </div>
              </div>

              <div className={styles.planBox}>
                <strong>Plano da Tarefa:</strong> Fase 1 para acessar as vagas. Se houver interesse em procurar, fase 2. Caso o perfil atenda aos requisitos da vaga, fase 3 para enviar o currículo. Depois, fase 4 para acompanhar o retorno da empresa.
              </div>
            </div>
          )}

          {activeDocTab === 'uml' && (
            <div className={styles.sectionBlock}>
              <h3 className={styles.sectionHeading}>Diagrama de Classes & Dicionário de Dados</h3>
              <div className={styles.umlCodeBox}>
                <pre>{`
+---------------------------+       1..*             1       +--------------------------+
|   ControladorCarreiras    |-------------------------------->|      EstudanteInatel     |
|       «controller»        |          autentica >            |--------------------------|
|---------------------------|                                 | - matricula: String      |
| - filtroModalidade: String|                                 | - nome: String           |
| - filtroCurso: String     |                                 | - curso: String          |
| + carregarMuralVagas()    |                                 | - periodo: int           |
| + filtrarVagas()          |                                 | + loginMatricula()       |
+---------------------------+                                 | + verMinhasCandidaturas()|
                                                              +--------------------------+
                                                                            | 1
                                                                            |
                                                                            | 1 (composição)
                                                                            v
                                                              +--------------------------+
                                                              |      CurriculoPerfil     |
                                                              |--------------------------|
                                                              | - arquivoPdfUrl: String  |
                                                              | - skillsTecnicas: List   |
                                                              | + selecionarSalvo()      |
                                                              | + validarDadosPerfil()   |
                                                              +--------------------------+
                                                                            |
                                                                            | 0..* (realiza)
                                                                            v
+---------------------------+       1              0..*       +--------------------------+
|      EmpresaParceira      |<--------------------------------|        Candidatura       |
|---------------------------|            publica              |       (Associação)       |
| - nomeEmpresa: String     |                                 |--------------------------|
| - seloConvenioInatel: bool|                                 | - idCandidatura: UUID    |
| + exibirDadosEmpresa()    |                                 | - dataEnvio: DateTime    |
| + atualizarFeedback()     |                                 | - statusProcesso: String |
+---------------------------+                                 | + confirmarEnvio()       |
              ^                                               | + consultarStatus()      |
              | 1                                             +--------------------------+
              |                                                             |
              | agrega                                                      | aplica para (1)
              |                                                             v
+---------------------------+                                 +--------------------------+
|        VagaEstagio        |<--------------------------------+        VagaEstagio       |
|---------------------------|                                 +--------------------------+
| # tituloVaga: String      |
| # cursoAlvo: String       |
| # bolsa: float            |
| + lerRequisitos()         |
| + checarVagaAtiva()       |
+---------------------------+
                `}</pre>
              </div>

              <div className={styles.classesList}>
                <div className={styles.classItem}>
                  <strong>ControladorCarreiras («controller»):</strong> Gerencia a interface, mural e filtros.
                </div>
                <div className={styles.classItem}>
                  <strong>EstudanteInatel:</strong> Usuário autenticado pela matrícula (Felipe Fróes, GES, 566).
                </div>
                <div className={styles.classItem}>
                  <strong>CurriculoPerfil:</strong> Objeto em composição (1:1) com o estudante para submissão ágil.
                </div>
                <div className={styles.classItem}>
                  <strong>VagaEstagio:</strong> Modela oportunidades de estágio com requisitos e dados de remuneração.
                </div>
                <div className={styles.classItem}>
                  <strong>EmpresaParceira:</strong> Empresas com convênio NESP ativo garantindo segurança ao aluno.
                </div>
                <div className={styles.classItem}>
                  <strong>Candidatura:</strong> Classe associativa com status (Enviado, Em Análise, Entrevista, Aprovado).
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'wireframe' && (
            <div className={styles.sectionBlock}>
              <h3 className={styles.sectionHeading}>Critérios de IHC e Usabilidade Aplicados</h3>
              <div className={styles.criteriaGrid}>
                <div className={styles.criteriaCard}>
                  <h4>Identidade Visual Inatel</h4>
                  <p>Aplicação da paleta azul institucional (#002D52, #005696), tipografia nativa e clara, cards com raio padronizado e selos de convênio NESP.</p>
                </div>
                <div className={styles.criteriaCard}>
                  <h4>Design Responsivo & Mobile First</h4>
                  <p>Grid flexível, suporte fluido a telas de 320px até desktops, dimensões ergonômicas de toque (mínimo de 44px) segundo a Lei de Fitts.</p>
                </div>
                <div className={styles.criteriaCard}>
                  <h4>Input, Processamento e Feedback</h4>
                  <p>Feedback visual imediato em ações de busca, loading ao submeter candidatura, badges dinâmicos e stepper horizontal de progresso.</p>
                </div>
                <div className={styles.criteriaCard}>
                  <h4>Complexidade e Consistência</h4>
                  <p>Fluxo simulado de ponta a ponta sem interrupções, integrando dados acadêmicos do aluno ao envio do currículo.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
