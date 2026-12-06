import React, { useState } from 'react';
import { Mountain, MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { submitCallbackRequest } from '../lib/supabase';

export default function Footer() {
  const [callbackPhone, setCallbackPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCallback = async (e) => {
    e.preventDefault();
    const cleaned = callbackPhone.trim();
    if (cleaned.length < 6) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }

    try {
      setErrorMsg('');
      setSubmitting(true);
      await submitCallbackRequest(cleaned);
      setSubmitted(true);
      setCallbackPhone('');
    } catch (err) {
      setErrorMsg(err.message || 'Could not save request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-[#E6E8EB] bg-[#121518] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Offices */}
          <div className="lg:col-span-5">
            <a href="#home" className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#121518]">
                <Mountain className="h-4 w-4 stroke-[2.2]" />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                himyatra
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Himachal-born travel specialists crafting verified mountain tours, family
              escapes, adventure circuits, and sacred yatras across Himachal Pradesh &amp;
              Uttarakhand.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-white/75">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                <span>HQ: Scandal Point, The Mall Road, Shimla, Himachal Pradesh 171001</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-amber-300" />
                <span>Branch: Tapovan, Laxman Jhula Road, Rishikesh, Uttarakhand 249192</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber-300" />
                <span>+91 98160 54321 • +91 177 280 1122</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber-300" />
                <span>bookings@himyatra.in</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                Himachal Tours
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#packages" className="hover:text-white">
                    Spiti &amp; Chandratal
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Manali &amp; Solang
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Shimla &amp; Kinnaur
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Kasol &amp; Kheerganga
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                Uttarakhand Tours
              </h4>
              <ul className="mt-4 space-y-2.5 text-xs text-white/70">
                <li>
                  <a href="#packages" className="hover:text-white">
                    Rishikesh &amp; Mussoorie
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Nainital &amp; Corbett
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Kedarnath Do Dham
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-white">
                    Auli &amp; Chopta
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Callback Form */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <h4 className="font-display text-base font-semibold text-white">
                Get a 15-Minute Trip Callback
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                Leave your WhatsApp or mobile number. Our Shimla desk will share custom
                pricing and seasonal snowfall/road updates.
              </p>

              {submitted ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/15 p-3 text-xs text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Request received! Our Shimla trip advisor will reach out shortly.</span>
                </div>
              ) : (
                <form onSubmit={handleCallback} className="mt-4 space-y-2">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="tel"
                      required
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs text-white placeholder:text-white/50 focus:border-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="shrink-0 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#121518] transition hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? 'Sending...' : 'Call Me'}
                    </button>
                  </div>
                  {errorMsg && <p className="text-xs text-red-300">{errorMsg}</p>}
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Himyatra Travels Pvt. Ltd. Registered in Himachal Pradesh.</p>
          <p>HP Tourism Reg. No. HP-SML-2026-8412 • Serving Travelers Across India</p>
        </div>
      </div>
    </footer>
  );
}
