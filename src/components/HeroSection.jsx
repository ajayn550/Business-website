import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  ArrowUpRight,
  Compass,
  Car,
  Building2,
} from 'lucide-react';
import {
  HERO_SLIDES,
  TOUR_PACKAGES,
  CAB_OPTIONS,
  STAY_OPTIONS,
} from '../data/toursData';

export default function HeroSection({ onQuickReserve, onTakeTour }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTab, setActiveTab] = useState('tour');

  // Form states
  const [selectedTourId, setSelectedTourId] = useState(TOUR_PACKAGES[0].id);
  const [pickupHub, setPickupHub] = useState('Delhi NCR / Chandigarh');
  const [cabType, setCabType] = useState(CAB_OPTIONS[1].name);
  const [stayProperty, setStayProperty] = useState(STAY_OPTIONS[0].name);
  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-23');
  const [guests, setGuests] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'tour') {
      const tour = TOUR_PACKAGES.find((t) => t.id === selectedTourId) || TOUR_PACKAGES[0];
      onQuickReserve({
        mode: 'tour',
        tour,
        checkIn,
        checkOut,
        guests: Number(guests),
      });
    } else if (activeTab === 'cab') {
      onQuickReserve({
        mode: 'cab',
        pickupHub,
        cabType,
        checkIn,
        checkOut,
        guests: Number(guests),
      });
    } else {
      onQuickReserve({
        mode: 'stay',
        stayProperty,
        checkIn,
        checkOut,
        guests: Number(guests),
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[760px] w-full overflow-hidden bg-[#0E1318] pt-24 pb-14 sm:min-h-[820px] sm:pt-28 sm:pb-16 lg:min-h-[860px]"
    >
      {/* Background Slideshow */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === activeSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.locationLabel}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ))}

      {/* Cinematic Atmospheric Overlays matching reference */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b1014]/88 via-[#0b1014]/52 to-[#0b1014]/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1014]/65 via-transparent to-[#0b1014]/75" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 pt-6 lg:grid-cols-12 lg:gap-8 lg:pt-14">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              <span>{HERO_SLIDES[activeSlide].badge}</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]">
              Let&apos;s find your <br />
              <span className="text-[#CBD4DF]">next adventure</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Himachal-based local experts crafting unforgettable mountain journeys across
              Manali, Spiti, Shimla, Rishikesh, Nainital &amp; Kedarnath for Indian travelers.
            </p>

            {/* Connected Liquid Pill CTA matching reference */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onTakeTour}
                className="connected-pill-btn group"
              >
                <span className="pill-main">Take a tour</span>
                <span className="pill-bridge" aria-hidden="true" />
                <span className="pill-circle">
                  <span className="pill-circle-inner">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                  </span>
                </span>
              </button>

              <a
                href="#destinations"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white/90 backdrop-blur-xs transition hover:border-white/50 hover:bg-white/10"
              >
                Explore 45+ Places
              </a>
            </div>
          </div>

          {/* Right Floating White Reservation Card */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              className="mx-auto w-full max-w-[440px] rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-6"
            >
              {/* Top Mode Switcher */}
              <div className="grid grid-cols-3 gap-1 rounded-full bg-[#F3F4F6] p-1">
                {[
                  { id: 'tour', label: 'Tour', icon: Compass },
                  { id: 'cab', label: 'Cab & Volvo', icon: Car },
                  { id: 'stay', label: 'Stays', icon: Building2 },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium transition-all cursor-pointer sm:text-[13px] ${
                        active
                          ? 'bg-white text-[#121518] shadow-xs'
                          : 'text-[#8C95A0] hover:text-[#121518]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-4">
                {/* Tab-specific primary field */}
                {activeTab === 'tour' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Destination
                    </label>
                    <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 focus-within:border-[#121518] focus-within:bg-white">
                      <MapPin className="mr-2.5 h-4 w-4 shrink-0 text-[#646B73]" />
                      <select
                        value={selectedTourId}
                        onChange={(e) => setSelectedTourId(e.target.value)}
                        className="w-full appearance-none bg-transparent text-xs font-medium text-[#121518] focus:outline-none sm:text-sm"
                      >
                        {TOUR_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.shortName} — ₹{pkg.pricePerPerson.toLocaleString('en-IN')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {activeTab === 'cab' && (
                  <div className="space-y-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                        Pickup Hub &amp; Route
                      </label>
                      <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 focus-within:border-[#121518] focus-within:bg-white">
                        <MapPin className="mr-2.5 h-4 w-4 shrink-0 text-[#646B73]" />
                        <select
                          value={pickupHub}
                          onChange={(e) => setPickupHub(e.target.value)}
                          className="w-full appearance-none bg-transparent text-xs font-medium text-[#121518] focus:outline-none sm:text-sm"
                        >
                          <option>Delhi NCR / Chandigarh → Manali &amp; Spiti</option>
                          <option>Chandigarh / Kalka → Shimla &amp; Kinnaur</option>
                          <option>Delhi NCR / Haridwar → Rishikesh &amp; Char Dham</option>
                          <option>Delhi / Kathgodam → Nainital &amp; Corbett</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                        Vehicle Preference
                      </label>
                      <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 focus-within:border-[#121518] focus-within:bg-white">
                        <Car className="mr-2.5 h-4 w-4 shrink-0 text-[#646B73]" />
                        <select
                          value={cabType}
                          onChange={(e) => setCabType(e.target.value)}
                          className="w-full appearance-none bg-transparent text-xs font-medium text-[#121518] focus:outline-none sm:text-sm"
                        >
                          {CAB_OPTIONS.map((c) => (
                            <option key={c.name} value={c.name}>
                              {c.name} ({c.rate})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'stay' && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Mountain Property
                    </label>
                    <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 focus-within:border-[#121518] focus-within:bg-white">
                      <Building2 className="mr-2.5 h-4 w-4 shrink-0 text-[#646B73]" />
                      <select
                        value={stayProperty}
                        onChange={(e) => setStayProperty(e.target.value)}
                        className="w-full appearance-none bg-transparent text-xs font-medium text-[#121518] focus:outline-none sm:text-sm"
                      >
                        {STAY_OPTIONS.map((s) => (
                          <option key={s.name} value={s.name}>
                            {s.name} ({s.rate})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Check In / Check Out */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Check In
                    </label>
                    <div className="flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3 py-2 focus-within:border-[#121518] focus-within:bg-white">
                      <Calendar className="mr-2 h-3.5 w-3.5 shrink-0 text-[#646B73]" />
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-transparent text-xs font-medium text-[#121518] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Check Out
                    </label>
                    <div className="flex items-center rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3 py-2 focus-within:border-[#121518] focus-within:bg-white">
                      <Calendar className="mr-2 h-3.5 w-3.5 shrink-0 text-[#646B73]" />
                      <input
                        type="date"
                        value={checkOut}
                        min={checkIn}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-transparent text-xs font-medium text-[#121518] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Guest Selector */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                    Travelers
                  </label>
                  <div className="flex items-center justify-between rounded-full border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#121518] sm:text-sm">
                      <Users className="h-4 w-4 text-[#646B73]" />
                      <span>
                        {guests} {guests === 1 ? 'Person' : 'People'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E6E8EB] bg-white text-xs font-semibold text-[#121518] hover:bg-[#F3F4F6] cursor-pointer"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(20, g + 1))}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-[#E6E8EB] bg-white text-xs font-semibold text-[#121518] hover:bg-[#F3F4F6] cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-1 w-full rounded-full bg-[#121518] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23282f] active:scale-[0.99] cursor-pointer"
                >
                  Reserve
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Slide Progress Indicators matching reference */}
        <div className="mt-12 flex items-center gap-3 sm:mt-14">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              aria-label={`Show ${slide.locationLabel}`}
              onClick={() => setActiveSlide(idx)}
              className="group flex flex-1 items-center gap-2 py-2 cursor-pointer"
            >
              <span
                className={`h-[2px] w-full rounded-full transition-all duration-500 ${
                  idx === activeSlide
                    ? 'bg-white'
                    : 'bg-white/25 group-hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
