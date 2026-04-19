import { motion } from 'motion/react';
import { Scissors, Smile, Zap, Sparkles, UserRound, Car, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.hair.title,
      description: t.services.hair.desc,
      icon: Scissors,
    },
    {
      title: t.services.dental.title,
      description: t.services.dental.desc,
      icon: Smile,
    },
    {
      title: t.services.rhino.title,
      description: t.services.rhino.desc,
      icon: Sparkles,
    },
    {
      title: t.services.vip.title,
      description: t.services.vip.desc,
      icon: Car,
    }
  ];

  return (
    <section id="services" className="py-24 px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900">
            {t.services.title}
          </h2>
          <p className="text-slate-500 text-lg">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-[16px] border border-slate-200 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-lg transition-all group"
            >
              <div className="w-10 h-10 bg-cyan-50 rounded-[10px] mb-4 flex items-center justify-center text-primary">
                <service.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-[16px] font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-[13px] text-slate-500 leading-[1.4] mb-4">
                {service.description}
              </p>
              
              <button className="text-[12px] font-bold text-primary uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                {t.services.action} <ArrowRight className="w-3 h-3" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
