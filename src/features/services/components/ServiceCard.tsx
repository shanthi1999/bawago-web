import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { paths } from '@/shared/config';
import { fadeUp } from '@/shared/lib';
import type { ServiceConfig } from '../types/service.types';

interface ServiceCardProps {
  service: ServiceConfig;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = service.icon;
  return (
    <motion.div variants={fadeUp} className="h-full">
      <Link
        to={service.href ?? paths.service(service.slug)}
        className="group relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl"
      >
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent" />
        <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-accent-500 group-hover:text-white">
          <ArrowUpRight className="h-5 w-5" aria-hidden />
        </span>
        <div className="relative p-6 text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <h3 className="mt-4 text-xl font-semibold">{service.name}</h3>
          <p className="mt-1 text-sm text-white/75">{service.tagline}</p>
        </div>
      </Link>
    </motion.div>
  );
};
