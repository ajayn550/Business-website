import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Clock,
  Star,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  Check,
} from 'lucide-react';
import { DESTINATIONS_BENTO, TOUR_PACKAGES } from '../data/toursData';

export default function DestinationsAndTours({ onSelectTour, onQuickReserveTour }) {
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  const categories = ['All', 'Adventure', 'Family & Couples', 'Nature & Leisure', 'Spiritual'];
  const states = ['All', 'Himachal Pradesh', 'Uttarakhand'];

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = TOUR_PACKAGES.filter((pkg) => {
      const matchState = stateFilter === 'All' || pkg.state === stateFilter;
      const matchCat = categoryFilter === 'All' || pkg.category === categoryFilter;
      const matchQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.state.toLowerCase().includes(q) ||
        pkg.highlights.some((h) => h.toLowerCase().includes(q));
      return matchState && matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.pricePerPerson - b.pricePerPerson);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.pricePerPerson - a.pricePerPerson);
    } else if (sortBy === 'duration') {
      list = [...list].sort((a, b) => a.durationDays - b.durationDays);
    }
    return list;
  }, [stateFilter, categoryFilter, searchQuery, sortBy]);

  const handleBentoClick = (id) => {
    const found = TOUR_PACKAGES.find((t) => t.id === id);
    if (found) onSelectTour(found);
  };

  return (
    <>
      {/* SECTION A: Bento Grid matching Reference "Experience Our Destination" */}
      <section id="destinations" className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#646B73] uppercase">
              Himachal Pradesh &amp; Uttarakhand
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-[#121518] sm:text-4xl lg:text-[42px]">
              Experience Our Destinations
            </h2>
          </div>

          {/* 5-card asymmetric grid (2 -> 1 wide -> 2) */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2 md:gap-5">
            {DESTINATIONS_BENTO.map((dest) => {
              const isWide = dest.layout === 'wide';
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleBentoClick(dest.id)}
                  className={`group relative overflow-hidden rounded-[22px] bg-[#121518] text-left shadow-sm transition hover:shadow-xl cursor-pointer ${
                    isWide ? 'md:col-span-2 aspect-[16/9] md:aspect-[21/8]' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Bottom Gradient Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#121518] shadow-xs backdrop-blur-md">
                      {dest.tag}
                    </span>
                    <span className="rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                      From ₹{dest.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Bottom Left Label matching reference */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-xl font-medium text-white sm:text-2xl">
                        {dest.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{dest.location}</span>
                        <span className="mx-1 text-white/40">•</span>
                        <span>{dest.duration}</span>
                      </div>
                    </div>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#121518] opacity-90 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION B: Interactive Filterable Tour Packages Catalog */}
      <section id="packages" className="border-t border-[#E6E8EB] bg-[#F7F8FA] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#646B73] uppercase">
                Book &amp; Reserve Online
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.025em] text-[#121518] sm:text-4xl">
                Curated Tour Packages
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#646B73] sm:text-base">
                Pickups from Delhi, Chandigarh, Haridwar &amp; Dehradun. Transparent INR
                packages designed for Indian families, couples, and road-trip groups.
              </p>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-white px-4 py-2.5 shadow-2xs focus-within:border-[#121518]">
                <Search className="mr-2 h-4 w-4 text-[#646B73]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Manali, Spiti, Kedarnath..."
                  className="w-full bg-transparent text-sm text-[#121518] placeholder:text-[#8C95A0] focus:outline-none sm:w-56"
                />
              </div>
              <div className="relative flex items-center rounded-full border border-[#E6E8EB] bg-white px-3.5 py-2.5 shadow-2xs">
                <SlidersHorizontal className="mr-2 h-3.5 w-3.5 text-[#646B73]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-medium text-[#121518] focus:outline-none sm:text-sm"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="duration">Duration: Short to Long</option>
                </select>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-8 flex flex-col gap-4 border-b border-[#E6E8EB] pb-6 md:flex-row md:items-center md:justify-between">
            {/* State Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {states.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStateFilter(st)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    stateFilter === st
                      ? 'bg-[#121518] text-white'
                      : 'border border-[#E6E8EB] bg-white text-[#646B73] hover:text-[#121518]'
                  }`}
                >
                  {st === 'All' ? 'All States' : st}
                </button>
              ))}
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-white text-[#121518] ring-1 ring-[#121518]'
                      : 'bg-white/70 text-[#646B73] hover:bg-white hover:text-[#121518]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Packages Grid */}
          {filteredTours.length === 0 ? (
            <div className="mt-12 rounded-[24px] border border-[#E6E8EB] bg-white p-12 text-center">
              <p className="font-display text-lg font-medium text-[#121518]">
                No tour packages match your filters
              </p>
              <p className="mt-1 text-sm text-[#646B73]">
                Try resetting the state or trip style filter to view all Himachal &amp; Uttarakhand packages.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStateFilter('All');
                  setCategoryFilter('All');
                  setSearchQuery('');
                }}
                className="mt-5 rounded-full bg-[#121518] px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTours.map((pkg) => (
                <article
                  key={pkg.id}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E6E8EB] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Card Thumbnail */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#121518]">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#121518] backdrop-blur-xs">
                        {pkg.state}
                      </span>
                      <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                        {pkg.category}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <span className="flex items-center gap-1 text-xs font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        {pkg.durationLabel}
                      </span>
                      <span className="flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-xs">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {pkg.rating} ({pkg.reviewsCount})
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-[#121518] sm:text-xl">
                        {pkg.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium text-[#646B73]">
                        Pickups: {pkg.pickupCities.join(' • ')}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {pkg.highlights.slice(0, 3).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-[#434A52] sm:text-[13px]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & Actions */}
                    <div className="mt-6 flex items-end justify-between border-t border-[#E6E8EB] pt-4">
                      <div>
                        <span className="text-[11px] text-[#8C95A0] line-through">
                          ₹{pkg.originalPrice.toLocaleString('en-IN')}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-xl font-bold text-[#121518]">
                            ₹{pkg.pricePerPerson.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-[#646B73]">/ person</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectTour(pkg)}
                          className="rounded-full border border-[#E6E8EB] px-3.5 py-2 text-xs font-semibold text-[#121518] transition hover:bg-[#F7F8FA] cursor-pointer"
                        >
                          Itinerary
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickReserveTour(pkg)}
                          className="rounded-full bg-[#121518] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#23282f] cursor-pointer"
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
