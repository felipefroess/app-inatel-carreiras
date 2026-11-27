import React, { useState } from 'react';
import Header from './components/Header/Header';
import BottomNav from './components/BottomNav/BottomNav';
import DeviceFrame from './components/DeviceFrame/DeviceFrame';
import DocDrawer from './components/DocDrawer/DocDrawer';

import HomeScreen from './screens/HomeScreen/HomeScreen';
import MuralScreen from './screens/MuralScreen/MuralScreen';
import JobDetailScreen from './screens/JobDetailScreen/JobDetailScreen';
import ApplicationModal from './screens/ApplicationModal/ApplicationModal';
import MyApplicationsScreen from './screens/MyApplicationsScreen/MyApplicationsScreen';
import ProfileScreen from './screens/ProfileScreen/ProfileScreen';

import { currentUser, initialJobs, initialApplications } from './data/mockData';

export default function App() {
  const [student] = useState(currentUser);
  const [jobs, setJobs] = useState(initialJobs);
  const [applications, setApplications] = useState(initialApplications);

  // Navegação e Telas
  const [activeTab, setActiveTab] = useState('inicio'); // 'inicio' | 'mural' | 'minhas-vagas' | 'perfil'
  const [selectedJob, setSelectedJob] = useState(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isDocDrawerOpen, setIsDocDrawerOpen] = useState(false);

  // Feedbacks
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Candidaturas em andamento
  const activeApplicationsCount = applications.filter(a => !a.concluida).length;

  // HTA step atual
  const getActiveHTAStep = () => {
    if (selectedJob) return 'detail';
    if (activeTab === 'inicio') return 'home';
    if (activeTab === 'mural') return 'mural';
    if (activeTab === 'minhas-vagas') return 'applications';
    return 'home';
  };

  // Navegação para as etapas do HTA pelo menu do avaliador
  const handleHTANavClick = (step) => {
    if (step === 'home') {
      setSelectedJob(null);
      setIsApplyModalOpen(false);
      setActiveTab('inicio');
    } else if (step === 'mural') {
      setSelectedJob(null);
      setIsApplyModalOpen(false);
      setActiveTab('mural');
    } else if (step === 'detail') {
      setSelectedJob(jobs[0]); // Seleciona "Estágio Dev Front-end" (ICC) do exemplo
      setIsApplyModalOpen(false);
      setActiveTab('mural');
    } else if (step === 'applications') {
      setSelectedJob(null);
      setIsApplyModalOpen(false);
      setActiveTab('minhas-vagas');
    }
  };

  // Ações de Candidatura (Diagrama de Classes: confirmação e criação de instância de Candidatura)
  const handleConfirmApplication = (job, fileName) => {
    const newApplication = {
      id: `cand-${Date.now()}`,
      vagaId: job.id,
      tituloVaga: job.titulo,
      empresa: job.empresa,
      tipoConvenio: job.tipoConvenio,
      dataEnvio: 'Enviado agora',
      curriculoEnviado: fileName,
      matriculaVinculada: student.matricula,
      statusTag: 'EM ANÁLISE',
      statusIndex: 1, // 0: Enviado, 1: Em Análise, 2: Entrevista, 3: Resultado
      etapaDescricao: 'Candidatura protocolada no NESP/Inatel com sucesso. Seu histórico e currículo foram repassados para a coordenação de recrutamento.',
      concluida: false
    };

    setApplications(prev => [newApplication, ...prev]);
    setIsApplyModalOpen(false);
    setSelectedJob(null);
    setActiveTab('minhas-vagas');
    showToast(`Candidatura para ${job.titulo} submetida com sucesso!`);
  };

  const handleSelectJob = (job) => {
    setSelectedJob(job);
  };

  const handleBackFromDetail = () => {
    setSelectedJob(null);
  };

  return (
    <DeviceFrame
      onOpenDocs={() => setIsDocDrawerOpen(true)}
      onHTAStepClick={handleHTANavClick}
      activeHTAStep={getActiveHTAStep()}
      toastMessage={toastMessage}
    >
      {/* Header Institucional Superior do App Inatel */}
      <Header 
        student={student}
        onOpenProfile={() => {
          setSelectedJob(null);
          setActiveTab('perfil');
        }}
        onOpenNotif={() => showToast('Nenhuma notificação não lida no portal acadêmico.')}
      />

      {/* Conteúdo Dinâmico das Telas do Aplicativo */}
      <div style={{ flex: 1 }}>
        {selectedJob ? (
          <JobDetailScreen
            job={selectedJob}
            onBack={handleBackFromDetail}
            onOpenApplyModal={() => setIsApplyModalOpen(true)}
            isAlreadyApplied={applications.some(app => app.vagaId === selectedJob.id && !app.concluida)}
          />
        ) : (
          <>
            {activeTab === 'inicio' && (
              <HomeScreen
                onNavigateToMural={() => setActiveTab('mural')}
                onNavigateToMyApps={() => setActiveTab('minhas-vagas')}
                activeApplicationsCount={activeApplicationsCount}
              />
            )}

            {activeTab === 'mural' && (
              <MuralScreen
                jobs={jobs}
                onSelectJob={handleSelectJob}
                onBack={() => setActiveTab('inicio')}
                student={student}
              />
            )}

            {activeTab === 'minhas-vagas' && (
              <MyApplicationsScreen
                applications={applications}
                onRefresh={() => showToast('Status das candidaturas sincronizado com o NESP.')}
              />
            )}

            {activeTab === 'perfil' && (
              <ProfileScreen
                student={student}
              />
            )}
          </>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <BottomNav
        activeTab={selectedJob ? 'mural' : activeTab}
        onSelectTab={(tabId) => {
          setSelectedJob(null);
          setActiveTab(tabId);
        }}
        activeApplicationsCount={activeApplicationsCount}
      />

      {/* Modal de Confirmação de Candidatura (Tela 4 do Wireframe) */}
      {isApplyModalOpen && selectedJob && (
        <ApplicationModal
          job={selectedJob}
          student={student}
          onClose={() => setIsApplyModalOpen(false)}
          onConfirmApplication={handleConfirmApplication}
        />
      )}

      {/* Gaveta de Documentação e Critérios da Disciplina */}
      <DocDrawer
        isOpen={isDocDrawerOpen}
        onClose={() => setIsDocDrawerOpen(false)}
      />
    </DeviceFrame>
  );
}
