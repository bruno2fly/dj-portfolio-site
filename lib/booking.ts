/** Shared by the booking form (client) and /api/booking (server). */

export type BookingRequest = {
  name: string;
  email: string;
  venue: string;
  city: string;
  date: string;
  message: string;
};

export type BookingErrors = Partial<Record<keyof BookingRequest, string>>;

export const EMPTY_BOOKING: BookingRequest = {
  name: "",
  email: "",
  venue: "",
  city: "",
  date: "",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBooking(v: BookingRequest): BookingErrors {
  const e: BookingErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!EMAIL.test(v.email.trim())) e.email = "Enter a valid email address.";
  if (v.venue.trim().length < 2) e.venue = "Enter the event or venue name.";
  if (v.city.trim().length < 2) e.city = "Enter the city.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date)) e.date = "Pick the event date.";
  if (v.message.trim().length < 10) e.message = "Add a few details (at least 10 characters).";
  if (v.message.length > 4000) e.message = "Keep the message under 4000 characters.";
  return e;
}
