'use client';

import { useState } from 'react';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import MenuCard from '@/components/site/menu-card';
import { menuItems, menuCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

const bakeryCatIds = ['pastries', 'cakes', 'desserts'];

export default function BakeryPage() {
  const [active, setActive] = useState<string>('all');
  const cats = menuCategories.filter((c) => bakeryCatIds.includes(c.id));
  const filtered = menuItems.filter(
    (i) => bakeryCatIds.includes(i.category) && (active === 'all' || i.category === active)
  );

  return (
    <>
      <PageHero
        eyebrow="Bakery & Desserts"
        title="Baked Fresh Every Morning"
        description="Buttery croissants, layered cakes, and decadent desserts, all made from scratch in our bakery kitchen."
        image="https://images.pexels.com/photos/31228825/pexels-photo-31228825.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Bakery"
      />

      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <Reveal>
            <div className="mb-10 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActive('all')}
                className={cn(
                  'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                  active === 'all'
                    ? 'bg-coffee-800 text-cream-50 shadow-md'
                    : 'bg-white text-coffee-700 hover:bg-coffee-100'
                )}
              >
                All Bakery
              </button>
              {cats.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={cn(
                    'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                    active === c.id
                      ? 'bg-coffee-800 text-cream-50 shadow-md'
                      : 'bg-white text-coffee-700 hover:bg-coffee-100'
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Bakery feature */}
      <section className="bg-gradient-to-b from-cream-100 to-coffee-50 py-20">
        <div className="container-cafe grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.pexels.com/photos/35095957/pexels-photo-35095957.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Fresh croissants in bakery"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
              <span className="h-px w-8 bg-current opacity-50" />
              Our Bakery
            </span>
            <h2 className="font-serif text-3xl font-bold text-coffee-900 sm:text-4xl">
              The Art of Viennoiserie
            </h2>
            <p className="mt-6 text-base leading-relaxed text-coffee-700/85">
              Our bakers arrive before sunrise to laminate, shape, and bake our
              daily selection of croissants, pain au chocolat, and seasonal
              pastries. We use French butter, stone-milled flour, and a 72-hour
              cold fermentation for the flakiest, most flavourful layers in
              Hyderabad.
            </p>
            <p className="mt-4 text-base leading-relaxed text-coffee-700/85">
              Our cakes are layered and decorated by hand, and our desserts change
              with the seasons, so there is always something new to discover.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
