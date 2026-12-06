import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;

function ensureClient() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.'
    );
  }
  return supabase;
}

export async function submitTourInquiry(inquiry) {
  const client = ensureClient();
  const { error } = await client.from('tour_inquiries').insert({
    reference_code: inquiry.id,
    inquiry_type: inquiry.inquiryType || 'tour',
    tour_id: inquiry.tourId || null,
    tour_title: inquiry.tourTitle,
    state: inquiry.state || null,
    pickup_city: inquiry.pickupCity || null,
    stay_tier: inquiry.stayTier || null,
    check_in_date: inquiry.checkIn || null,
    check_out_date: inquiry.checkOut || null,
    guests: Number(inquiry.guests) || 1,
    estimated_total_inr: Number(inquiry.totalEstimate) || 0,
    customer_name: inquiry.customerName.trim(),
    phone: inquiry.phone.trim(),
    email: inquiry.email.trim(),
    notes: inquiry.notes?.trim() || null,
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Failed to save inquiry. Please try again.');
  }
}

export async function submitCallbackRequest(phone) {
  const client = ensureClient();
  const { error } = await client.from('callback_requests').insert({
    phone: phone.trim(),
    source: 'footer_callback',
    status: 'new',
  });

  if (error) {
    throw new Error(error.message || 'Failed to submit callback request.');
  }
}

export async function submitTravelerSignIn({ name, phone }) {
  const client = ensureClient();
  const { error } = await client.from('traveler_accounts').insert({
    full_name: name.trim(),
    phone: phone.trim(),
  });

  if (error) {
    throw new Error(error.message || 'Failed to save traveler account.');
  }
}
