// lib/mixpanel.ts
'use client';

import mixpanel from 'mixpanel-browser';

const MIXPANEL_TOKEN = '16e23cfb5424674257e10f81544947d4';

// Initialize Mixpanel with autocapture enabled
export function initMixpanel() {
  if (typeof window !== 'undefined') {
    mixpanel.init(MIXPANEL_TOKEN, {
      debug: process.env.NODE_ENV === 'development', // Enable debug in dev mode
      track_pageview: true, // Auto-track page views
      persistence: 'localStorage', // Store data in localStorage
      autocapture: true, // ✅ Enable autocapture for all interactions
    });
    
    console.log('Mixpanel initialized with autocapture enabled');
  }
}

// Track custom events
export function trackEvent(eventName: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined') {
    mixpanel.track(eventName, properties);
    console.log('Mixpanel event tracked:', eventName, properties);
  }
}


// Identify user after login
export function identifyUser(userId: string, userProperties: Record<string, any>) {
  if (typeof window !== 'undefined') {
    // First, alias to link anonymous events to this user
    mixpanel.alias(userId);
    
    // Then identify the user
    mixpanel.identify(userId);
    
    // Set user properties
    mixpanel.people.set(userProperties);
    
    console.log('Mixpanel user identified:', userId, userProperties);
  }
}

// Reset on logout
export function resetMixpanel() {
  if (typeof window !== 'undefined') {
    mixpanel.reset();
    console.log('Mixpanel reset');
  }
}

export { mixpanel };
