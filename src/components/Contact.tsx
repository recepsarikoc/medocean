import { motion } from 'motion/react';
import { Send, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 px-16 bg-white overflow-hidden relative border-t border-slate-200 text-slate-900">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight text-slate-900 tracking-tight">
            {t.contact.title.split(' ').map((word: string, i: number) => (
              <span key={i} className={word === 'Consultant' || word === 'Danışmanımızla' ? 'text-primary italic' : ''}>
                {word}{' '}
              </span>
            ))}
          </h2>
          <p className="text-slate-500 text-lg mb-12 max-w-lg">
            {t.contact.subtitle}
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-cyan-50 rounded-[10px] flex items-center justify-center text-primary transition-colors border border-cyan-100">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">{t.contact.phone}</div>
                <div className="text-[18px] font-bold text-slate-900 leading-none">+90 (532) 320 07 24</div>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-cyan-50 rounded-[10px] flex items-center justify-center text-primary transition-colors border border-cyan-100">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">{t.contact.email}</div>
                <div className="text-[18px] font-bold text-slate-900 leading-none">bilgin@med-ocean.com</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[16px] p-10 border border-slate-200 shadow-xl"
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-8">{t.contact.formTitle}</h3>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wide">{t.contact.nameLabel}</label>
                <input 
                  type="text" 
                  placeholder={t.contact.placeholderName}
                  className="w-full bg-secondary border border-slate-200 rounded-[6px] px-4 py-3 text-[14px] focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wide">{t.contact.emailLabel}</label>
                <input 
                  type="email" 
                  placeholder={t.contact.placeholderEmail}
                  className="w-full bg-secondary border border-slate-200 rounded-[6px] px-4 py-3 text-[14px] focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wide">{t.contact.messageLabel}</label>
              <textarea 
                rows={4}
                placeholder={t.contact.placeholderMessage}
                className="w-full bg-secondary border border-slate-200 rounded-[6px] px-4 py-3 text-[14px] focus:ring-2 focus:ring-primary outline-none transition-all"
              />
            </div>

            <button className="w-full bg-primary text-white py-4 rounded-[6px] font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              {t.contact.submit}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
