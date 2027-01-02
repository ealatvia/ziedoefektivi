'use client';

// The Google Tag Manager snippet itself is in the <head> of src/app/layout.js.

/**
 * @param {'granted' | 'denied'} value
 */
export const googleConsent = (value) => {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });
};

export const googleEvent = (name, params = {}) => {
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('event', name, params);
};
