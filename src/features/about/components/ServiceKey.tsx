import { motion } from 'framer-motion';
import type { ServiceConfig } from '@/features/services';
import { useTranslation } from '@/shared/i18n';
import { fadeUp, inViewProps, stagger } from '@/shared/lib';
import { aboutMessages } from '../i18n';

interface ServiceKeyProps {
  services: readonly ServiceConfig[];
}

/** Colour-coded list of services, doubling as the key for the badges on the map. */
export const ServiceKey = ({ services }: ServiceKeyProps) => {
  const t = useTranslation(aboutMessages).network;

  return (
    <motion.ul
      variants={stagger(0.04)}
      {...inViewProps}
      aria-label={t.servicesLabel}
      className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {services.map((service) => {
        const Icon = service.icon;
        return (
          <motion.li
            key={service.slug}
            variants={fadeUp}
            className="flex flex-col items-center gap-3 rounded-2xl border px-3 py-4 text-center"
            style={{ backgroundColor: `${service.color}10`, borderColor: `${service.color}33` }}
          >
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: service.color }}
            >
              <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
            </span>
            <span className="text-sm font-semibold text-ink">{service.name}</span>
          </motion.li>
        );
      })}
    </motion.ul>
  );
};
