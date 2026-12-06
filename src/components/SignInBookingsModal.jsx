import React, { useState } from 'react';
import { X, BookmarkCheck, User, Trash2, Calendar, MapPin } from 'lucide-react';
import { submitTravelerSignIn } from '../lib/supabase';

export default function SignInBookingsModal({
  isOpen,
  initialTab = 'auth',
  onClose,
  bookings,
  onCancelBooking,
  user,
  onSignIn,
  onSignOut,
}) {
  const [tab, setTab] = useState(initialTab);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setTab(initialTab);
      setAuthError('');
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (phone.trim().length < 6) {
      setAuthError('Please enter a valid mobile number.');
      return;
    }

    try {
      setSubmitting(true);
      await submitTravelerSignIn({ name: name.trim(), phone: phone.trim() });
      onSignIn({ name: name.trim(), phone: phone.trim() });
      setTab('bookings');
    } catch (err) {
      setAuthError(err.message || 'Could not sign in right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs">
      <div className="animate-fade-up w-full max-w-lg overflow-hidden rounded-[28px] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6E8EB] px-6 py-4">
          <div className="flex rounded-full bg-[#F3F4F6] p-1">
            <button
              type="button"
              onClick={() => setTab('auth')}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'auth' ? 'bg-white text-[#121518] shadow-2xs' : 'text-[#646B73]'
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span>Account</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('bookings')}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'bookings' ? 'bg-white text-[#121518] shadow-2xs' : 'text-[#646B73]'
              }`}
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              <span>My Trips ({bookings.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E8EB] text-[#646B73] hover:text-[#121518] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[75vh] overflow-y-auto p-6">
          {tab === 'auth' && (
            <>
              {user ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#121518] font-display text-xl font-semibold text-white">
                    {user.name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#121518]">
                      {user.name}
                    </h4>
                    <p className="text-sm text-[#646B73]">{user.phone}</p>
                  </div>
                  <p className="rounded-2xl bg-[#F7F8FA] p-4 text-xs text-[#646B73]">
                    Your Himachal &amp; Uttarakhand trip reservations are synced on this device.
                  </p>
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="rounded-full border border-[#E6E8EB] px-6 py-2.5 text-xs font-semibold text-[#121518] hover:bg-[#F7F8FA] cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-[#121518]">
                      Sign in to Himyatra
                    </h4>
                    <p className="mt-1 text-xs text-[#646B73]">
                      Access your saved Himachal &amp; Uttarakhand reservations and custom quotes.
                    </p>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya Verma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm focus:border-[#121518] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#121518]">
                      Mobile Number (+91)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98160 XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#E6E8EB] bg-[#FAFAFB] px-3.5 py-2.5 text-sm focus:border-[#121518] focus:bg-white focus:outline-none"
                    />
                  </div>
                  {authError && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs text-red-700">
                      {authError}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-[#121518] py-3 text-sm font-semibold text-white hover:bg-[#23282f] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Saving...' : 'Continue'}
                  </button>
                </form>
              )}
            </>
          )}

          {tab === 'bookings' && (
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="font-display text-base font-semibold text-[#121518]">
                    No reservations yet
                  </p>
                  <p className="mt-1 text-xs text-[#646B73]">
                    Select any Himachal or Uttarakhand tour package to reserve your dates.
                  </p>
                </div>
              ) : (
                bookings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-2xl border border-[#E6E8EB] bg-[#FAFAFB] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex gap-3">
                        <img
                          src={b.image}
                          alt={b.tourTitle}
                          className="h-14 w-16 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <span className="text-[11px] font-semibold text-emerald-700">
                            {b.id} • {b.status}
                          </span>
                          <h5 className="font-display text-sm font-semibold text-[#121518]">
                            {b.tourTitle}
                          </h5>
                          <div className="mt-1 flex flex-wrap gap-3 text-[11px] text-[#646B73]">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {b.checkIn}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {b.pickupCity}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        title="Cancel Reservation"
                        onClick={() => onCancelBooking(b.id)}
                        className="rounded-full p-1.5 text-[#8C95A0] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[#E6E8EB] pt-2.5 text-xs">
                      <span className="text-[#646B73]">
                        {b.guests} Guests • {b.stayTier}
                      </span>
                      <span className="font-semibold text-[#121518]">
                        ₹{b.totalEstimate.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
