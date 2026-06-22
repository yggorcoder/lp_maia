import { config } from "../../business.config.js";

export function getSiteUrl() {
  const env = import.meta.env.VITE_SITE_URL;
  return (env ?? config.siteUrl).replace(/\/$/, "");
}

export function getFullAddress() {
  const { street, neighborhood, city, state } = config.location;
  return `${street} - ${neighborhood}, ${city}, ${state}`;
}

export function getGoogleMapsUrl() {
  const q = encodeURIComponent(config.location.mapsQuery);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export function getGoogleMapsEmbedUrl() {
  const q = encodeURIComponent(config.location.mapsQuery);
  return `https://maps.google.com/maps?q=${q}&hl=pt&z=16&output=embed`;
}

export function getWhatsAppUrl(message = config.whatsapp.defaultMessage) {
  return `https://wa.me/${config.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

export { config };
