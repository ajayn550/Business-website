import React from 'react';
import { ASSETS, STATS } from '../data/toursData';

export default function AboutStatsSection() {
  return (
    <section id="about" className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Vertical Portrait Image */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[26px] bg-[#F7F8FA] shadow-sm">
              <img
                src={ASSETS.storyLake}
                alt="Serene Himalayan glacial lake with wooden boat"
                className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-black/45 px-4 py-3 text-white backdrop-blur-md">
                <p className="text-xs font-medium text-white/80">Himachal &amp; Uttarakhand</p>
                <p className="font-display text-sm font-semibold">
                  Born in Shimla. Guiding journeys across two mountain states.
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy + 3 Hairline Stat Rows */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl leading-[1.15] font-medium tracking-[-0.025em] text-[#121518] sm:text-4xl lg:text-[44px]">
              Traveling brings you closer to new places, people, and memories
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#646B73] sm:text-base">
              Headquartered in Shimla with dedicated operations across Manali, Rishikesh,
              and Nainital, we design stress-free road trips, family vacations, and sacred
              yatras tailored specifically for Indian travelers.
            </p>

            {/* 3 Metric Rows */}
            <div className="mt-10 divide-y divide-[#E6E8EB] border-t border-b border-[#E6E8EB]">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="grid grid-cols-12 items-center gap-4 py-6 sm:py-7"
                >
                  <div className="col-span-5 sm:col-span-4">
                    <span className="font-display text-3xl font-medium tracking-tight text-[#121518] sm:text-5xl">
                      {stat.value}
                    </span>
                  </div>
                  <div className="col-span-7 sm:col-span-8">
                    <p className="text-sm font-medium text-[#121518] sm:text-base">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#646B73] sm:text-sm">
                      {stat.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
