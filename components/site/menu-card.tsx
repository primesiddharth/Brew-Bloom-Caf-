'use client';

import { motion } from 'framer-motion';
import { Leaf, Flame } from 'lucide-react';
import type { MenuItem } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function MenuCard({
  item,
  index = 0,
}: {
  item: MenuItem;
  index?: number;
}) {
  return (
    <motion.article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-coffee-200/50 bg-cream-50 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400/40 hover:shadow-2xl hover:shadow-coffee-900/10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/40 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          <span
            className={cn(
              'flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur-md',
              item.veg
                ? 'bg-forest-500/90 text-white'
                : 'bg-red-600/90 text-white'
            )}
          >
            {item.veg ? <Leaf className="h-3 w-3" /> : <Flame className="h-3 w-3" />}
            {item.veg ? 'Veg' : 'Non-Veg'}
          </span>
          {item.popular && (
            <span className="rounded-full bg-gold-400/90 px-2.5 py-1 text-[11px] font-semibold text-coffee-950 shadow-sm backdrop-blur-md">
              Popular
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg font-bold leading-tight text-coffee-900">
            {item.name}
          </h3>
          <span className="shrink-0 rounded-full bg-coffee-100 px-3 py-1 text-sm font-bold text-coffee-800">
            &#8377;{item.price}
          </span>
        </div>
        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gold-600">
          {item.category.replace('-', ' ')}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-coffee-700/75">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
