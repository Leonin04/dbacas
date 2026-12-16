import React from 'react';
import { Github, Linkedin, Cpu, HardDrive, Shield, MapPin, Terminal, CheckCircle2, FileText, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getPersonalInfo } from '../data/portfolioData';
import { getTranslations } from '../data/translations';
import profilePic from '../data/yo.jpg';

interface HeroProps {
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCv }) => {
  const { language } = useLanguage();
  const personalInfo = getPersonalInfo(language);
  const t = getTranslations(language);

  return (
    <section
      id="inicio"
      className="relative min-h-[calc(100vh-60px)] snap-start snap-always flex flex-col justify-center py-4 sm:py-6 lg:py-5 border-b-4 border-retro-border bg-retro-bg"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col justify-between">
        {/* Retro HUD Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-2 sm:p-2.5 mb-3 bg-retro-surface pixel-box font-pixel text-[8px] sm:text-[10px] lg:text-xs text-retro-inkMuted shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-retro-greenPastel animate-pulse inline-block border border-retro-border" />
            <span className="text-retro-green font-bold">{t.hero.status}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-6 text-retro-inkMuted">
            <span className="text-retro-ink font-bold">{t.hero.degree}</span>
            <span className="text-retro-yellow font-bold">{t.hero.univ}</span>
            <span className="text-retro-cyan font-bold">{t.hero.major}</span>
          </div>
        </div>

        {/* Main Hero Card with Pixel Art Aesthetic */}
        <div className="p-4 sm:p-6 lg:p-7 xl:p-8 bg-retro-panel pixel-box relative">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8 xl:gap-12">
            {/* Left Column: Bio & Info */}
            <div className="flex-1 max-w-2xl xl:max-w-3xl flex flex-col justify-center gap-3 sm:gap-4 w-full">
              <div>
                {/* Tag / Role - Responsive, wraps gracefully on mobile without clipping */}
                <div className="inline-block max-w-full px-2.5 sm:px-3 py-1 mb-2 bg-retro-surface border-2 border-retro-border text-retro-green font-pixel text-[8px] sm:text-[10px] lg:text-xs font-bold shadow-[2px_2px_0px_#2C221E] leading-relaxed break-words [overflow-wrap:anywhere]">
                  {t.hero.tag}
                </div>

                {/* Name / Title */}
                <h1 className="font-pixel text-xl sm:text-3xl lg:text-4xl text-retro-ink tracking-wide leading-tight">
                  {personalInfo.name}
                </h1>

                <div className="font-pixel text-xs sm:text-sm text-retro-yellow mt-1.5 flex items-center gap-2 font-bold">
                  <span>{t.hero.alias}</span>
                  <span className="text-retro-cyan">@{personalInfo.handle}</span>
                </div>

                {/* Direct Technical Subtext */}
                <p className="mt-2.5 sm:mt-3 text-lg sm:text-xl lg:text-[22px] xl:text-[25px] text-retro-ink font-arcade leading-relaxed">
                  {personalInfo.subtext}
                </p>
              </div>

              {/* Retro 8-bit Metric & Spec Grid - Centered & Equal Heights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <div className="p-2.5 sm:p-3 bg-retro-surface border-2 border-retro-border shadow-[2px_2px_0px_#2C221E] flex flex-col items-center justify-center text-center">
                  <Cpu className="w-5 h-5 sm:w-6 sm:h-6 text-retro-green mb-1 shrink-0" />
                  <div className="text-[8px] sm:text-[9px] font-pixel text-retro-inkLight uppercase leading-tight text-center">
                    {t.hero.metric1Title}
                  </div>
                  <div className="text-retro-green font-arcade font-bold text-base sm:text-lg lg:text-xl leading-tight mt-1 text-center">
                    {t.hero.metric1Desc}
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 bg-retro-surface border-2 border-retro-border shadow-[2px_2px_0px_#2C221E] flex flex-col items-center justify-center text-center">
                  <HardDrive className="w-5 h-5 sm:w-6 sm:h-6 text-retro-cyan mb-1 shrink-0" />
                  <div className="text-[8px] sm:text-[9px] font-pixel text-retro-inkLight uppercase leading-tight text-center">
                    {t.hero.metric2Title}
                  </div>
                  <div className="text-retro-cyan font-arcade font-bold text-base sm:text-lg lg:text-xl leading-tight mt-1 text-center">
                    {t.hero.metric2Desc}
                  </div>
                </div>

                <div className="p-2.5 sm:p-3 bg-retro-surface border-2 border-retro-border shadow-[2px_2px_0px_#2C221E] flex flex-col items-center justify-center text-center">
                  <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-retro-yellow mb-1 shrink-0" />
                  <div className="text-[8px] sm:text-[9px] font-pixel text-retro-inkLight uppercase leading-tight text-center">
                    {t.hero.metric3Title}
                  </div>
                  <div className="text-retro-yellow font-arcade font-bold text-base sm:text-lg lg:text-xl leading-tight mt-1 text-center">
                    {t.hero.metric3Desc}
                  </div>
                </div>
              </div>

              {/* Pixel Action & Social Links: CV, GitHub, LinkedIn & Email */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="pixel-btn px-4 py-2.5 sm:px-5 sm:py-2.5 bg-retro-yellowPastel hover:bg-retro-yellowLight text-retro-ink font-pixel text-[10px] sm:text-xs font-bold border-2 border-retro-border flex items-center gap-2"
                >
                  <FileText className="w-4 h-4 text-retro-ink" />
                  <span>{t.hero.cvBtn}</span>
                </button>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn px-4 py-2.5 sm:px-5 sm:py-2.5 bg-retro-greenPastel hover:bg-retro-greenLight text-retro-ink font-pixel text-[10px] sm:text-xs font-bold border-2 border-retro-border flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-retro-ink" />
                  <span>{t.hero.githubBtn}</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn px-4 py-2.5 sm:px-5 sm:py-2.5 bg-retro-cyanPastel hover:bg-retro-cyanLight text-retro-ink font-pixel text-[10px] sm:text-xs font-bold border-2 border-retro-border flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4 text-retro-ink" />
                  <span>{t.hero.linkedinBtn}</span>
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  className="pixel-btn px-4 py-2.5 sm:px-5 sm:py-2.5 bg-retro-panel hover:bg-retro-surface text-retro-ink font-pixel text-[10px] sm:text-xs font-bold border-2 border-retro-border flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-retro-red" />
                  <span>{t.hero.emailBtn}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Retro Photo Frame & Operator HUD (Wider card, controlled height) */}
            <div className="shrink-0 flex flex-col items-center w-full max-w-[340px] sm:max-w-[380px] lg:w-[410px] xl:w-[440px] mx-auto lg:mx-0 mt-4 lg:mt-0">
              <div className="w-full bg-retro-surface pixel-box p-3.5 sm:p-4">
                {/* Header bar of the photo frame */}
                <div className="w-full flex items-center justify-between pb-2 mb-2.5 border-b-2 border-retro-border font-pixel text-[10px] sm:text-xs text-retro-inkMuted px-1">
                  <span className="flex items-center gap-2 text-retro-green font-bold tracking-wider">
                    <span className="w-2 h-2 bg-retro-greenPastel inline-block border border-retro-border animate-pulse" />
                    {t.hero.photoHeader}
                  </span>
                  <span className="text-retro-yellow font-bold tracking-wider">{t.hero.photoYear}</span>
                </div>

                {/* Photo frame - controlled height to avoid getting too tall while wide */}
                <div className="w-full h-56 sm:h-64 lg:h-[275px] xl:h-[290px] overflow-hidden border-2 border-retro-border bg-retro-panel relative group">
                  <img
                    src={profilePic}
                    alt={personalInfo.name}
                    width={720}
                    height={693}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Subtle pixel viewfinder corners */}
                  <div className="absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t-2 border-l-2 border-retro-bg/90 pointer-events-none" />
                  <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t-2 border-r-2 border-retro-bg/90 pointer-events-none" />
                  <div className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b-2 border-l-2 border-retro-bg/90 pointer-events-none" />
                  <div className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b-2 border-r-2 border-retro-bg/90 pointer-events-none" />
                </div>

                {/* Footer bar of photo */}
                <div className="w-full mt-2.5 pt-2.5 border-t-2 border-retro-border flex items-center justify-between font-pixel text-[10px] sm:text-xs text-retro-inkLight px-1">
                  <span className="tracking-wider font-bold">DAVID</span>
                  <span className="text-retro-cyan font-bold tracking-wider">{t.hero.photoFootRole}</span>
                </div>
              </div>

              {/* Status telemetry box below photo */}
              <div className="w-full mt-3 p-3 bg-retro-surface pixel-box border-2 border-retro-border font-pixel text-[10px] sm:text-xs text-retro-inkMuted flex flex-col gap-2 shadow-[2px_2px_0px_#2C221E]">
                <div className="flex items-center justify-between px-1">
                  <span className="flex items-center gap-2 text-retro-inkLight tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-retro-yellow shrink-0" />
                    {t.hero.locationLabel}
                  </span>
                  <span className="text-retro-yellow font-bold tracking-wider">{t.hero.locationValue}</span>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="flex items-center gap-2 text-retro-inkLight tracking-wide">
                    <CheckCircle2 className="w-3.5 h-3.5 text-retro-green shrink-0" />
                    {t.hero.focusLabel}
                  </span>
                  <span className="text-retro-green font-bold tracking-wider">{t.hero.focusValue}</span>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="flex items-center gap-2 text-retro-inkLight tracking-wide">
                    <Terminal className="w-3.5 h-3.5 text-retro-cyan shrink-0" />
                    {t.hero.envLabel}
                  </span>
                  <span className="text-retro-cyan font-bold tracking-wider">{t.hero.envValue}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

