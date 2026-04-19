import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[768px] pt-20 pb-20 px-16 overflow-hidden flex items-center bg-secondary">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-lg mb-6 font-bold text-xs uppercase tracking-wider">
            {t.hero.badge}
          </div>

          <h1 className="text-[48px] font-extrabold leading-[1.1] mb-6 text-slate-900 tracking-[-1px]">
            {t.hero.titlePre}<br />
            {t.hero.titlePost}
          </h1>
          
          <p className="text-[18px] text-slate-500 mb-8 leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
            <button className="w-full sm:w-auto bg-primary text-white px-8 py-3.5 rounded-[6px] font-bold text-[14px] hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              {t.hero.ctaPrimary}
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-3.5 rounded-[6px] font-bold text-[14px] hover:bg-slate-50 transition-colors">
              {t.hero.ctaSecondary}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-12 gap-y-6 pt-10 border-t border-slate-200">
            <div className="flex items-center gap-3 group">
              <div className="w-1.5 h-8 bg-primary rounded-full group-hover:scale-y-110 transition-transform"></div>
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-slate-900 leading-tight">25+</span>
                <span className="text-[12px] text-slate-400 font-bold uppercase tracking-[0.5px]">{t.hero.stat1}</span>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="w-1.5 h-8 bg-primary/40 rounded-full group-hover:scale-y-110 transition-transform"></div>
              <div className="flex flex-col">
                <span className="text-[20px] font-bold text-slate-900 leading-tight">Elite</span>
                <span className="text-[12px] text-slate-400 font-bold uppercase tracking-[0.5px]">{t.hero.stat2}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/3] bg-slate-200 rounded-[24px] overflow-hidden relative border border-slate-200 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury Clinic"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            
            <div className="absolute bottom-6 right-6 bg-white p-4 rounded-[12px] shadow-lg flex items-center gap-3 border border-slate-100 animate-bounce-slow">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[12px] font-bold text-slate-900">{t.hero.activeConsultants}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
