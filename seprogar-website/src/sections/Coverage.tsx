import { motion } from 'framer-motion';
import { MapPin, Navigation, Phone } from 'lucide-react';
import { useSiteContent } from '../contexts/SiteContentContext';
import { whatsappLink } from '../lib/fallbackContent';

export const Coverage = () => {
  const { content } = useSiteContent();
  const coverage = content.coverage;

  return (
    <section id="zonas" className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-surface/60" />
      <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#F37021]/12 blur-3xl pointer-events-none" />
      <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-[#0F4C81]/14 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 mesh-grid opacity-15 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-[2rem] border border-theme bg-gradient-to-br from-[#000336] via-[#0B1F4A] to-[#0F4C81] p-7 md:p-10 text-white shadow-[0_28px_60px_-32px_rgba(0,3,54,0.7)]"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#F37021]/25 blur-2xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_45%)]" />
            <div className="relative">
              <div className="inline-flex items-center justify-center bg-gradient-to-r from-[#F37021] to-[#FF9E5E] text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-5 shadow-brand">
                <Navigation className="w-4 h-4 mr-2" />
                {coverage.eyebrow}
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold mb-5 leading-tight">
                {coverage.headline}{' '}
                {coverage.highlight ? <span className="text-[#FF9E5E]">{coverage.highlight}</span> : null}
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-[#F37021] to-[#FF9E5E] rounded-full mb-5" />
              <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                {coverage.subheadline}
              </p>
              <a
                href={whatsappLink(content.settings.whatsapp, coverage.cta_message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F37021] to-[#FF9E5E] px-6 py-3.5 font-semibold text-white shadow-brand hover:brightness-105 transition"
              >
                <Phone className="h-4 w-4" />
                {coverage.cta_label}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-[2rem] border border-theme bg-surface p-6 md:p-8 shadow-[0_22px_50px_-30px_rgba(15,23,42,0.5)]"
          >
            <div className="mb-6 flex items-center gap-2 text-foreground">
              <MapPin className="h-5 w-5 text-[#F37021]" />
              <h3 className="font-display text-lg font-bold">Principales áreas</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coverage.zones.map((zone, index) => (
                <motion.li
                  key={`${zone}-${index}`}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex items-center gap-3 rounded-2xl border border-theme bg-surface-elevated px-4 py-3.5 transition duration-300 hover:border-[#F37021]/35 hover:bg-[#F37021]/[0.04]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#000336] text-[10px] font-bold text-[#FF9E5E] transition group-hover:bg-gradient-to-br group-hover:from-[#F37021] group-hover:to-[#FF9E5E] group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-foreground">{zone}</span>
                </motion.li>
              ))}
            </ul>
            {coverage.note ? (
              <p className="mt-6 text-xs text-muted leading-relaxed border-t border-theme pt-4">
                {coverage.note}
              </p>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
