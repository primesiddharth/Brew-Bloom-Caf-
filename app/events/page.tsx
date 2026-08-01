import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import SectionHeading from '@/components/site/section-heading';
import { events } from '@/lib/data';
import { Clock, Calendar, ArrowRight, Music, Mic, GraduationCap, Utensils } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Events & Live Music',
  description:
    'Live music nights, open mic, coffee workshops, and weekend brunch at Brew & Bloom Cafe in Banjara Hills, Hyderabad.',
};

const categoryIcon: Record<string, typeof Music> = {
  'Live Music': Music,
  'Open Mic': Mic,
  Workshop: GraduationCap,
  Brunch: Utensils,
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Live Music"
        title="Nights Worth Staying For"
        description="Live music, open mic, coffee workshops, and seasonal specials. There is always something blooming at Brew & Bloom."
        image="https://images.pexels.com/photos/33731266/pexels-photo-33731266.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Events"
      />

      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Upcoming Events"
            title="Mark Your Calendar"
            description="Reserve your spot early, our events tend to fill up fast."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((ev, i) => {
              const Icon = categoryIcon[ev.category] ?? Music;
              return (
                <Reveal key={ev.id} delay={i * 0.08}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-coffee-200/50 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-coffee-900/10">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/70 to-transparent" />
                      <div className="absolute left-4 top-4 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-cream-50/95 text-coffee-900 shadow-lg">
                        <span className="font-serif text-2xl font-bold leading-none">
                          {ev.day}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider">
                          {ev.month}
                        </span>
                      </div>
                      <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-gold-400/90 px-3 py-1 text-[11px] font-semibold text-coffee-950">
                        <Icon className="h-3 w-3" />
                        {ev.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-serif text-lg font-bold leading-tight text-coffee-900">
                        {ev.title}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-gold-600">
                        <Clock className="h-3.5 w-3.5" />
                        {ev.time}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-coffee-700/75">
                        {ev.description}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-coffee-100 pt-4">
                        <span className="font-serif text-base font-bold text-coffee-900">
                          {ev.price}
                        </span>
                        <Link
                          href="/contact"
                          className="flex items-center gap-1 text-xs font-semibold text-coffee-700 transition-colors hover:text-gold-600"
                        >
                          Reserve
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Private events CTA */}
      <section className="bg-coffee-950 py-16 relative overflow-hidden">
        <div className="absolute -top-20 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-cafe relative z-10 text-center">
          <Reveal>
            <Calendar className="mx-auto h-10 w-10 text-gold-400" />
            <h2 className="mt-4 font-serif text-3xl font-bold text-cream-50 sm:text-4xl">
              Host Your Event With Us
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-cream-100/80">
              Our garden lounge and upper mezzanine are available for private
              gatherings of up to 40 guests. Birthdays, corporate meetups, and
              celebrations of all kinds.
            </p>
            <Link href="/contact" className="btn-gold mt-8">
              Enquire About Private Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
