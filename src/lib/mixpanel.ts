// lib/mixpanel.ts
'use client';

import mixpanel from 'mixpanel-browser';

const MIXPANEL_TOKEN = '16e23cfb5424674257e10f81544947d4';

export function initMixpanel() {
  if (typeof window !== 'undefined') {
    mixpanel.init(MIXPANEL_TOKEN, {
      debug: process.env.NODE_ENV === 'development',
      track_pageview: true,
      persistence: 'localStorage',
      autocapture: true,
    });

    // Register super properties attached to every event
    mixpanel.register({
      platform: 'web',
      is_logged_in: false,
    });

    // Capture UTM params and attach to all events + user profile (first-touch only)
    const urlParams = new URLSearchParams(window.location.search);
    const utmProps: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => {
      const v = urlParams.get(k);
      if (v) utmProps[k] = v;
    });
    if (Object.keys(utmProps).length > 0) {
      mixpanel.register(utmProps);
      mixpanel.people.set_once(utmProps);
    }
  }
}

export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined') {
    mixpanel.track(eventName, properties);
  }
}

// For new users only (first-ever signup) — links anonymous events to the new identity.
// alias() must only be called ONCE per user, ever. Never call on re-login.
export function signUpUser(userId: string, userProperties: Record<string, any>) {
  if (typeof window !== 'undefined') {
    mixpanel.alias(userId);
    mixpanel.identify(userId);
    mixpanel.people.set(userProperties);
    mixpanel.people.set_once({
      $created: new Date().toISOString(),
      signup_date: new Date().toISOString(),
    });
    mixpanel.register({ is_logged_in: true });
  }
}

// For returning users (login) — re-identifies without alias.
export function identifyUser(userId: string, userProperties: Record<string, any>) {
  if (typeof window !== 'undefined') {
    mixpanel.identify(userId);
    mixpanel.people.set(userProperties);
    mixpanel.register({ is_logged_in: true });
  }
}

export function resetMixpanel() {
  if (typeof window !== 'undefined') {
    mixpanel.reset();
    mixpanel.register({ is_logged_in: false });
  }
}

export { mixpanel };
