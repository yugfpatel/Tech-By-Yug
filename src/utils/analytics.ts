const GA_MEASUREMENT_ID = 'G-SFLY593HB4';
const GA_SCRIPT_ID = 'techbyyug-ga-script';
const GTM_CONTAINER_ID = 'GTM-KGRPG7BX';
const GTM_SCRIPT_ID = 'techbyyug-gtm-script';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let isConfigured = false;

/**
 * Loads Google Analytics only after explicit user consent.
 */
export function enableAnalytics(): void {
  if (typeof window === 'undefined') return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
  window.dataLayer = window.dataLayer || [];

  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer.push(args);
    };
  }

  if (!document.getElementById(GTM_SCRIPT_ID)) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.id = GTM_SCRIPT_ID;
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;
    document.head.appendChild(gtmScript);
  }

  if (!document.getElementById(GA_SCRIPT_ID)) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);
  }

  if (!isConfigured) {
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      anonymize_ip: true,
      cookie_flags: 'SameSite=Lax;Secure',
    });
    isConfigured = true;
  }
}

/**
 * Disables Google Analytics tracking and removes GA cookies when consent is declined or revoked.
 */
export function disableAnalytics(): void {
  if (typeof window === 'undefined') return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;

  // Best-effort removal of Google Analytics cookies on current domain
  const cookies = document.cookie ? document.cookie.split(';') : [];
  for (const cookie of cookies) {
    const name = cookie.split('=')[0]?.trim();
    if (name && (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name === '_gat')) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${window.location.hostname}; SameSite=Lax`;
    }
  }
}
