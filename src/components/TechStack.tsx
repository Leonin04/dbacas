import React, { useState } from 'react';
import { Code2, Server, Globe, TrendingUp, Sparkles, HardDrive, Terminal, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSkillCategories } from '../data/portfolioData';
import { getTranslations } from '../data/translations';

interface CartridgeBase {
  id: number;
  romCode: string;
  themeText: string;
  accentBorder: string;
  accentLeftBorder: string;
  pastelBg: string;
  lightBg: string;
  cardBg: string;
  cardHoverBg: string;
  cardActiveBg: string;
  notchBg: string;
  activeShadow: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CARTRIDGE_CONFIG: CartridgeBase[] = [
  {
    id: 0,
    romCode: 'ROM-01',
    themeText: 'text-retro-green',
    accentBorder: 'border-retro-green',
    accentLeftBorder: 'border-l-retro-green',
    pastelBg: 'bg-retro-greenPastel',
    lightBg: 'bg-retro-greenLight',
    cardBg: 'bg-retro-greenLight/45',
    cardHoverBg: 'hover:bg-retro-greenLight/80',
    cardActiveBg: 'bg-retro-greenLight',
    notchBg: 'bg-retro-green',
    activeShadow: 'shadow-[3px_3px_0px_#2E6040]',
    icon: Code2,
  },
  {
    id: 1,
    romCode: 'ROM-02',
    themeText: 'text-retro-cyan',
    accentBorder: 'border-retro-cyan',
    accentLeftBorder: 'border-l-retro-cyan',
    pastelBg: 'bg-retro-cyanPastel',
    lightBg: 'bg-retro-cyanLight',
    cardBg: 'bg-retro-cyanLight/45',
    cardHoverBg: 'hover:bg-retro-cyanLight/80',
    cardActiveBg: 'bg-retro-cyanLight',
    notchBg: 'bg-retro-cyan',
    activeShadow: 'shadow-[3px_3px_0px_#255A78]',
    icon: Server,
  },
  {
    id: 2,
    romCode: 'ROM-03',
    themeText: 'text-retro-yellow',
    accentBorder: 'border-retro-yellow',
    accentLeftBorder: 'border-l-retro-yellow',
    pastelBg: 'bg-retro-yellowPastel',
    lightBg: 'bg-retro-yellowLight',
    cardBg: 'bg-retro-yellowLight/55',
    cardHoverBg: 'hover:bg-retro-yellowLight',
    cardActiveBg: 'bg-retro-yellowLight',
    notchBg: 'bg-retro-yellow',
    activeShadow: 'shadow-[3px_3px_0px_#7D510D]',
    icon: Globe,
  },
  {
    id: 3,
    romCode: 'ROM-04',
    themeText: 'text-retro-red',
    accentBorder: 'border-retro-red',
    accentLeftBorder: 'border-l-retro-red',
    pastelBg: 'bg-retro-redPastel',
    lightBg: 'bg-retro-redLight',
    cardBg: 'bg-retro-redLight/45',
    cardHoverBg: 'hover:bg-retro-redLight/80',
    cardActiveBg: 'bg-retro-redLight',
    notchBg: 'bg-retro-red',
    activeShadow: 'shadow-[3px_3px_0px_#A33829]',
    icon: TrendingUp,
  },
];

export const TechStack: React.FC = () => {
  const { language } = useLanguage();
  const skillCategories = getSkillCategories(language);
  const t = getTranslations(language);

  const [selectedCartridgeIndex, setSelectedCartridgeIndex] = useState<number>(0);
  const [inspectedSkillName, setInspectedSkillName] = useState<string | null>(null);

  const activeCategory = skillCategories[selectedCartridgeIndex] || skillCategories[0];
  const activeCart = CARTRIDGE_CONFIG[selectedCartridgeIndex] || CARTRIDGE_CONFIG[0];

  return (
    <section
      id="skills"
      className="relative min-h-[calc(100vh-56px)] lg:h-[calc(100vh-56px)] lg:max-h-[calc(100vh-56px)] snap-start flex flex-col justify-between py-4 sm:py-6 lg:py-3 border-b-4 border-retro-border bg-retro-bg overflow-visible lg:overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10 flex flex-col justify-between h-full">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 mb-2 sm:mb-2.5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 mb-1.5 bg-retro-yellowLight border-2 border-retro-border text-retro-yellow font-pixel text-[9px] sm:text-[10px] font-bold shadow-[2px_2px_0px_#2C221E]">
              <Sparkles className="w-3 h-3 text-retro-yellow" />
              <span>{t.techStack.stage}</span>
            </div>
            <h2 className="font-pixel text-lg sm:text-2xl text-retro-ink">
              {t.techStack.title}
            </h2>
            <p className="font-arcade text-base sm:text-xl text-retro-inkMuted max-w-2xl leading-tight">
              {t.techStack.subtitle}
            </p>
          </div>

          {/* Quick HUD indicator reflecting active cartridge */}
          <div className={`flex items-center gap-2 px-2.5 py-1 ${activeCart.lightBg} pixel-box font-pixel text-[9px]`}>
            <span className={`w-2 h-2 ${activeCart.pastelBg} border border-retro-border animate-pulse inline-block`} />
            <span className={`font-bold uppercase ${activeCart.themeText}`}>{t.techStack.activeCategories}</span>
          </div>
        </div>

        {/* Distinct Color-Coded Retro ROM Cartridges (Selector Tabs) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 mb-2.5">
          {CARTRIDGE_CONFIG.map((cart, idx) => {
            const isSelected = selectedCartridgeIndex === idx;
            const Icon = cart.icon;
            const cartText = t.techStack.cartridges[idx] || { title: '', subtitle: '' };

            return (
              <button
                key={cart.id}
                type="button"
                onClick={() => {
                  setSelectedCartridgeIndex(idx);
                  setInspectedSkillName(null);
                }}
                className={`group relative text-left transition-all duration-150 focus:outline-none ${
                  isSelected
                    ? 'translate-y-0.5'
                    : 'hover:-translate-y-0.5'
                }`}
                title={`${skillCategories[idx]?.title || ''}`}
              >
                {/* Cartridge Top Notch colored per ROM */}
                <div
                  className={`w-14 mx-auto h-1.5 border-x-2 border-t-2 border-retro-border rounded-t-sm transition-colors ${
                    isSelected ? cart.notchBg : cart.pastelBg
                  }`}
                />

                {/* Cartridge Main Card */}
                <div
                  className={`border-2 transition-all relative overflow-hidden ${
                    isSelected
                      ? `${cart.lightBg} border-retro-border ${cart.activeShadow}`
                      : `bg-retro-panel border-retro-border ${cart.cardHoverBg} hover:shadow-[2px_2px_0px_#2C221E]`
                  }`}
                >
                  {/* Cartridge Color Label Strip */}
                  <div className={`h-1.5 w-full ${cart.pastelBg} border-b-2 border-retro-border`} />

                  <div className="p-2 sm:p-2.5">
                    {/* Top Bar: ROM Code & Status */}
                    <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-retro-border/20 font-pixel text-[8px]">
                      <span className={`font-bold ${cart.themeText}`}>{cart.romCode}</span>
                      {isSelected ? (
                        <span className={`${cart.themeText} font-bold flex items-center gap-1`}>
                          <span className={`w-1.5 h-1.5 ${cart.pastelBg} inline-block border border-retro-border`} />
                          {t.techStack.statusActive}
                        </span>
                      ) : (
                        <span className="text-retro-inkLight group-hover:text-retro-ink">
                          {t.techStack.statusSelect}
                        </span>
                      )}
                    </div>

                    {/* Category Title & Icon */}
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className={`p-1 border border-retro-border transition-colors ${
                          isSelected ? cart.pastelBg : cart.lightBg
                        }`}
                      >
                        <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-retro-ink' : cart.themeText}`} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-pixel text-[9px] sm:text-[10px] font-bold text-retro-ink truncate leading-tight">
                          {cartText.title}
                        </div>
                      </div>
                    </div>

                    {/* Subtitle / Key tech preview */}
                    <div className="font-arcade text-xs sm:text-sm text-retro-inkMuted truncate mt-0.5">
                      {cartText.subtitle}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Console Reader Panel (Adapts its accent strip & cards to active ROM cartridge) */}
        <div className="bg-retro-panel pixel-box relative overflow-visible lg:overflow-hidden flex-1 flex flex-col justify-between">
          {/* Active Cartridge Color Strip along top of console */}
          <div className={`h-2 w-full ${activeCart.pastelBg} border-b-2 border-retro-border transition-colors duration-200`} />

          <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
            {/* Console Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b-2 border-retro-border font-pixel text-[9px] sm:text-[10px]">
              <div className="flex items-center gap-2 text-retro-ink">
                <span className={`p-1 ${activeCart.pastelBg} border border-retro-border transition-colors`}>
                  <HardDrive className="w-3.5 h-3.5 text-retro-ink" />
                </span>
                <span className={`${activeCart.themeText} font-bold`}>{t.techStack.slotTitle}</span>
                <span className="text-retro-ink font-bold uppercase">
                  {activeCategory.title}
                </span>
              </div>

              <div className="flex items-center gap-2 font-pixel text-[8px]">
                <span className={`px-2 py-0.5 ${activeCart.lightBg} border border-retro-border ${activeCart.themeText} font-bold transition-colors`}>
                  {activeCart.romCode} // {activeCategory.skills.length} {t.techStack.techsCount}
                </span>
              </div>
            </div>

            {/* Color-Themed Skill Cards Grid */}
            <div
              className={`grid gap-2.5 sm:gap-3 my-auto ${
                activeCategory.skills.length <= 4
                  ? 'grid-cols-1 md:grid-cols-2'
                  : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {activeCategory.skills.map((skill) => {
                const meta = t.techStack.skillLevels[skill.name] || {
                  tag: language === 'en' ? 'Specialty' : 'Especialidad',
                  level: language === 'en' ? 'Solid' : 'Sólido',
                };
                const isInspected = inspectedSkillName === skill.name;

                return (
                  <div
                    key={skill.name}
                    onClick={() => setInspectedSkillName(isInspected ? null : skill.name)}
                    className={`p-2.5 sm:p-3 border-2 border-retro-border border-l-4 ${activeCart.accentLeftBorder} transition-all cursor-pointer shadow-[3px_3px_0px_#2C221E] flex flex-col justify-between ${
                      isInspected
                        ? `${activeCart.cardActiveBg} ring-2 ring-retro-border -translate-y-0.5`
                        : `${activeCart.cardBg} ${activeCart.cardHoverBg}`
                    }`}
                    title={skill.name}
                  >
                    <div>
                      {/* Card Header: Skill Name & Color-Coded Level Badge */}
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="font-pixel text-[9px] sm:text-[10px] font-bold text-retro-ink flex items-start gap-1.5 min-w-0 flex-1 leading-snug">
                          <span className={`w-2 h-2 ${activeCart.pastelBg} border border-retro-border inline-block shrink-0 mt-0.5`} />
                          <span className="break-words">{skill.name}</span>
                        </div>

                        <span className={`font-pixel text-[7px] sm:text-[8px] ${activeCart.themeText} font-bold uppercase shrink-0 px-1.5 py-0.5 ${activeCart.lightBg} border border-retro-border whitespace-nowrap self-start`}>
                          {meta.level}
                        </span>
                      </div>

                      {/* Focus Description */}
                      <p className="font-arcade text-base sm:text-lg text-retro-inkMuted leading-snug">
                        {skill.focus}
                      </p>
                    </div>

                    {/* Subtle Specialty Tag */}
                    <div className="mt-1.5 pt-1 border-t border-retro-border/15 flex items-center justify-between">
                      <span className={`font-pixel text-[7px] ${activeCart.themeText} font-bold uppercase tracking-wide`}>
                        # {meta.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inspector Footer Bar */}
            <div className="mt-2.5 pt-2 border-t-2 border-retro-border font-arcade text-sm sm:text-base text-retro-inkMuted flex items-center justify-between gap-1.5">
              {inspectedSkillName ? (
                <div className="flex items-center gap-1.5 text-retro-ink min-w-0">
                  <Check className={`w-3.5 h-3.5 ${activeCart.themeText} shrink-0`} />
                  <span className={`font-pixel text-[8px] sm:text-[9px] ${activeCart.themeText} font-bold shrink-0`}>{t.techStack.detailTitle}</span>
                  <span className="font-pixel text-[8px] sm:text-[9px] text-retro-ink font-bold shrink-0">{inspectedSkillName}</span>
                  <span className="text-xs sm:text-sm text-retro-inkMuted truncate">
                    — {activeCategory.skills.find((s) => s.name === inspectedSkillName)?.focus}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-retro-inkLight text-xs sm:text-sm">
                  <Terminal className={`w-3.5 h-3.5 ${activeCart.themeText} shrink-0`} />
                  <span>{t.techStack.inspectorHelp}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
