"use client";

import Link from "next/link";
import {
  Coffee,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Send,
  ArrowUpRight,
} from "lucide-react";
import { cafeInfo } from "@/lib/data";
import { navLinks } from "@/lib/nav";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-coffee-950 text-cream-100">
      <div className="absolute inset-0 bg-grain opacity-[0.04]" />
      <div className="absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="container-cafe relative z-10 mt-10 py-16 md:py-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative h-10 w-10 shrink-0">
                <Image
                  src="/images/logo.jpg"
                  alt="Brew & Bloom"
                  fill
                  priority
                  className="object-contain rounded-xl"
                />
              </div>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-bold text-cream-50">
                  Brew &amp; Bloom
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-400">
                  Cafe
                </span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-cream-200/70">
              A premium artisan cafe in the heart of Banjara Hills, Hyderabad.
              Single-origin coffee, fresh bakery, and warm hospitality since{" "}
              {cafeInfo.established}.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  icon: Instagram,
                  href: cafeInfo.social.instagram,
                  label: "Instagram",
                },
                {
                  icon: Facebook,
                  href: cafeInfo.social.facebook,
                  label: "Facebook",
                },
                {
                  icon: Twitter,
                  href: cafeInfo.social.twitter,
                  label: "Twitter",
                },
                {
                  icon: Youtube,
                  href: cafeInfo.social.youtube,
                  label: "YouTube",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream-200/15 bg-coffee-800/50 text-cream-200/80 transition-all duration-300 hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-300 hover:-translate-y-0.5"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-cream-50">
              Explore
            </h3>
            <ul className="mt-5 grid w-fit grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-200/70 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-base font-semibold text-cream-50">
              Visit Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-cream-200/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{cafeInfo.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`tel:${cafeInfo.phone}`}
                  className="hover:text-gold-300"
                >
                  {cafeInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a
                  href={`mailto:${cafeInfo.email}`}
                  className="hover:text-gold-300"
                >
                  {cafeInfo.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-base font-semibold text-cream-50">
              Stay in Bloom
            </h3>
            <p className="mt-5 text-sm text-cream-200/70">
              Subscribe for seasonal menus, event invites, and a free pastry on
              your birthday.
            </p>
            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Your email"
                aria-label="Email address"
                className="min-w-0 flex-1 rounded-full border border-cream-200/15 bg-coffee-800/50 px-4 py-2.5 text-sm text-cream-50 placeholder:text-cream-200/40 focus:border-gold-400/60 focus:outline-none focus:ring-1 focus:ring-gold-400/40"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-gold-400 to-gold-600 text-coffee-950 transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream-200/10 pt-8 text-center text-xs text-cream-200/50 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {cafeInfo.name}. Crafted with love
            in Hyderabad.
          </p>
          <p className="flex items-center gap-1.5">
            <Coffee className="h-3.5 w-3.5 text-gold-400" />
            Where every cup blooms
          </p>
          {/* Credit */}
          <p className="flex flex-wrap font-body text-xs text-cream-200/50 items-center justify-center gap-1.5 lg:justify-start">
            <span>Made with</span>
            <span className="animate-pulse text-red-500">❤</span>
            <span>by</span>
            <a
              href="https://creyotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-medium hover:underline  transition-colors duration-300 hover:text-amber-400"
            >
              Creyotech IT Services
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
