import React from 'react';
import { ASSETS } from '../data/toursData';

export default function EditorialStatement() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl leading-[1.3] font-medium tracking-[-0.025em] text-[#121518] sm:text-5xl lg:text-[54px]">
          Take the step and explore{' '}
          <span className="inline-block align-middle">
            <img
              src={ASSETS.destRishikesh}
              alt="Ganga Valley Uttarakhand"
              className="mx-1 inline-block h-8 w-20 rounded-full object-cover shadow-xs sm:h-11 sm:w-28 lg:h-12 lg:w-32"
            />
          </span>{' '}
          the <br className="hidden sm:inline" />
          mountains{' '}
          <span className="inline-block align-middle">
            <img
              src={ASSETS.destManali}
              alt="Himachal Peaks"
              className="mx-1 inline-block h-8 w-20 rounded-full object-cover shadow-xs sm:h-11 sm:w-28 lg:h-12 lg:w-32"
            />
          </span>{' '}
          waiting for you.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#646B73] sm:text-base">
          Traveling changes you. You cross high Himalayan passes, share chai with mountain
          hosts, and return home calmer than when you left.
        </p>
      </div>
    </section>
  );
}
