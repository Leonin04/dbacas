import React, { useEffect, useState } from 'react';
import {
  X,
  Printer,
  Camera,
  Mail,
  Linkedin,
  Github,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPersonalInfo, getCvData } from '../data/portfolioData';
import { getTranslations } from '../data/translations';
import { LanguageSwitch } from './LanguageSwitch';
import profilePic from '../data/yo.jpg';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const [showPhoto, setShowPhoto] = useState(false);

  const personalInfo = getPersonalInfo(language);
  const cvData = getCvData(language);
  const t = getTranslations(language);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('cv-modal-open');
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('cv-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-retro-border/60 backdrop-blur-sm animate-fadeIn cv-modal-overlay"
      onClick={onClose}
    >
      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white pixel-box border-4 border-retro-border flex flex-col overflow-hidden text-slate-800 cv-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar with Language Switcher & Photo Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-retro-surface border-b-4 border-retro-border font-pixel text-[9px] sm:text-xs text-retro-ink no-print">
          <div className="flex items-center gap-2 font-bold truncate">
            <span>[{t.cvModal.dossier}: {personalInfo.handle.toUpperCase()}.PDF]</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitch size="sm" />

            {/* Photo ON/OFF Toggle */}
            <button
              type="button"
              onClick={() => setShowPhoto((prev) => !prev)}
              aria-pressed={showPhoto}
              title={t.cvModal.photoToggleTitle}
              className={`pixel-btn px-2 py-1 font-pixel text-[8px] sm:text-[9px] flex items-center gap-1.5 transition-colors ${
                showPhoto
                  ? 'bg-retro-greenPastel text-retro-ink font-bold'
                  : 'bg-retro-panel text-retro-inkMuted hover:text-retro-ink'
              }`}
            >
              <Camera className="w-3 h-3 shrink-0" />
              <span>
                {t.cvModal.photoLabel}: {showPhoto ? t.cvModal.photoOn : t.cvModal.photoOff}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="pixel-btn px-2 sm:px-2.5 py-1 bg-retro-panel text-retro-ink font-pixel text-[8px] sm:text-[9px] flex items-center gap-1.5 hover:bg-retro-yellowLight"
              title={t.cvModal.printPdf}
            >
              <Printer className="w-3.5 h-3.5 text-retro-yellow" />
              <span className="hidden sm:inline">{t.cvModal.printPdf}</span>
              <span className="sm:hidden">{t.cvModal.pdfMobile}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn p-1 bg-retro-redPastel text-retro-ink hover:bg-retro-redLight"
              aria-label={t.cvModal.closeModalAria}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document Sheet */}
        <div className="p-6 sm:p-9 lg:px-12 lg:py-10 overflow-y-auto space-y-6 font-cvBody text-slate-800 bg-white cv-modal-body">
          {/* Header */}
          <header className="border-b-2 border-slate-900 pb-4 cv-print-header flex flex-row items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
              <h1 className="font-cvHeading text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900 leading-tight cv-print-name">
                {cvData.name}
              </h1>
              <p className="font-cvBody text-sm sm:text-[15px] font-semibold text-blue-900 mt-1 cv-print-title">
                {cvData.title}
              </p>

              {/* Clickable Contact Bar */}
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-[13px] text-slate-600 cv-print-contacts">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                  <span>{t.cvModal.locationValue}</span>
                </span>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-blue-800 transition-colors cv-print-link"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                  <span>{personalInfo.email}</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-800 transition-colors cv-print-link"
                >
                  <Github className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                  <span>github.com/{personalInfo.handle}</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-blue-800 transition-colors cv-print-link"
                >
                  <Linkedin className="w-3.5 h-3.5 text-slate-400 print:hidden" />
                  <span>{personalInfo.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                </a>
              </div>
            </div>

            {/* Optional Profile Photo */}
            {showPhoto && (
              <div className="shrink-0 cv-print-photo-container">
                <div className="cv-print-photo-frame rounded-md overflow-hidden border border-slate-300 shadow-sm">
                  <img
                    src={profilePic}
                    alt={cvData.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-cover object-center cv-print-photo"
                  />
                </div>
              </div>
            )}
          </header>

          {/* 1. Profile / Summary */}
          <section className="cv-print-section cv-print-break-avoid">
            <h2 className="font-cvHeading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 border-b border-slate-300 pb-1.5 mb-2.5 cv-print-section-title">
              {t.cvModal.techSummary}
            </h2>
            <p className="text-[13.5px] sm:text-sm leading-relaxed text-slate-700 cv-print-summary">
              {cvData.summary}
            </p>
          </section>

          {/* 2. Education (Degree + Thailand Mobility) */}
          <section className="cv-print-section cv-print-break-avoid">
            <h2 className="font-cvHeading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 border-b border-slate-300 pb-1.5 mb-3 cv-print-section-title">
              {t.cvModal.education}
            </h2>
            <div className="space-y-3.5 cv-print-list">
              {cvData.education.map((edu, idx) => (
                <div key={idx} className="cv-print-entry cv-print-item">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="font-cvHeading text-sm sm:text-[15px] font-semibold text-slate-900 cv-print-entry-title">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 font-medium shrink-0 cv-print-entry-period">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-[13px] font-medium text-blue-900 mt-0.5 cv-print-entry-sub">
                    {edu.institution}
                  </div>
                  {edu.details && (
                    <p className="text-[13px] leading-relaxed text-slate-600 mt-1 cv-print-entry-desc">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* 3. Featured Technical Projects */}
          <section className="cv-print-section">
            <h2 className="font-cvHeading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 border-b border-slate-300 pb-1.5 mb-3 cv-print-section-title">
              {t.cvModal.projects}
            </h2>
            <div className="space-y-4 cv-print-list">
              {cvData.projects.map((proj) => (
                <div key={proj.title} className="cv-print-entry cv-print-item">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5">
                      <h3 className="font-cvHeading text-sm sm:text-[15px] font-semibold text-slate-900 cv-print-entry-title">
                        {proj.title}
                      </h3>
                      <span className="font-mono text-[11.5px] text-slate-500 cv-print-entry-stack">
                        {proj.stack}
                      </span>
                    </div>
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] text-blue-800 hover:underline shrink-0 cv-print-proj-link"
                    >
                      <span>{proj.githubUrl.replace('https://', '')}</span>
                      <ExternalLink className="w-3 h-3 print:hidden" />
                    </a>
                  </div>

                  <ul className="mt-1.5 space-y-1 pl-4 list-disc text-[13px] leading-relaxed text-slate-700 cv-print-bullets">
                    {proj.highlights.map((bullet, i) => (
                      <li key={i}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Technical & Business Skills */}
          <section className="cv-print-section cv-print-break-avoid">
            <h2 className="font-cvHeading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 border-b border-slate-300 pb-1.5 mb-3 cv-print-section-title">
              {t.cvModal.skills}
            </h2>
            <div className="space-y-2 cv-print-skills-grid">
              {cvData.skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-y-0.5 gap-x-4 text-[13px] leading-relaxed cv-print-skill-row"
                >
                  <span className="font-cvHeading font-semibold text-slate-900 cv-print-skill-label">
                    {group.label}
                  </span>
                  <span className="text-slate-700 cv-print-skill-items">
                    {group.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Languages */}
          <section className="cv-print-section cv-print-break-avoid">
            <h2 className="font-cvHeading text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 border-b border-slate-300 pb-1.5 mb-2.5 cv-print-section-title">
              {t.cvModal.languages}
            </h2>
            <div className="flex flex-wrap gap-x-8 gap-y-1.5 text-[13px] leading-relaxed text-slate-700 cv-print-languages">
              {cvData.languages.map((langItem) => (
                <span key={langItem.name}>
                  <strong className="font-cvHeading font-semibold text-slate-900">
                    {langItem.name}:
                  </strong>{' '}
                  <span>{langItem.level}</span>
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-2.5 bg-retro-surface border-t-4 border-retro-border flex items-center justify-between font-pixel text-[10px] text-retro-inkMuted no-print">
          <span>{personalInfo.handle} // UGR (GRANADA)</span>
          <button
            type="button"
            onClick={onClose}
            className="pixel-btn px-3 py-1 bg-retro-panel text-retro-ink hover:bg-retro-surface"
          >
            {t.cvModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
