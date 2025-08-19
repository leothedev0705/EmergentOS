"use client";

import { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';
import { useInView } from 'framer-motion';
import { useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';

type LottiePlayerProps = {
  src?: string;
  json?: object;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
  rendererSettings?: object;
  onComplete?: () => void;
  onLoopComplete?: () => void;
};

export function LottiePlayer({
  src,
  json,
  className,
  loop = true,
  autoplay = true,
  style,
  rendererSettings,
  onComplete,
  onLoopComplete,
}: LottiePlayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  const prefersReducedMotion = useReducedMotion();
  const [animationData, setAnimationData] = useState<object | null>(json || null);
  
  // If json is provided directly, use it
  useEffect(() => {
    if (json) {
      setAnimationData(json);
    }
  }, [json]);
  
  // If src is provided, fetch the JSON
  useEffect(() => {
    if (!src || json) return;
    
    const fetchData = async () => {
      try {
        const response = await fetch(src);
        const data = await response.json();
        setAnimationData(data);
      } catch (error) {
        console.error('Error loading Lottie animation:', error);
      }
    };
    
    fetchData();
  }, [src, json]);
  
  // Handle reduced motion preference
  const shouldPlay = autoplay && isInView && !prefersReducedMotion;
  
  if (!animationData) {
    return <div className={cn("flex items-center justify-center", className)} ref={ref} />;
  }
  
  return (
    <div ref={ref} className={cn("lottie-container", className)}>
      <Lottie
        animationData={animationData}
        loop={loop}
        autoplay={shouldPlay}
        style={style}
        rendererSettings={rendererSettings}
        onComplete={onComplete}
        onLoopComplete={onLoopComplete}
      />
    </div>
  );
}