import React, { useState } from 'react';
import styles from './ApplicationModal.module.css';
import { 
  X, 
  FileText, 
  UploadCloud, 
  CheckCircle, 
  Loader2, 
  AlertCircle 
} from 'lucide-react';

export default function ApplicationModal({ 
  job, 
  student, 
  onClose, 
  onConfirmApplication 
}) {
  const [selectedOption, setSelectedOption] = useState('saved');
  const [customFile, setCustomFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setUploadError('Por favor, selecione um arquivo em formato PDF.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setUploadError('O arquivo deve ter no máximo 5MB.');
        return;
      }
      setUploadError(null);
      setCustomFile(file);
      setSelectedOption('upload');
    }
  };

  const handleConfirm = () => {
    setIsSubmitting(true);
    // Simula o processamento seguro de envio via API SIGA/NESP
    setTimeout(() => {
      const fileName = selectedOption === 'saved' 
        ? student.curriculoSalvo.nomeArquivo 
        : (customFile ? customFile.name : 'Novo_Curriculo.pdf');
      
      onConfirmApplication(job, fileName);
      setIsSubmitting(false);
    }, 850);
  };

  return (
    <div className={styles.modalBackdrop} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        {/* Cabeçalho do Modal */}
        <div className={styles.modalHeader}>
          <div className={styles.headerTitles}>
            <h3 className={styles.modalTitle}>CONFIRMAR CANDIDATURA</h3>
            <p className={styles.modalSubtitle}>
              Candidatura para: <strong>{job.titulo}</strong> ({job.seloTipo === 'inatel' ? 'ICC' : 'Parceira'})
            </p>
          </div>
          
          <button 
            type="button" 
            className={styles.closeBtn} 
            onClick={onClose}
            aria-label="Fechar janela de confirmação"
          >
            <X size={20} />
          </button>
        </div>

        {/* Corpo do Modal */}
        <div className={styles.modalBody}>
          <label className={styles.sectionLabel}>
            Selecione o Currículo para envio:
          </label>

          {/* Opção 1: Currículo Salvo no Perfil (Default) */}
          <div 
            className={`${styles.resumeOption} ${selectedOption === 'saved' ? styles.resumeOptionSelected : ''}`}
            onClick={() => setSelectedOption('saved')}
            role="radio"
            aria-checked={selectedOption === 'saved'}
          >
            <div className={styles.radioIndicator}>
              <div className={styles.radioInner} />
            </div>

            <div className={styles.fileIconWrapper}>
              <FileText size={22} className={styles.fileIcon} />
            </div>

            <div className={styles.resumeInfo}>
              <span className={styles.fileName}>{student.curriculoSalvo.nomeArquivo}</span>
              <span className={styles.fileMeta}>
                Currículo salvo no perfil • Atualizado {student.curriculoSalvo.atualizadoEm} ({student.curriculoSalvo.tamanho})
              </span>
            </div>
          </div>

          {/* Opção 2: Fazer Upload de Novo Arquivo */}
          <div 
            className={`${styles.resumeOption} ${selectedOption === 'upload' ? styles.resumeOptionSelected : ''}`}
            onClick={() => setSelectedOption('upload')}
            role="radio"
            aria-checked={selectedOption === 'upload'}
          >
            <div className={styles.radioIndicator}>
              <div className={styles.radioInner} />
            </div>

            <div className={styles.fileIconWrapper}>
              <UploadCloud size={22} className={styles.uploadIcon} />
            </div>

            <div className={styles.resumeInfo}>
              <label htmlFor="file-upload" className={styles.uploadLabel}>
                {customFile ? (
                  <span className={styles.customFileName}>Arquivo: {customFile.name}</span>
                ) : (
                  <span>Fazer upload de novo arquivo PDF...</span>
                )}
              </label>
              <input 
                id="file-upload" 
                type="file" 
                accept=".pdf" 
                className={styles.hiddenFileInput} 
                onChange={handleFileUpload}
              />
              <span className={styles.fileMeta}>Substitui o envio apenas para esta oportunidade</span>
            </div>
          </div>

          {uploadError && (
            <div className={styles.errorBanner}>
              <AlertCircle size={15} />
              <span>{uploadError}</span>
            </div>
          )}

          {/* Aviso Institucional SIGA / Inatel */}
          <div className={styles.sigaNotice}>
            <CheckCircle size={16} className={styles.sigaCheckIcon} />
            <p className={styles.sigaNoticeText}>
              Histórico escolar atualizado e matrícula <strong>{student.matricula}</strong> vinculados automaticamente via <strong>SIGA/Inatel</strong>.
            </p>
          </div>
        </div>

        {/* Rodapé com Botões de Ação */}
        <div className={styles.modalFooter}>
          <button 
            type="button" 
            className={styles.cancelButton}
            onClick={onClose}
            disabled={isSubmitting}
          >
            CANCELAR
          </button>
          
          <button 
            type="button" 
            className={styles.confirmButton}
            onClick={handleConfirm}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className={styles.spinner} />
                <span>PROCESSANDO...</span>
              </>
            ) : (
              <span>CONFIRMAR ENVIO</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
