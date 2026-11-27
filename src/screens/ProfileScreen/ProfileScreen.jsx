import React from 'react';
import styles from './ProfileScreen.module.css';
import { 
  User, 
  GraduationCap, 
  FileText, 
  Download, 
  CheckCircle, 
  Award, 
  Mail, 
  Building 
} from 'lucide-react';

export default function ProfileScreen({ student }) {
  return (
    <div className={styles.container}>
      {/* Header do Perfil */}
      <div className={styles.profileHeaderCard}>
        <div className={styles.avatarLarge}>
          <span>FF</span>
        </div>
        <div className={styles.profileBio}>
          <h2 className={styles.studentName}>{student.nome}</h2>
          <p className={styles.studentCourse}>{student.curso}</p>
          <div className={styles.academicChips}>
            <span className={styles.chip}>Matrícula: {student.matricula}</span>
            <span className={styles.chip}>{student.periodo}º Período</span>
          </div>
        </div>
      </div>

      {/* Currículo Cadastrado no Perfil */}
      <section className={styles.sectionCard}>
        <div className={styles.sectionTitleRow}>
          <FileText size={18} className={styles.sectionIcon} />
          <h3 className={styles.sectionTitle}>Currículo</h3>
        </div>

        <div className={styles.resumeBox}>
          <div className={styles.resumeInfo}>
            <span className={styles.resumeName}>{student.curriculoSalvo.nomeArquivo}</span>
            <span className={styles.resumeMeta}>
              Atualizado {student.curriculoSalvo.atualizadoEm} • Formato PDF ({student.curriculoSalvo.tamanho})
            </span>
          </div>

          <button 
            type="button" 
            className={styles.downloadBtn}
            onClick={() => alert('Download do currículo do aluno Felipe Fróes realizado.')}
            title="Baixar currículo cadastrado"
          >
            <Download size={16} />
          </button>
        </div>

        <div className={styles.skillsArea}>
          <span className={styles.skillsTitle}>Habilidades cadastradas no perfil:</span>
          <div className={styles.skillsGrid}>
            {student.curriculoSalvo.habilidades.map((skill) => (
              <span key={skill} className={styles.skillBadge}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Vínculo Institucional SIGA */}
      <section className={styles.sectionCard}>
        <div className={styles.sectionTitleRow}>
          <Building size={18} className={styles.sectionIcon} />
          <h3 className={styles.sectionTitle}>Dados Institucionais Inatel</h3>
        </div>

        <div className={styles.dataGrid}>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>E-mail acadêmico:</span>
            <span className={styles.dataValue}>{student.email}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Campus:</span>
            <span className={styles.dataValue}>{student.campus}</span>
          </div>
          <div className={styles.dataItem}>
            <span className={styles.dataLabel}>Status de Matrícula:</span>
            <span className={styles.statusActive}>
              <CheckCircle size={13} />
              <span>Regularmente Matriculado</span>
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
