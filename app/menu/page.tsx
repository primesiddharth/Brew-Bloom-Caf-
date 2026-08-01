'use client';

import { useState } from 'react';
import { Filter } from 'lucide-react';
import PageHero from '@/components/site/page-hero';
import SectionHeading from '@/components/site/section-heading';
import MenuCard from '@/components/site/menu-card';
import Reveal from '@/components/site/reveal';
import { menuItems, menuCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function MenuPage() {
  const [active, setActive] = useState<string>('all');
  const [vegOnly, setVegOnly] = useState(false);

  const filtered = menuItems.filter((item) => {
    const catMatch = active === 'all' || item.category === active;
    const vegMatch = !vegOnly || item.veg;
    return catMatch && vegMatch;
  });

  const coffeeCats = menuCategories.filter((c) => c.type === 'coffee');
  const foodCats = menuCategories.filter((c) => c.type === 'food');

  const filterChips = (cats: typeof menuCategories) =>
    cats.map((c) => (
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
    ));

  return (
    <>
      <PageHero
        eyebrow="Our Menu"
        title="A Menu Crafted With Care"
        description="Single-origin coffee, scratch-made bakery, all-day breakfast, and seasonal plates. Every item made fresh to order."
        image="https://images.pexels.com/photos/4551158/pexels-photo-4551158.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Menu"
      />

      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          {/* Controls */}
          <Reveal>
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActive('all')}
                  className={cn(
                    'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                    active === 'all'
                      ? 'bg-coffee-800 text-cream-50 shadow-md'
                      : 'bg-white text-coffee-700 hover:bg-coffee-100'
                  )}
                >
                  All Items
                </button>
                {filterChips(coffeeCats)}
                {filterChips(foodCats)}
              </div>
              <button
                onClick={() => setVegOnly((v) => !v)}
                className={cn(
                  'flex items-center gap-2 self-start rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300',
                  vegOnly
                    ? 'border-forest-500 bg-forest-500/10 text-forest-700'
                    : 'border-coffee-200 bg-white text-coffee-700 hover:border-forest-400'
                )}
              >
                <Filter className="h-4 w-4" />
                Veg Only
              </button>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="py-20 text-center text-coffee-600">
              No items match this filter. Try another category.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, i) => (
                <MenuCard key={item.id} item={item} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
