"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coffee,
  Croissant,
  ChefHat,
  Star,
  Quote,
  Calendar,
  ChevronDown,
  ArrowRight,
  Plus,
  Minus,
  Sparkles,
  Leaf,
  Award,
  HeartHandshake,
  Clock,
  MapPin,
  Phone,
  Instagram,
} from "lucide-react";
import {
  cafeInfo,
  menuItems,
  events,
  testimonials,
  faqs,
  team,
  stats,
  galleryImages,
  instagramFeed,
  heroImages,
} from "@/lib/data";
import Reveal from "@/components/site/reveal";
import SectionHeading from "@/components/site/section-heading";
import MenuCard from "@/components/site/menu-card";
import AnimatedCounter from "@/components/site/animated-counter";

const featuredCoffee = menuItems.filter((i) =>
  ["e1", "c1", "l1", "s1", "cd1", "m1"].includes(i.id),
);
const featuredFood = menuItems.filter((i) =>
  ["b1", "sw1", "pastry1", "d1", "ck1", "p1"].includes(i.id),
);

const whyChoose = [
  {
    icon: Coffee,
    title: "Single-Origin Beans",
    text: "Beans roasted weekly from the Araku Valley and Chikmagalur estates, never older than 14 days.",
  },
  {
    icon: ChefHat,
    title: "Scratch Kitchen",
    text: "Every dish, sauce, and pastry is made in-house from locally sourced seasonal produce.",
  },
  {
    icon: Leaf,
    title: "Garden Seating",
    text: "Lakeside outdoor garden lounge with greenery, string lights, and a calm evening breeze.",
  },
  {
    icon: Award,
    title: "Award-Winning Baristas",
    text: "Our team holds multiple India Latte Art and Brewers Cup finalist titles.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    text: "We remember your name, your order, and your favourite corner table every visit.",
  },
  {
    icon: Sparkles,
    title: "Live Music Nights",
    text: "Sufi, acoustic, and open mic sessions every weekend in our intimate performance space.",
  },
];

export default function HomePage() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const t = setInterval(
      () => setHeroIdx((p) => (p + 1) % heroImages.length),
      6000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={heroIdx}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroImages[heroIdx]}
              alt="Brew & Bloom Cafe interior"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-coffee-950/70 via-coffee-950/50 to-coffee-950/80" />
          </motion.div>
        </AnimatePresence>

        <div className="container-cafe relative z-10 pt-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Banjara Hills, Hyderabad
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-serif text-5xl font-bold leading-[1.05] text-cream-50 text-shadow-lg sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            Brew &amp; Bloom
            <span className="mt-2 block text-gradient-gold">Cafe</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream-100/80 text-shadow-sm sm:text-xl"
          >
            Where every cup blooms. A premium artisan cafe serving single-origin
            coffee, fresh bakery, and all-day breakfast in the heart of Banjara
            Hills.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/menu" className="btn-gold w-full sm:w-auto">
              Explore the Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline-gold w-full sm:w-auto">
              Reserve a Table
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-20 flex items-center justify-center gap-2 text-cream-100/60"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
            <span className="text-xs uppercase tracking-[0.2em]">
              Scroll to explore
            </span>
          </motion.div>
        </div>

        {/* Hero dots */}
        <div className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setHeroIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === heroIdx ? "w-8 bg-gold-400" : "w-2 bg-cream-100/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Featured Coffee Collection */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Featured Coffee Collection"
            title="Crafted One Cup at a Time"
            description="From our signature Bloom Special to classic single-origin espresso, every cup is pulled fresh to order by our award-winning baristas."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCoffee.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/coffee" className="btn-forest">
              View Full Coffee Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Signature Food & Bakery */}
      <section className="section-pad bg-gradient-to-b from-coffee-50 to-cream-100">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Signature Food & Bakery"
            title="Fresh From Our Kitchen"
            description="All-day breakfast, wood-fired pizza, buttery croissants, and decadent cakes baked in-house every morning."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredFood.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/menu" className="btn-forest">
              Explore Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. Why Choose Brew & Bloom */}
      <section className="section-pad bg-coffee-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-[0.03]" />
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-forest-500/10 blur-3xl" />
        <div className="container-cafe relative z-10">
          <SectionHeading
            light
            eyebrow="Why Choose Brew & Bloom"
            title="A Cafe Experience Like No Other"
            description="We obsess over the details so you can relax, unwind, and savour every moment."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-cream-200/10 bg-coffee-900/40 p-7 backdrop-blur-sm transition-all duration-500 hover:border-gold-400/30 hover:bg-coffee-900/60 hover:-translate-y-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400/20 to-gold-600/10 text-gold-300 transition-transform duration-500 group-hover:scale-110">
                    <f.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-cream-50">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-200/70">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="font-serif text-4xl font-bold text-gradient-gold sm:text-5xl">
                    <AnimatedCounter
                      value={s.value}
                      suffix={s.value >= 1000 ? "+" : ""}
                    />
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

      {/* 5. Chef & Barista Introduction */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Meet the Team"
            title="The Hands Behind the Bloom"
            description="Our co-founders bring world-class training home to Hyderabad with a deep love for craft and community."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.15}>
                <div className="group overflow-hidden rounded-3xl border border-coffee-200/50 bg-white shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-coffee-900/10">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-serif text-2xl font-bold text-cream-50">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-gold-300">
                        {member.role}
                      </p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-relaxed text-coffee-700/80">
                      {member.bio}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.specialties.map((sp) => (
                        <span
                          key={sp}
                          className="rounded-full bg-coffee-100 px-3 py-1 text-xs font-medium text-coffee-800"
                        >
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

      {/* 6. Today's Special Offers */}
      <section className="section-pad bg-gradient-to-br from-forest-900 via-coffee-950 to-coffee-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-[0.03]" />
        <div className="container-cafe relative z-10">
          <SectionHeading
            light
            eyebrow="Today's Special Offers"
            title="Seasonal Treats & Happy Hours"
            description="Limited-time indulgences crafted for the season. Available today only."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "Happy Hour",
                title: "Buy 1 Get 1 Coffee",
                time: "4 PM – 6 PM, Weekdays",
                desc: "Any signature or classic coffee, on the house. Because afternoons deserve a second cup.",
                icon: Coffee,
              },
              {
                tag: "Monsoon Special",
                title: "Filter Kaapi + Pakora",
                time: "All day, while it rains",
                desc: "Authentic South Indian filter coffee paired with hot onion pakoras. The Hyderabad monsoon essential.",
                icon: Sparkles,
              },
              {
                tag: "Bakery Deal",
                title: "Croissant + Latte",
                time: "Before 11 AM",
                desc: "A warm almond butter croissant with any latte. The perfect start to your morning, for Rs. 299.",
                icon: Croissant,
              },
            ].map((offer, i) => (
              <Reveal key={offer.title} delay={i * 0.1}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-gold-400/20 bg-coffee-900/50 p-7 backdrop-blur-sm transition-all duration-500 hover:border-gold-400/40 hover:-translate-y-1.5">
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-80" />
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
                    <offer.icon className="h-3.5 w-3.5" />
                    {offer.tag}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-bold text-cream-50">
                    {offer.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-gold-400">
                    <Clock className="h-3.5 w-3.5" />
                    {offer.time}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-cream-200/70">
                    {offer.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Cozy Cafe Gallery */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Cozy Cafe Gallery"
            title="A Glimpse Inside"
            description="Warm interiors, garden seating, and the little details that make Brew & Bloom feel like home."
          />
          <div className="mt-14 grid grid-flow-dense auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4">
            {galleryImages.slice(0, 11).map((img, i) => (
              <Reveal
                key={i}
                delay={i * 0.06}
                className={`h-full min-h-0 ${
                  img.span ? "col-span-2 row-span-2" : "col-span-1 row-span-1"
                }`}
              >
                <div className="group relative h-full min-h-0 w-full overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt || "Gallery image"}
                    loading={i < 4 ? "eager" : "lazy"}
                    className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-coffee-950/0 transition-colors duration-500 group-hover:bg-coffee-950/30" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/gallery" className="btn-forest">
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8. Customer Testimonials */}
      <section className="section-pad bg-gradient-to-b from-cream-100 to-coffee-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Customer Testimonials"
            title="Loved Across Hyderabad"
            description="Over 18,000 happy customers and counting. Here is what a few of them have to say."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <div className="relative h-full rounded-3xl border border-coffee-200/50 bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                  <Quote className="absolute right-6 top-6 h-10 w-10 text-coffee-100" />
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="h-4 w-4 fill-gold-400 text-gold-400"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-coffee-800/85">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-gold-400/30"
                    />
                    <div>
                      <p className="font-serif text-base font-semibold text-coffee-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-coffee-600">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Upcoming Events & Live Music */}
      <section className="section-pad bg-coffee-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-grain opacity-[0.03]" />
        <div className="container-cafe relative z-10">
          <SectionHeading
            light
            eyebrow="Upcoming Events & Live Music"
            title="Nights Worth Staying For"
            description="Live music, open mic, coffee workshops, and weekend brunch. There is always something blooming at Brew & Bloom."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {events.slice(0, 3).map((ev, i) => (
              <Reveal key={ev.id} delay={i * 0.1}>
                <div className="group h-full overflow-hidden rounded-3xl border border-cream-200/10 bg-coffee-900/40 transition-all duration-500 hover:border-gold-400/30 hover:-translate-y-1">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/80 to-transparent" />
                    <div className="absolute left-4 top-4 flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-cream-50/95 text-coffee-900 shadow-lg">
                      <span className="font-serif text-2xl font-bold leading-none">
                        {ev.day}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider">
                        {ev.month}
                      </span>
                    </div>
                    <span className="absolute bottom-4 right-4 rounded-full bg-gold-400/90 px-3 py-1 text-[11px] font-semibold text-coffee-950">
                      {ev.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-bold leading-tight text-cream-50">
                      {ev.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-gold-400">
                      <Clock className="h-3.5 w-3.5" />
                      {ev.time}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-cream-200/70 line-clamp-2">
                      {ev.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm font-semibold text-gold-300">
                        {ev.price}
                      </span>
                      <Link
                        href="/events"
                        className="flex items-center gap-1 text-xs font-semibold text-cream-200/70 transition-colors hover:text-gold-300"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link href="/events" className="btn-gold">
              See All Events
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 10. Instagram Style Photo Feed */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Instagram Style Feed"
            title="Follow Our Daily Bloom"
            description="Tag us @brewandbloomcafe and your photo might just appear on our wall."
          />
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {instagramFeed.map((src, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <a
                  href={cafeInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square overflow-hidden rounded-2xl block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt="Instagram post"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-coffee-950/0 transition-colors duration-300 group-hover:bg-coffee-950/50">
                    <Instagram className="h-6 w-6 text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ Section */}
      <section className="section-pad bg-gradient-to-b from-cream-100 to-cream-50">
        <div className="container-cafe">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Good to Know"
            description="Everything you might want to ask before your visit."
          />
          <div className="mx-auto mt-14 max-w-3xl space-y-4">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="overflow-hidden rounded-2xl border border-coffee-200/50 bg-white shadow-sm">
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="font-serif text-base font-semibold text-coffee-900 sm:text-lg">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-coffee-100 text-coffee-700 transition-colors">
                        {open ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <p className="px-6 pb-5 text-sm leading-relaxed text-coffee-700/80">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Contact CTA */}
      <section className="section-pad bg-coffee-950 relative overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.pexels.com/photos/2221925/pexels-photo-2221925.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-coffee-950 via-coffee-950/85 to-coffee-950/60" />
        </div>
        <div className="container-cafe relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300 backdrop-blur-md">
                <Calendar className="h-3.5 w-3.5" />
                Reservations Open
              </span>
              <h2 className="font-serif text-4xl font-bold text-cream-50 sm:text-5xl">
                Your Table is Waiting
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-cream-100/80">
                Book a table for brunch, dinner, or a quiet coffee break.
                Walk-ins are welcome, but weekends fill fast.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/contact" className="btn-gold w-full sm:w-auto">
                  Reserve a Table
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${cafeInfo.phone}`}
                  className="btn-outline-gold w-full sm:w-auto"
                >
                  <Phone className="h-4 w-4" />
                  {cafeInfo.phoneDisplay}
                </a>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-cream-200/60">
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-400" />
                  Banjara Hills, Hyderabad
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gold-400" />
                  Open 8 AM – Late
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
