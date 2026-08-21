import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import SectionHeading from '@/components/site/section-heading';
import AnimatedCounter from '@/components/site/animated-counter';
import { stats, team, cafeInfo } from '@/lib/data';
import { Coffee, Heart, Leaf, Award, Sparkles, MapPin } from 'lucide-react';

export const metadata = {
  title: 'About Us',
  description:
    'The story of Brew & Bloom Cafe, a premium artisan cafe in Banjara Hills, Hyderabad founded on a love for single-origin coffee and warm hospitality.',
};

const values = [
  { icon: Coffee, title: 'Craft Over Speed', text: 'We pull every shot to order and bake every pastry from scratch, because craft cannot be rushed.' },
  { icon: Leaf, title: 'Locally Sourced', text: 'Our beans come from Araku Valley and Chikmagalur, our produce from Telangana farms, our bread from our own oven.' },
  { icon: Heart, title: 'Community First', text: 'We host open mics, support local artists, and remember your name. A cafe is only as good as its community.' },
  { icon: Award, title: 'Relentless Quality', text: 'From bean to plate, we hold ourselves to standards we would demand as customers ourselves.' },
];

const timeline = [
  { year: '2019', title: 'The First Bloom', text: 'Priya and Arjun opened a tiny 12-seat coffee bar on Lakeside Avenue with one espresso machine.' },
  { year: '2021', title: 'The Garden Lounge', text: 'We expanded into the adjoining courtyard, adding our garden seating and live music stage.' },
  { year: '2023', title: 'Award-Winning Coffee', text: 'Priya was named a finalist at the India Latte Art Championship two years running.' },
  { year: '2026', title: 'A Hyderabad Institution', text: 'Today we serve over 450 cups daily and host the citys most loved weekend brunch.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Where Coffee Meets Community"
        description="Born from a love for single-origin coffee and a desire to bring world-class cafe culture home to Hyderabad."
        image="https://images.pexels.com/photos/2079452/pexels-photo-2079452.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="About"
      />

      {/* Story */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.pexels.com/photos/11696469/pexels-photo-11696469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                  alt="Cafe interior"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-coffee-900 p-6 text-cream-50 shadow-xl sm:block">
                <p className="font-serif text-3xl font-bold text-gradient-gold">
                  <AnimatedCounter value={7} suffix=" yrs" />
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-cream-200/70">
                  Serving Hyderabad
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-gold-600">
              <span className="h-px w-8 bg-current opacity-50" />
              Since {cafeInfo.established}
            </span>
            <h2 className="font-serif text-3xl font-bold text-coffee-900 sm:text-4xl">
              A Cafe Built on Passion
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-coffee-700/85">
              <p>
                Brew &amp; Bloom Cafe began as a simple dream: to bring the warmth of
                a neighbourhood coffee house together with the precision of
                world-class specialty coffee. Co-founders Priya Sharma and Arjun
                Nair met over a shared obsession with single-origin beans and a
                belief that a great cafe is more than just a place to drink
                coffee.
              </p>
              <p>
                In {cafeInfo.established}, they opened a tiny 12-seat bar on
                Lakeside Avenue in Banjara Hills. Today, Brew &amp; Bloom is a
                Hyderabad institution, known for award-winning baristas, a
                scratch kitchen, and a garden lounge that hosts the citys most
                intimate live music nights.
              </p>
              <p>
                Every cup we pour and every plate we serve carries the same
                promise: craft you can taste, served with genuine warmth.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-gradient-to-b from-coffee-50 to-cream-100">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Values"
            description="The principles that guide every cup, every plate, and every interaction."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-coffee-200/50 bg-white p-7 text-center shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-coffee-700 to-coffee-900 text-gold-300 transition-transform duration-500 group-hover:scale-110">
                    <v.icon className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-coffee-900">
                    {v.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-coffee-700/75">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Our Journey"
            title="From Bean to Bloom"
          />
          <div className="mx-auto mt-14 max-w-3xl">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 0.1}>
                <div className="relative flex gap-6 pb-10 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600 font-serif text-sm font-bold text-coffee-950 shadow-lg">
                      {item.year}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="mt-2 w-px flex-1 bg-coffee-200" />
                    )}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-serif text-xl font-bold text-coffee-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-coffee-700/80">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-coffee-950 py-16">
        <div className="container-cafe">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="font-serif text-4xl font-bold text-gradient-gold sm:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.value >= 1000 ? '+' : ''} />
                  </div>
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-cream-200/60">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Meet the Team"
            title="The Hands Behind the Bloom"
            description="Our co-founders bring world-class training home to Hyderabad."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.15}>
                <div className="group overflow-hidden rounded-3xl border border-coffee-200/50 bg-white shadow-sm transition-all duration-500 hover:shadow-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-top object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-serif text-2xl font-bold text-cream-50">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-gold-300">{member.role}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-coffee-700/80">
                      {member.bio}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.specialties.map((sp) => (
                        <span key={sp} className="rounded-full bg-coffee-100 px-3 py-1 text-xs font-medium text-coffee-800">
                          {sp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-gradient-to-br from-forest-900 to-coffee-950 py-16">
        <div className="container-cafe text-center">
          <Reveal>
            <Sparkles className="mx-auto h-8 w-8 text-gold-400" />
            <h2 className="mt-4 font-serif text-3xl font-bold text-cream-50 sm:text-4xl">
              Come Say Hello
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-cream-100/80">
              {cafeInfo.address}
            </p>
            <p className="mt-2 flex items-center justify-center gap-2 text-cream-100/80">
              <MapPin className="h-4 w-4 text-gold-400" />
              Banjara Hills, Hyderabad
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
