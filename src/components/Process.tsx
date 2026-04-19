import { motion } from 'motion/react';
import { Search, CalendarDays, Plane, HeartPulse } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Process() {
  const { t } = useLanguage();

  const steps = [
    {
      title: t.process.step1.title,
      description: t.process.step1.desc,
      icon: Search
    },
    {
      title: t.process.step2.title,
      description: t.process.step2.desc,
      icon: CalendarDays
    },
    {
      title: t.process.step3.title,
      description: t.process.step3.desc,
      icon: Plane
    },
    {
      title: t.process.step4.title,
      description: t.process.step4.desc,
      icon: HeartPulse
    }
  ];

  return (
    <section id="process" className="py-24 px-16 bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-slate-900">{t.process.title}</h2>
          <p className="text-slate-500 text-lg">{t.process.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-8 bg-white border border-slate-200 rounded-[16px] group hover:border-primary transition-colors flex flex-col shadow-sm"
            >
              <div className="w-12 h-12 bg-cyan-50 rounded-[10px] flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-[18px] mb-4 font-bold text-slate-900">{step.title}</h3>
              <p className="text-[14px] text-slate-500 leading-relaxed flex-grow">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
