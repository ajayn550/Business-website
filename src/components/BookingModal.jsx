import React, { useState, useEffect } from 'react';
import {
  X,
  MapPin,
  Clock,
  Calendar,
  Users,
  CheckCircle2,
  Check,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/toursData';
import { submitTourInquiry } from '../lib/supabase';

export default function BookingModal({
  isOpen,
  onClose,
  initialTour,
  prefillData,
  initialMode = 'details',
  onSaveBooking,
}) {
  const [viewTab, setViewTab] = useState(initialMode); // 'details' | 'reserve' | 'confirmed'
  const [selectedTour, setSelectedTour] = useState(initialTour || TOUR_PACKAGES[0]);

  // Form State
  const [inquiryType, setInquiryType] = useState('tour');
  const [pickupCity, setPickupCity] = useState('Delhi NCR');
  const [stayTier, setStayTier] = useState('Boutique Mountain Stay');
  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-23');
  const [guests, setGuests] = useState(4);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    setViewTab(initialMode || 'details');
    const tourToUse = initialTour || prefillData?.tour || TOUR_PACKAGES[0];
    setSelectedTour(tourToUse);
    setInquiryType(prefillData?.mode || 'tour');
    setPickupCity(tourToUse.pickupCities?.[0] || 'Delhi NCR');
    if (prefillData?.checkIn) setCheckIn(prefillData.checkIn);
    if (prefillData?.checkOut) setCheckOut(prefillData.checkOut);
    if (prefillData?.guests) setGuests(prefillData.guests);
    if (prefillData?.mode === 'cab') {
      setNotes(
        `Cab / Volvo Inquiry: ${prefillData.pickupHub || ''} | Vehicle: ${prefillData.cabType || ''}`
      );
    } else if (prefillData?.mode === 'stay') {
      setNotes(`Mountain Stay Inquiry: ${prefillData.stayProperty || ''}`);
    } else if (prefillData?.mode === 'custom') {
      setNotes('Custom Family / Group Itinerary Request');
    } else {
      setNotes('');
    }
    setSubmitError('');
    setSubmitting(false);
    setConfirmedRef(null);
  }, [isOpen, initialTour, prefillData, initialMode]);

  if (!isOpen) return null;

  const tierExtra =
    stayTier === 'Luxury Chalet & Resorts'
      ? 3500
      : stayTier === 'Boutique Mountain Stay'
        ? 1200
        : 0;

  const unitPrice = selectedTour.pricePerPerson + tierExtra;
  const totalEstimate = unitPrice * guests;

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (phone.trim().length < 6) {
      setSubmitError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    const refId = `HY-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      id: refId,
      inquiryType,
      tourId: selectedTour.id,
      tourTitle: selectedTour.title,
      state: selectedTour.state,
      image: selectedTour.image,
      checkIn,
      checkOut,
      guests,
      pickupCity,
      stayTier,
      totalEstimate,
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
      status: 'Inquiry Sent (Pending Call Verification)',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      setSubmitting(true);
      await submitTourInquiry(newBooking);
      onSaveBooking(newBooking);
      setConfirmedRef(newBooking);
      setViewTab('confirmed');
    } catch (err) {
      setSubmitError(err.message || 'Could not submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-xs sm:p-6">
      <div className="animate-fade-up relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-[#E6E8EB] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#121518]">
              {selectedTour.state}
            </span>
            <span className="text-xs font-medium text-[#646B73]">
              {selectedTour.durationLabel}
            </span>
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E6E8EB] text-[#646B73] transition hover:bg-[#F7F8FA] hover:text-[#121518] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-7">
          {viewTab !== 'confirmed' && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E8EB] pb-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#121518] sm:text-3xl">
                  {selectedTour.title}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#646B73]">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {selectedTour.state}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    Best Season: {selectedTour.bestSeason}
                  </span>
                </div>
              </div>

              <div className="flex rounded-full bg-[#F3F4F6] p-1">
                <button
                  type="button"
                  onClick={() => setViewTab('details')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    viewTab === 'details'
                      ? 'bg-white text-[#121518] shadow-2xs'
                      : 'text-[#646B73]'
                  }`}
                >
                  Itinerary &amp; Details
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab('reserve')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    viewTab === 'reserve'
                      ? 'bg-[#121518] text-white shadow-2xs'
                      : 'text-[#646B73]'
                  }`}
                >
                  Send Inquiry
                </button>
              </div>
            </div>
          )}

          {/* VIEW 1: ITINERARY & DETAILS */}
          {viewTab === 'details' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <img
                  src={selectedTour.image}
                  alt={selectedTour.title}
                  className="aspect-[16/9] w-full rounded-2xl object-cover"
                />

                <div>
                  <h4 className="font-display text-base font-semibold text-[#121518]">
                    Day-by-Day Itinerary
                  </h4>
                  <div className="mt-4 space-y-3">
                    {selectedTour.itinerary.map((step) => (
                      <div
                        key={step.day}
                        className="rounded-2xl border border-[#E6E8EB] bg-[#FAFAFB] p-4"
                      >
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#121518] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {step.day}
                          </span>
                          <h5 className="font-display text-sm font-semibold text-[#121518]">
                            {step.title}
                          </h5>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#646B73]">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-[#E6E8EB] bg-[#F7F8FA] p-5">
                  <p className="text-xs text-[#646B73]">Starting Package Price</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-[#121518]">
                      ₹{selectedTour.pricePerPerson.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#646B73]">per person</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewTab('reserve')}
                    className="mt-4 w-full rounded-full bg-[#121518] py-3 text-sm font-semibold text-white transition hover:bg-[#23282f] cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>

                <div className="rounded-2xl border border-[#E6E8EB] p-5">
                  <h4 className="font-display text-sm font-semibold text-[#121518]">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {selectedTour.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2 text-xs text-[#434A52]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-5 font-display text-sm font-semibold text-[#121518]">
                    Exclusions
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {selectedTour.exclusions.map((exc) => (
                      <li key={exc} className="flex items-start gap-2 text-xs text-[#646B73]">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C95A0]" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: RESERVATION FORM */}
          {viewTab === 'reserve' && (
            <form
              onSubmit={handleConfirmBooking}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Package Selection
                    </label>
                    <select
                      value={selectedTour.id}
                      onChange={(e) => {
                        const found = TOUR_PACKAGES.find((t) => t.id === e.target.value);
                        if (found) setSelectedTour(found);
                      }}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                    >
                      {TOUR_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.shortName} ({pkg.durationLabel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Pickup City
                    </label>
                    <select
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                    >
                      {selectedTour.pickupCities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Travel Start Date
                    </label>
                    <div className="flex items-center rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3 py-2.5">
                      <Calendar className="mr-2 h-4 w-4 text-[#646B73]" />
                      <input
                        type="date"
                        required
                        value={checkIn}
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-transparent text-xs font-medium text-[#121518] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Travelers
                    </label>
                    <div className="flex items-center rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3 py-2.5">
                      <Users className="mr-2 h-4 w-4 text-[#646B73]" />
                      <input
                        type="number"
                        min={1}
                        max={30}
                        required
                        value={guests}
                        onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                        className="w-full bg-transparent text-sm font-medium text-[#121518] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Stay Tier
                    </label>
                    <select
                      value={stayTier}
                      onChange={(e) => setStayTier(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3 py-2.5 text-xs font-medium text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                    >
                      <option>Standard Deluxe</option>
                      <option>Boutique Mountain Stay</option>
                      <option>Luxury Chalet &amp; Resorts</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Siddharth Sharma"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      WhatsApp / Mobile (+91) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98160 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                    Custom Requests (Honeymoon decor, senior citizen support, Jain meals, etc.)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share any special requests or flexible dates..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#121518] focus:border-[#121518] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Price Summary Sidebar */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#E6E8EB] bg-[#F7F8FA] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedTour.image}
                      alt={selectedTour.title}
                      className="h-14 w-16 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-display text-sm font-semibold text-[#121518]">
                        {selectedTour.shortName}
                      </p>
                      <p className="text-xs text-[#646B73]">{selectedTour.durationLabel}</p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-[#E6E8EB] pt-4 text-xs sm:text-sm">
                    <div className="flex justify-between text-[#646B73]">
                      <span>
                        Base Package ({guests} × ₹{selectedTour.pricePerPerson.toLocaleString('en-IN')})
                      </span>
                      <span className="font-medium text-[#121518]">
                        ₹{(selectedTour.pricePerPerson * guests).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#646B73]">
                      <span>{stayTier}</span>
                      <span className="font-medium text-[#121518]">
                        {tierExtra > 0
                          ? `+ ₹${(tierExtra * guests).toLocaleString('en-IN')}`
                          : 'Included'}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#E6E8EB] pt-3 text-base font-bold text-[#121518]">
                      <span>Estimated Total</span>
                      <span>₹{totalEstimate.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {submitError && (
                    <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 w-full rounded-full bg-[#121518] py-3.5 text-sm font-semibold text-white transition hover:bg-[#23282f] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </button>
                  <p className="mt-3 text-center text-[11px] text-[#646B73]">
                    Zero instant charge. Our Shimla specialist confirms hotel &amp; cab
                    availability within 30 mins.
                  </p>
                </div>
              </div>
            </form>
          )}

          {/* VIEW 3: CONFIRMED RECEIPT */}
          {viewTab === 'confirmed' && confirmedRef && (
            <div className="mx-auto max-w-xl py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FA] px-3 py-1 text-xs font-semibold text-[#121518]">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Inquiry ID: {confirmedRef.id}
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#121518] sm:text-3xl">
                Inquiry Sent Successfully!
              </h3>
              <p className="mt-2 text-sm text-[#646B73]">
                Thank you, <strong className="text-[#121518]">{confirmedRef.customerName}</strong>.
                Our Himachal operations desk will call you on{' '}
                <strong className="text-[#121518]">{confirmedRef.phone}</strong> shortly to
                finalize your itinerary and stays.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E6E8EB] bg-[#FAFAFB] p-5 text-left text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-[#646B73]">Package</p>
                    <p className="font-semibold text-[#121518]">{confirmedRef.tourTitle}</p>
                  </div>
                  <div>
                    <p className="text-[#646B73]">Travel Date</p>
                    <p className="font-semibold text-[#121518]">{confirmedRef.checkIn}</p>
                  </div>
                  <div>
                    <p className="text-[#646B73]">Pickup Hub</p>
                    <p className="font-semibold text-[#121518]">{confirmedRef.pickupCity}</p>
                  </div>
                  <div>
                    <p className="text-[#646B73]">Travelers &amp; Stay</p>
                    <p className="font-semibold text-[#121518]">
                      {confirmedRef.guests} Guests • {confirmedRef.stayTier}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E6E8EB] pt-3">
                  <span className="text-[#646B73]">Estimated Package Value</span>
                  <span className="font-display text-lg font-bold text-[#121518]">
                    ₹{confirmedRef.totalEstimate.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#121518] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#23282f] cursor-pointer"
              >
                Done &amp; Continue Exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
