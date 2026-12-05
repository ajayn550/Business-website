import React, { useState } from 'react';
import {
  Compass,
  Users,
  ShieldCheck,
  Star,
  ChevronDown,
  PhoneCall,
} from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/toursData';

export default function TrustAndExperience({ onOpenCustomTrip }) {
  const [openFaq, setOpenFaq] = useState(0);

  const pillars = [
    {
      icon: Compass,
      title: 'Ease of Travel',
      desc: 'Doorstep Volvo, Tempo Traveller, and private SUV coordination from Delhi, Chandigarh, Haridwar, and Dehradun.',
    },
    {
      icon: Users,
      title: 'Local Himachal Team',
      desc: 'On-ground coordinators in Shimla, Manali & Rishikesh—never outsourced call centers, always local hill experts.',
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Reliable',
      desc: 'Verified mountain stays, transparent INR pricing with zero hidden tolls, and 24/7 weather-ready route support.',
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* 3 Clean Value Pillars matching Reference */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#E6E8EB] pb-16 sm:grid-cols-3 sm:gap-8">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E6E8EB] bg-[#F7F8FA] text-[#121518]">
                  <Icon className="h-5 w-5 stroke-[1.7]" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#121518]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#646B73] sm:text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* "Get a good travel experience" Testimonials + FAQ */}
        <div className="pt-16 sm:pt-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#121518] sm:text-4xl">
              Get a good travel experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#646B73] sm:text-base">
              A great Himalayan journey isn&apos;t just about the places visited, but the warmth
              of local hospitality and memories brought back home.
            </p>
          </div>

          {/* Traveler Reviews */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between rounded-[24px] border border-[#E6E8EB] bg-[#FAFAFB] p-6 transition hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#2F363D]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E6E8EB] pt-4">
                  <p className="font-display text-sm font-semibold text-[#121518]">
                    {t.name}
                  </p>
                  <p className="text-xs text-[#646B73]">
                    {t.city} • {t.trip}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ + Custom Trip CTA Split */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="rounded-[26px] bg-[#121518] p-7 text-white sm:p-9">
                <p className="text-xs font-semibold tracking-widest text-amber-300 uppercase">
                  Custom Group &amp; Family Planner
                </p>
                <h3 className="mt-3 font-display text-2xl leading-snug font-medium sm:text-3xl">
                  Planning a family holiday, honeymoon, or college trip?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Tell us your travel dates, group size, and pickup city—our Shimla desk
                  will build a custom Himachal or Uttarakhand itinerary within 30 minutes.
                </p>
                <button
                  type="button"
                  onClick={onOpenCustomTrip}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#121518] transition hover:bg-amber-50 cursor-pointer"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Request Custom Quote</span>
                </button>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-[#E6E8EB] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-sm font-semibold text-[#121518] sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#646B73] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E6E8EB] px-5 py-4 text-xs leading-relaxed text-[#646B73] sm:text-sm">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
