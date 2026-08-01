'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  crumb: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumb,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[60vh] items-end overflow-hidden pt-24">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/90 via-coffee-950/60 to-coffee-950/40" />
      </motion.div>

      <div className="container-cafe relative z-10 pb-14">
        <motion.nav
          className="mb-4 flex items-center gap-2 text-xs text-cream-200/70"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Link href="/" className="hover:text-gold-300">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gold-300">{crumb}</span>
        </motion.nav>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 backdrop-blur-md">
            {eyebrow}
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-cream-50 sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-100/80">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
