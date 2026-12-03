/**
 * Google Ads conversion tracking.
 *
 * Fill these in from Google Ads → Goals → Conversions → (conversion) → Tag setup →
 * "Install the tag yourself": the ID looks like "AW-123456789" and each conversion has a
 * label like "AbCdEfGhIjk". While the ID is empty, nothing is sent to Google Ads.
 */
export const GOOGLE_ADS_ID = '';

export const GOOGLE_ADS_CONVERSION_LABELS = {
  /** Contact form sent successfully (primary conversion). */
  lead: '',
  /** Click on a phone number (optional, secondary conversion). */
  phoneClick: '',
  /** Click on an email address (optional, secondary conversion). */
  emailClick: '',
} as const;
