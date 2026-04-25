import React, { useEffect, useState, useRef } from 'react';
import { motion, animate } from 'framer-motion';

/**
 * AnimatedNumber: Counter-style rolling animation with transparency fades.
 * Optimized for intentional, high-visibility updates.
 */
export const AnimatedNumber = ({ value, precision = 1 }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isUpdating, setIsUpdating] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      setIsUpdating(true);

      const controls = animate(displayValue, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (latest) => setDisplayValue(latest),
        onComplete: () => setIsUpdating(false)
      });

      prevValue.current = value;
      return () => controls.stop();
    }
  }, [value]);

  return (
    <motion.span
      animate={{
        opacity: isUpdating ? [1, 0.4, 1] : 1,
        scale: isUpdating ? [1, 1.05, 1] : 1
      }}
      transition={{
        duration: 0.8,
        repeat: isUpdating ? Infinity : 0,
        ease: "easeInOut"
      }}
      className="inline-block font-bold tracking-tighter text-white"
    >
      {Number(displayValue).toFixed(precision)}
    </motion.span>
  );
};

/**
 * Data Interpreter: Converts raw sensor values to human-readable status.
 */
export const interpretData = (type, value, settings) => {
  if (type === 'temperature') {
    if (value > settings.tempHigh) return { text: 'High Heat', color: 'text-alert' };
    if (value < settings.tempLow) return { text: 'Cold', color: 'text-accent-blue' };
    return { text: 'Optimal', color: 'text-success' };
  }
  if (type === 'humidity') {
    if (value > settings.humHigh) return { text: 'Very Humid', color: 'text-accent-blue' };
    if (value < settings.humLow) return { text: 'Dry Air', color: 'text-alert-orange' };
    return { text: 'Comfortable', color: 'text-success' };
  }
  if (type === 'light') {
    if (value > settings.lightBright) return { text: 'Direct Sun', color: 'text-accent-cyan' };
    if (value < settings.lightDark) return { text: 'Total Dark', color: 'text-slate-500' };
    return { text: 'Ambient', color: 'text-success' };
  }
  if (type === 'rssi') {
    if (value > -70) return { text: 'Strong Signal', color: 'text-success' };
    if (value > -100) return { text: 'Good Signal', color: 'text-accent-cyan' };
    if (value > -120) return { text: 'Weak Signal', color: 'text-alert-orange' };
    return { text: 'Critical', color: 'text-alert' };
  }
  if (type === 'snr') {
    if (value > 5) return { text: 'Clear Signal', color: 'text-success' };
    if (value > 0) return { text: 'Stable Signal', color: 'text-accent-cyan' };
    if (value > -10) return { text: 'Noisy Signal', color: 'text-alert-orange' };
    return { text: 'Corrupted Signal', color: 'text-alert' };
  }
  return { text: 'Unknown', color: 'text-slate-500' };
};

/**
 * RelativeTime: Shows "x sec ago"
 */
export const RelativeTime = ({ timestamp }) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const update = () => setSeconds(Math.floor((Date.now() - timestamp) / 1000));
    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, [timestamp]);

  if (!timestamp || timestamp === 0) return 'Never';
  if (seconds < 15) return 'Just now';
  if (seconds < 60) return `${Math.floor(seconds / 15) * 15}s ago`;
  return `${Math.floor(seconds / 60)}m ago`;
};
