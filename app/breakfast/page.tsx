'use client';

import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import MenuCard from '@/components/site/menu-card';
import SectionHeading from '@/components/site/section-heading';
import { menuItems } from '@/lib/data';

const breakfastItems = menuItems.filter((i) => i.category === 'breakfast');
const brunchItems = menuItems.filter((i) =>
  ['sandwiches', 'salads'].includes(i.category)
);

export default function BreakfastPage() {
  return (
    <>
      <PageHero
        eyebrow="All-Day Breakfast"
        title="Breakfast, Anytime"
        description="From masala dosa to shakshuka, our all-day breakfast menu brings together South Indian classics and global favourites."
        image="https://images.pexels.com/photos/20282357/pexels-photo-20282357.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Breakfast"
      />

      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Breakfast Classics"
            title="South Indian & Global Plates"
            description="Served from opening until closing, every single day."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {breakfastItems.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-gradient-to-b from-coffee-50 to-cream-100">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Brunch Favourites"
            title="Perfect Pairings"
            description="Hearty sandwiches and fresh salads to round out your morning."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {brunchItems.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Weekend brunch banner */}
      <section className="bg-coffee-950 py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/9619560/pexels-photo-9619560.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-950 via-coffee-950/80 to-transparent" />
        </div>
        <div className="container-cafe relative z-10">
          <Reveal>
            <div className="max-w-xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 backdrop-blur-md">
                Every Weekend
              </span>
              <h2 className="font-serif text-3xl font-bold text-cream-50 sm:text-4xl">
                Weekend Brunch Buffet
              </h2>
              <p className="mt-4 text-lg text-cream-100/80">
                Live dosa and omelette stations, fresh bakery, bottomless filter
                coffee, and our full breakfast spread. Saturdays and Sundays,
                9 AM to 1 PM.
              </p>
              <p className="mt-4 font-serif text-2xl font-bold text-gradient-gold">
                Rs. 1,200 per person
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
