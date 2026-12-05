import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EditorialStatement from './components/EditorialStatement';
import AboutStatsSection from './components/AboutStatsSection';
import DestinationsAndTours from './components/DestinationsAndTours';
import TrustAndExperience from './components/TrustAndExperience';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import SignInBookingsModal from './components/SignInBookingsModal';
import { TOUR_PACKAGES } from './data/toursData';

const STORAGE_BOOKINGS_KEY = 'himyatra_bookings_v1';
const STORAGE_USER_KEY = 'himyatra_user_v1';

export default function App() {
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Booking Modal state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState(TOUR_PACKAGES[0]);
  const [prefillData, setPrefillData] = useState(null);
  const [modalInitialMode, setModalInitialMode] = useState('details');

  // Auth / My Trips Modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('auth');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota issues
    }
  }, [bookings]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // Ignore
    }
  }, [user]);

  const handleOpenTourDetails = (tour) => {
    setSelectedTour(tour);
    setPrefillData(null);
    setModalInitialMode('details');
    setBookingModalOpen(true);
  };

  const handleQuickReserveTour = (tour) => {
    setSelectedTour(tour);
    setPrefillData(null);
    setModalInitialMode('reserve');
    setBookingModalOpen(true);
  };

  const handleHeroReserve = (payload) => {
    setSelectedTour(payload.tour || TOUR_PACKAGES[0]);
    setPrefillData(payload);
    setModalInitialMode('reserve');
    setBookingModalOpen(true);
  };

  const handleCustomTrip = () => {
    setSelectedTour(TOUR_PACKAGES[0]);
    setPrefillData({ mode: 'custom' });
    setModalInitialMode('reserve');
    setBookingModalOpen(true);
  };

  const handleTakeTour = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveBooking = (newBooking) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-[#121518]">
      <Navbar
        bookingsCount={bookings.length}
        user={user}
        onOpenBookings={() => {
          setAuthModalTab('bookings');
          setAuthModalOpen(true);
        }}
        onOpenAuth={() => {
          setAuthModalTab('auth');
          setAuthModalOpen(true);
        }}
      />

      <main>
        <HeroSection
          onQuickReserve={handleHeroReserve}
          onTakeTour={handleTakeTour}
        />

        <EditorialStatement />

        <AboutStatsSection />

        <DestinationsAndTours
          onSelectTour={handleOpenTourDetails}
          onQuickReserveTour={handleQuickReserveTour}
        />

        <TrustAndExperience onOpenCustomTrip={handleCustomTrip} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialTour={selectedTour}
        prefillData={prefillData}
        initialMode={modalInitialMode}
        onSaveBooking={handleSaveBooking}
      />

      <SignInBookingsModal
        isOpen={authModalOpen}
        initialTab={authModalTab}
        onClose={() => setAuthModalOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        user={user}
        onSignIn={(u) => setUser(u)}
        onSignOut={() => setUser(null)}
      />
    </div>
  );
}
