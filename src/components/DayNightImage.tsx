"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// A photo with a day and a night version: the day one is served, and after
// mount the night one takes over between 19:00 and 07:00 local time. With no
// night photo it is a plain image.
export const isNight = (hour: number) => hour < 7 || hour >= 19;

export default function DayNightImage({
  day,
  night,
  alt,
  sizes,
  priority,
  className = "object-cover",
  style,
}: {
  day: string;
  night: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [src, setSrc] = useState(day);
  useEffect(() => {
    if (night && isNight(new Date().getHours())) setSrc(night);
  }, [night]);
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} draggable={false} className={className} style={style} />;
}
