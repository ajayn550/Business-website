import React, { useState, useEffect } from 'react';
import { Menu, X, Mountain, BookmarkCheck, User } from 'lucide-react';

export default function Navbar({ onOpenBookings, bookingsCount, user, onOpenAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 460);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Tour Packages', href: '#packages' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <>
      {/* Top Hero Overlay Navigation */}
      <header className="absolute top-0 left-0 right-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#121518]">
              <Mountain className="h-4 w-4 stroke-[2.2]" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              himyatra
            </span>
          </a>

          {/* Desktop Center Nav */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            {bookingsCount > 0 && (
              <button
                type="button"
                onClick={onOpenBookings}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white/20 cursor-pointer"
              >
                <BookmarkCheck className="h-3.5 w-3.5" />
                <span>Trips ({bookingsCount})</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-2 whitespace-nowrap rounded-full border border-amber-200/35 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:border-white/60 hover:bg-white/20 cursor-pointer"
            >
              {user ? (
                <>
                  <User className="h-3.5 w-3.5" />
                  <span>{user.name.split(' ')[0]}</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </div>

          {/* Mobile & Tablet Hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Sticky Scrolled Bar */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 border-b border-[#E6E8EB] bg-white/95 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'translate-y-0 opacity-100 shadow-sm'
            : '-translate-y-full pointer-events-none opacity-0'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
          <a href="#home" className="flex items-center gap-2 text-[#121518]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#121518] text-white">
              <Mountain className="h-3.5 w-3.5 stroke-[2.2]" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              himyatra
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-[#646B73] transition-colors hover:text-[#121518]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenBookings}
              className="hidden items-center gap-1.5 rounded-full border border-[#E6E8EB] px-3.5 py-1.5 text-xs font-medium text-[#121518] transition hover:bg-[#F7F8FA] sm:flex cursor-pointer"
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>My Trips ({bookingsCount})</span>
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              className="rounded-full bg-[#121518] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-[#23282e] cursor-pointer"
            >
              {user ? user.name.split(' ')[0] : 'Sign In'}
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E8EB] text-[#121518] lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-[82%] max-w-sm flex-col justify-between bg-white p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#E6E8EB] pb-4">
                <span className="flex items-center gap-2 font-display text-lg font-semibold text-[#121518]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#121518] text-white">
                    <Mountain className="h-3.5 w-3.5" />
                  </span>
                  himyatra
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-2 text-[#646B73] hover:bg-[#F7F8FA] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-3 text-base font-medium text-[#121518] transition hover:bg-[#F7F8FA]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E6E8EB] pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBookings();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E6E8EB] py-3 text-sm font-medium text-[#121518] cursor-pointer"
              >
                <BookmarkCheck className="h-4 w-4" />
                <span>My Reservations ({bookingsCount})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full rounded-full bg-[#121518] py-3 text-sm font-medium text-white cursor-pointer"
              >
                {user ? `Signed in as ${user.name}` : 'Sign In / Create Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
