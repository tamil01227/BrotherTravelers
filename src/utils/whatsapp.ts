import { BookingEnquiry } from '../types/travel';
import { trackAnalyticsEvent } from './analytics';

export const PRIMARY_WHATSAPP_NUMBER = '916381186895';
export const DISPLAY_PHONE_NUMBERS = [
  '6381186895',
  '9677373602',
  '8220405252',
];

const WHATSAPP_EMOJI = {
  greeting: String.fromCodePoint(0x1f44b),
  trip: String.fromCodePoint(0x1f9f3),
  customer: String.fromCodePoint(0x1f464),
  phone: String.fromCodePoint(0x1f4de),
  pickup: String.fromCodePoint(0x1f4cd),
  map: String.fromCodePoint(0x1f5fa, 0xfe0f),
  date: String.fromCodePoint(0x1f4c5),
  duration: String.fromCodePoint(0x23f1, 0xfe0f),
  passengers: String.fromCodePoint(0x1f465),
  vehicle: String.fromCodePoint(0x1f698),
  luggage: String.fromCodePoint(0x1f392),
  notes: String.fromCodePoint(0x1f4dd),
};

/**
 * Builds the structured WhatsApp enquiry message as requested.
 */
export function buildWhatsAppMessage(enquiry: BookingEnquiry): string {
  const notesLine = enquiry.additionalRequirements && enquiry.additionalRequirements.trim() !== ''
    ? `\nSpecial Notes: ${enquiry.additionalRequirements.trim()}`
    : '';

  const calculateTripDuration = () => {
    const startDate = enquiry.travelDate?.trim();
    const endDate = enquiry.returnDate?.trim();
    if (!startDate) return 'Flexible';
    if (!endDate) return 'Same Day / Single Way';

    const start = new Date(`${startDate}T00:00:00Z`);
    const end = new Date(`${endDate}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
      return 'Same Day / Single Way';
    }

    const dayCount = Math.floor((end.getTime() - start.getTime()) / 86400000) + 1;
    return `${dayCount} ${dayCount === 1 ? 'day' : 'days'}`;
  };

  const durationLine = calculateTripDuration();

  return `Hello BROTHER'S TRAVELS ${WHATSAPP_EMOJI.greeting}

${WHATSAPP_EMOJI.trip} Trip Booking Enquiry

${WHATSAPP_EMOJI.customer} Customer: ${enquiry.customerName || 'Customer'}
${WHATSAPP_EMOJI.phone} Mobile: ${enquiry.mobileNumber || 'Not specified'}
${WHATSAPP_EMOJI.pickup} Pickup: ${enquiry.pickupLocation || 'Coimbatore'}
${WHATSAPP_EMOJI.map} Destination: ${enquiry.destination || 'Not specified'}
${WHATSAPP_EMOJI.date} Travel Date: ${enquiry.travelDate || 'Flexible'}
${WHATSAPP_EMOJI.duration} Trip Duration: ${durationLine}
${WHATSAPP_EMOJI.passengers} Passengers: ${enquiry.passengers || '1'}
${WHATSAPP_EMOJI.vehicle} Vehicle: ${enquiry.selectedVehicle || 'Any available'}
${WHATSAPP_EMOJI.luggage} Trip Type: ${enquiry.travelType || 'Tour/Outstation'}${notesLine.replace('Special Notes:', `${WHATSAPP_EMOJI.notes} Special Notes:`)}

Please share the availability and quotation.

Thank you.`;
}

/**
 * Generates the wa.me deep link with URL-encoded query.
 */
export function generateWhatsAppUrl(enquiry: BookingEnquiry): string {
  const message = buildWhatsAppMessage(enquiry);
  const query = new URLSearchParams({ text: message });
  return `https://wa.me/${PRIMARY_WHATSAPP_NUMBER}?${query.toString()}`;
}

/**
 * Generates a quick single-click vehicle or tour enquiry message URL.
 */
export function generateQuickWhatsAppUrl(subject: string, type: 'vehicle' | 'tour' | 'general' = 'vehicle'): string {
  let text = '';
  if (type === 'vehicle') {
    text = `Hello BROTHER'S TRAVELS ${WHATSAPP_EMOJI.greeting}

${WHATSAPP_EMOJI.vehicle} Vehicle Enquiry
Vehicle: ${subject}
${WHATSAPP_EMOJI.pickup} Pickup: Coimbatore

Please share your rates and package details.
Thank you.`;
  } else if (type === 'tour') {
    text = `Hello BROTHER'S TRAVELS ${WHATSAPP_EMOJI.greeting}

${WHATSAPP_EMOJI.trip} Trip Enquiry
${WHATSAPP_EMOJI.map} Tour: ${subject}
${WHATSAPP_EMOJI.pickup} Starting from: Coimbatore

Please share itinerary details, vehicle options, and best quotation.
Thank you.`;
  } else {
    text = `Hello BROTHER'S TRAVELS ${WHATSAPP_EMOJI.greeting}

${WHATSAPP_EMOJI.trip} Travel Enquiry
${WHATSAPP_EMOJI.pickup} Pickup: Coimbatore

Please contact me with details.
Thank you.`;
  }

  const query = new URLSearchParams({ text });
  return `https://wa.me/${PRIMARY_WHATSAPP_NUMBER}?${query.toString()}`;
}

/**
 * Safely redirects the browser to the WhatsApp URL.
 */
export function openWhatsApp(
  url: string,
  source: 'trip_form' | 'booking_form' | 'contact_form' | 'vehicle_quote' | 'journey_planner' | 'tour_quote' | 'other' = 'other'
): void {
  trackAnalyticsEvent('whatsapp_click', { source });
  if (source === 'trip_form' || source === 'booking_form' || source === 'contact_form') {
    trackAnalyticsEvent('booking_form_submit', { source });
  }
  if (source === 'vehicle_quote') {
    trackAnalyticsEvent('vehicle_quote_request', { source });
  }
  // Opening in new tab or direct window depending on viewport
  window.open(url, '_blank', 'noopener,noreferrer');
}
