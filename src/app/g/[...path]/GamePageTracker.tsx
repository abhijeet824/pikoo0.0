'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/mixpanel';

export default function GamePageTracker({ pikooId }: { pikooId: string }) {
  useEffect(() => {
    trackEvent('Experience Played', {
      pikoo_id: pikooId,
      referrer: document.referrer || 'direct',
    });
  }, [pikooId]);

  return null;
}
