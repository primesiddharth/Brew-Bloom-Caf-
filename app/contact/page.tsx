'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import PageHero from '@/components/site/page-hero';
import Reveal from '@/components/site/reveal';
import SectionHeading from '@/components/site/section-heading';
import { cafeInfo } from '@/lib/data';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactCards = [
    {
      icon: MapPin,
      title: 'Visit Us',
      lines: [cafeInfo.address],
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: [cafeInfo.phoneDisplay],
      href: `tel:${cafeInfo.phone}`,
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: [cafeInfo.email],
      href: `mailto:${cafeInfo.email}`,
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      lines: cafeInfo.hours.map((h) => `${h.day}  ${h.time}`),
    },
  ];

  const socials = [
    { icon: Instagram, href: cafeInfo.social.instagram, label: 'Instagram' },
    { icon: Facebook, href: cafeInfo.social.facebook, label: 'Facebook' },
    { icon: Twitter, href: cafeInfo.social.twitter, label: 'Twitter' },
    { icon: Youtube, href: cafeInfo.social.youtube, label: 'YouTube' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We'd Love to Hear From You"
        description="Reservations, event enquiries, or just a hello. Reach out and we will get back to you within a few hours."
        image="https://images.pexels.com/photos/8974874/pexels-photo-8974874.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
        crumb="Contact"
      />

      {/* Contact info cards */}
      <section className="section-pad bg-cream-50">
        <div className="container-cafe">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="group h-full rounded-3xl border border-coffee-200/50 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-coffee-700 to-coffee-900 text-gold-300 transition-transform duration-500 group-hover:scale-110">
                    <card.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-coffee-900">
                    {card.title}
                  </h3>
                  <div className="mt-3 space-y-1">
                    {card.lines.map((line, li) => (
                      <p
                        key={li}
                        className="text-sm leading-relaxed text-coffee-700/80"
                      >
                        {card.href && li === 0 ? (
                          <a href={card.href} className="hover:text-gold-600">
                            {line}
                          </a>
                        ) : (
                          line
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="bg-gradient-to-b from-coffee-50 to-cream-100 py-20">
        <div className="container-cafe grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <Reveal>
            <div className="rounded-3xl border border-coffee-200/50 bg-white p-8 shadow-sm">
              <SectionHeading
                align="left"
                eyebrow="Reservation Form"
                title="Book Your Table"
                description="Fill in your details and we will confirm your reservation shortly."
              />
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 placeholder:text-coffee-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 placeholder:text-coffee-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@email.com"
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 placeholder:text-coffee-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Guests
                    </label>
                    <select
                      required
                      defaultValue=""
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    >
                      <option value="" disabled>
                        Select guests
                      </option>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                      <option value="9+">9+ guests (private event)</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-coffee-800">
                      Time
                    </label>
                    <input
                      type="time"
                      required
                      className="w-full rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-coffee-800">
                    Special Requests
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any dietary requirements, seating preferences, or occasion details..."
                    className="w-full resize-none rounded-xl border border-coffee-200 bg-cream-50 px-4 py-3 text-sm text-coffee-900 placeholder:text-coffee-400 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  <Calendar className="h-4 w-4" />
                  Confirm Reservation
                </button>

                <AnimatePresence>
                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-3 rounded-xl border border-forest-500/30 bg-forest-500/10 px-4 py-3 text-sm text-forest-700"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      Thank you. Your reservation request has been received. We will
                      call you shortly to confirm.
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </Reveal>

          {/* Map + Socials */}
          <Reveal delay={0.15}>
            <div className="flex h-full flex-col gap-6">
              <div className="overflow-hidden rounded-3xl border border-coffee-200/50 bg-white shadow-sm">
                <div className="aspect-[4/3] w-full bg-coffee-100">
                  <iframe
                    title="Brew & Bloom Cafe location"
                    src="https://www.google.com/maps?q=Banjara+Hills+Hyderabad&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-coffee-900">
                    Find Us
                  </h3>
                  <p className="mt-2 flex items-start gap-2 text-sm text-coffee-700/80">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    {cafeInfo.address}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      cafeInfo.address
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coffee-700 hover:text-gold-600"
                  >
                    Get Directions
                    <Send className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-coffee-200/50 bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-coffee-900">
                  Follow Our Bloom
                </h3>
                <p className="mt-2 text-sm text-coffee-700/80">
                  Tag us and stay in the loop on seasonal menus, events, and specials.
                </p>
                <div className="mt-5 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-coffee-200 bg-cream-50 text-coffee-700 transition-all duration-300 hover:border-gold-400 hover:bg-gold-400/10 hover:text-gold-600 hover:-translate-y-0.5"
                    >
                      <s.icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
