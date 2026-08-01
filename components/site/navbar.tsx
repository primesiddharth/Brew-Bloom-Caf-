'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Menu as MenuIcon, X, Phone } from 'lucide-react';
import { navLinks } from '@/lib/nav';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isHome = pathname === '/';
  const solid = scrolled || !isHome;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          solid
            ? 'bg-cream-50/85 backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] py-3'
            : 'bg-transparent py-5'
        )}
      >
        <nav className="container-cafe flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2.5">
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500',
                solid
                  ? 'border-coffee-700/30 bg-coffee-700 text-cream-50'
                  : 'border-white/30 bg-white/10 text-cream-50 backdrop-blur-md'
              )}
            >
              <Coffee className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  'font-serif text-lg font-bold tracking-tight transition-colors duration-500',
                  solid ? 'text-coffee-900' : 'text-cream-50'
                )}
              >
                Brew &amp; Bloom
              </span>
              <span
                className={cn(
                  'text-[10px] font-medium uppercase tracking-[0.3em] transition-colors duration-500',
                  solid ? 'text-gold-600' : 'text-gold-300'
                )}
              >
                Cafe
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300',
                      active
                        ? solid
                          ? 'text-coffee-900'
                          : 'text-cream-50'
                        : solid
                        ? 'text-coffee-700/70 hover:text-coffee-900'
                        : 'text-cream-100/80 hover:text-cream-50'
                    )}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className={cn(
                          'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full',
                          solid ? 'bg-gold-500' : 'bg-gold-300'
                        )}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className={cn(
                'hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex',
                solid
                  ? 'bg-gradient-to-r from-coffee-700 to-coffee-900 text-cream-50 shadow-lg shadow-coffee-800/20'
                  : 'bg-gradient-to-r from-gold-400 to-gold-600 text-coffee-950 shadow-lg shadow-gold-600/30'
              )}
            >
              <Phone className="h-4 w-4" />
              Reserve a Table
            </Link>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden',
                solid
                  ? 'bg-coffee-700/10 text-coffee-900'
                  : 'bg-white/10 text-cream-50 backdrop-blur-md'
              )}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-coffee-950/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-cream-50 shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            >
              <div className="flex items-center justify-between border-b border-coffee-200/40 px-6 py-5">
                <span className="font-serif text-lg font-bold text-coffee-900">
                  Menu
                </span>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-coffee-700/10 text-coffee-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-1 overflow-y-auto px-4 py-4">
                {navLinks.map((link, i) => {
                  const active = pathname === link.href;
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          'block rounded-xl px-4 py-3 text-base font-medium transition-colors',
                          active
                            ? 'bg-coffee-700 text-cream-50'
                            : 'text-coffee-800 hover:bg-coffee-100'
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-auto p-5">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3.5 text-sm font-semibold text-coffee-950 shadow-lg"
                >
                  <Phone className="h-4 w-4" />
                  Reserve a Table
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
