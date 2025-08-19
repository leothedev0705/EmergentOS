"use client";

import { useEffect } from 'react';

export function Analytics() {
  useEffect(() => {
    // Basic analytics hook stub using window.dataLayer
    (window as any).dataLayer = (window as any).dataLayer || [];
    (window as any).dataLayer.push({ event: 'pageview' });
  }, []);
  return null;
}



