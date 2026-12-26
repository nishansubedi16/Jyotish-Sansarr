# Jyotish Sansar – landing page and dashboard analytics update

## Landing page
- Added an Explore the wisdom of Jyotish feature section immediately below the existing Gau Mata donation banner.
- Added responsive feature cards linking to Panchanga, Kundali, consultations and books, plus a compact trust strip.
- Existing Hero and Gau Mata banner components were not changed.

## Admin dashboard
- Added an appointment status bar chart using the appointment records returned by the existing admin appointments API.
- Shows pending, confirmed, completed and cancelled/rejected counts.

## Astrologer dashboard
- Added a personal consultation status bar chart using the existing astrologer appointments API.
- Shows pending, confirmed, completed and cancelled/rejected counts for that astrologer's assigned appointments.

Charts are based on live API response data, not hard-coded sample values. No database schema or API endpoint changes were made.
