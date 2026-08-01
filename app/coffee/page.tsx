'use client';

import { useState } from 'react';
import PageHero from '@/components/site/page-hero';
import SectionHeading from '@/components/site/section-heading';
import MenuCard from '@/components/site/menu-card';
import Reveal from '@/components/site/reveal';
import { menuItems, menuCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

const coffeeCatIds = menuCategories
  .filter((c) => c.type === 'coffee')
  .map((c) => c.id);

export default function CoffeePage() {
  const [active, setActive] = useState<string>('all');
  const filtered = menuItems.filter(
    (i) => coffeeCatIds.includes(i.category) && (active === 'all' || i.category === active)
  );
  const cats = menuCategories.filter((c) => c.type === 'coffee');

  return (
    <>
      <PageHero
        eyebrow="Coffee Collection"
        title="The Art of the Bean"
        description="From single-origin espresso to our signature Bloom Special, every cup is pulled fresh from beans roasted within the week."
        image="https://images.pexels.com/photos/4927237/pexels-photo-4927237.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Coffee"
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
                All Coffee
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

      {/* Coffee process */}
      <section className="section-pad bg-coffee-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-[0.03]" />
        <div className="container-cafe relative z-10">
          <SectionHeading
            light
            eyebrow="From Bean to Cup"
            title="Our Coffee Process"
            description="Every step matters. Here is how we turn raw beans into your perfect cup."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-4">
            {[
              { step: '01', title: 'Sourced', text: 'Single-origin beans from Araku Valley and Chikmagalur estates, hand-picked at peak ripeness.' },
              { step: '02', title: 'Roasted', text: 'Roasted weekly in small batches in our facility, never older than 14 days when served.' },
              { step: '03', title: 'Grinded', text: 'Ground fresh to order on Mahlkonig grinders for maximum flavour and aroma in every cup.' },
              { step: '04', title: 'Brewed', text: 'Pulled by trained baristas on La Marzocco machines, with latte art on every pour.' },
            ].map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/30 bg-coffee-900/50 font-serif text-xl font-bold text-gold-300">
                    {p.step}
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-cream-50">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-200/70">
                    {p.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
