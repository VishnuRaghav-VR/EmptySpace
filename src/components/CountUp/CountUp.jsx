import { useEffect, useMemo, useRef, useState } from "react";

function parseValue(value) {
  const text = String(value);
  const match = text.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numberText, suffix] = match;
  const target = Number(numberText.replace(/,/g, ""));
  if (!Number.isFinite(target)) return null;
  const decimals = (numberText.split(".")[1] || "").length;
  return { prefix, suffix, target, decimals };
}

function formatNumber(amount, decimals) {
  return amount.toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Animates the first number found in `value` from 0 up to its target the
 * first time it scrolls into view. Prefixes/suffixes (₹, +, Cr, %) stay put.
 */
export default function CountUp({ value, duration = 1600, className }) {
  const ref = useRef(null);
  const parsed = useMemo(() => parseValue(value), [value]);
  const [display, setDisplay] = useState(() =>
    parsed ? `${parsed.prefix}${formatNumber(0, parsed.decimals)}${parsed.suffix}` : value
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || !parsed) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return undefined;
    }

    let frame = 0;
    let started = false;
    let startTime = 0;

    const step = (now) => {
      if (!startTime) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(
        `${parsed.prefix}${formatNumber(parsed.target * eased, parsed.decimals)}${parsed.suffix}`
      );
      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      } else {
        setDisplay(value);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            observer.disconnect();
            frame = window.requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [parsed, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
