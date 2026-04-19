import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-slate-200 py-16 px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <div className="flex items-center gap-1 group">
              <img 
                src="logo.png" 
                alt="MedOcean Logo" 
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src.endsWith('logo.png')) {
                    target.src = '/logo.png';
                  } else {
                    target.style.display = 'none';
                    target.parentElement?.querySelector('.logo-fallback-footer')?.classList.remove('hidden');
                  }
                }}
              />
              <div className="logo-fallback-footer hidden flex items-center gap-1">
                <span className="text-[22px] font-extrabold tracking-tight text-primary uppercase">
                  Med<span className="text-slate-900 group-hover:text-primary transition-colors">Ocean</span>
                </span>
                <span className="text-[10px] font-bold text-slate-400 ml-2 uppercase tracking-widest hidden sm:inline">Global</span>
              </div>
            </div>
            <p className="text-[14px] text-slate-500 leading-relaxed">
              {t.footer.about}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[12px]">{t.footer.linksTitle}</h4>
            <ul className="space-y-3">
              {[t.nav.treatments, t.nav.about, t.nav.process, t.nav.contact].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] text-slate-500 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[12px]">{t.footer.servicesTitle}</h4>
            <ul className="space-y-3">
              {[t.services.hair.title, t.services.dental.title, t.services.rhino.title, t.services.vip.title].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[14px] text-slate-500 hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-[12px]">{t.footer.newsletterTitle}</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="E-mail" 
                className="bg-secondary border border-slate-200 rounded-[6px] px-3 py-2 text-[14px] flex-grow outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-[6px] font-bold text-[12px]">
                {t.footer.newsletterBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-400 text-[12px]">
            {t.footer.copyright}
          </div>
          <div className="flex gap-8 text-[12px] text-slate-400 font-medium">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.kvkk}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.cookies}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.legal}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
