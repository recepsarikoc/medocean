import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.treatments, href: '#services' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.process, href: '#process' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-16 h-[80px] flex items-center',
        scrolled ? 'bg-white shadow-sm border-b border-slate-200' : 'bg-white border-b border-slate-200'
      )}
    >
      <div className="w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-1 group">
          <a href="/" className="flex items-center gap-3">
             <img 
               src="logo.png" 
               alt="MedOcean Logo" 
               className="h-10 w-auto object-contain"
               onError={(e) => {
                 console.log('Logo failed to load at logo.png, trying /logo.png');
                 const target = e.currentTarget;
                 if (target.src.endsWith('logo.png')) {
                   target.src = '/logo.png';
                 } else {
                   target.style.display = 'none';
                   target.parentElement?.querySelector('.logo-fallback')?.classList.remove('hidden');
                 }
               }}
             />
             <div className="logo-fallback hidden flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white relative overflow-hidden transition-transform duration-500 group-hover:rotate-12">
                   <Globe className="w-6 h-6 absolute opacity-20" />
                   <span className="font-black italic text-xl">M</span>
                </div>
                <span className="text-[22px] font-extrabold tracking-tight text-primary uppercase">
                  Med<span className="text-slate-900">Ocean</span>
                </span>
             </div>
          </a>
          <div className="flex flex-col ml-4 border-l border-slate-200 pl-4 hidden lg:flex">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-none">More Than</span>
             <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mt-0.5">Health</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[14px] font-bold text-slate-500 hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
            className="flex items-center gap-2 text-[14px] font-bold text-slate-700 hover:text-primary px-4 py-2 rounded-full transition-all bg-white border border-slate-200 hover:border-primary/30 hover:shadow-sm"
          >
            <Globe className="w-4 h-4 text-primary" />
            <span className="min-w-[40px] text-center">{lang === 'tr' ? 'English' : 'Türkçe'}</span>
          </button>
          <button className="bg-primary text-white px-6 py-2.5 rounded-[6px] text-[14px] font-bold hover:bg-primary/90 transition-all shadow-md shadow-primary/20">
            {t.nav.consultation}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-900"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 p-8 flex flex-col gap-6 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold text-slate-900 text-center"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-4 pt-4 border-t border-slate-100">
               <button 
                onClick={() => {
                  setLang(lang === 'tr' ? 'en' : 'tr');
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-2 text-lg font-bold text-slate-700 py-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all"
              >
                <Globe className="w-6 h-6 text-primary" />
                {lang === 'tr' ? 'English' : 'Türkçe'}
              </button>
              <button className="bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20">
                {t.nav.consultation}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
