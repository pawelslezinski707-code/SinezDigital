"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

// Telefon obraca się za myszą; na dotyku i przy ograniczonym ruchu stoi lekko bokiem.
function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  event.currentTarget.style.setProperty("--ry", `${x * 30}deg`);
  event.currentTarget.style.setProperty("--rx", `${y * -20}deg`);
}

function reset(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--ry");
  event.currentTarget.style.removeProperty("--rx");
}

export function Phone() {
  return (
    <div
      onPointerMove={tilt}
      onPointerLeave={reset}
      className="mx-auto p-4 [perspective:1000px] motion-safe:animate-[rise_700ms_cubic-bezier(0.22,1,0.36,1)]"
    >
      <div className="relative w-64 overflow-hidden rounded-[2.75rem] border-8 border-ink bg-[#f6f4f0] [box-shadow:0_0_0_2px_#7f93a4,10px_10px_0_2px_#3d5162,24px_40px_60px_rgb(0_0_0/0.45)] transition-transform duration-200 ease-out [transform:rotateX(var(--rx,4deg))_rotateY(var(--ry,-14deg))] sm:w-80">
        <div
          aria-hidden
          className="absolute top-0 left-1/2 z-10 h-6 w-28 -translate-x-1/2 rounded-b-2xl bg-ink sm:w-36"
        />
        <div className="relative mt-7 aspect-[1/2]">
          <Image
            src="/portfolio/hablamos-telefon.jpg"
            alt="Aplikacja Hablamos na telefonie"
            fill
            priority
            sizes="20rem"
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
