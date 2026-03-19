"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { EVENT } from "@/lib/constants";

function calculateTimeLeft() {
  const diff = EVENT.startDate.getTime() - new Date().getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center w-[70px] h-[80px] sm:w-[85px] sm:h-[95px] md:w-[110px] md:h-[120px] border border-gold-500/20 rounded-xl bg-white/[0.04] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <span className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tabular-nums">
        {String(value).padStart(2, "0")}
      </span>
      <span className="section-label text-[9px] sm:text-[10px] md:text-[11px] mt-1">
        {label}
      </span>
    </div>
  );
}

function Separator() {
  return (
    <span className="countdown-separator text-2xl md:text-3xl text-gold-500/60 font-light self-center">
      :
    </span>
  );
}

export default function CountdownTimer() {
  const [time, setTime] = useState(calculateTimeLeft);
  const mounted = useIsMounted();

  useEffect(() => {
    const timer = setInterval(() => setTime(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const boxes = [
    { value: mounted ? time.days : 0, label: "Days" },
    { value: mounted ? time.hours : 0, label: "Hours" },
    { value: mounted ? time.minutes : 0, label: "Min" },
    { value: mounted ? time.seconds : 0, label: "Sec" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 md:gap-3">
      {boxes.map((box, i) => (
        <div key={box.label} className="contents">
          <CountdownBox value={box.value} label={box.label} />
          {i < boxes.length - 1 && <Separator />}
        </div>
      ))}
    </div>
  );
}
