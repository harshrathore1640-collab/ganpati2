"use client";

import Image from "next/image";
import { useState } from "react";

export function FinishViewer({ set, stone, finishes }: { set: string; stone: string; finishes: { name: string; text: string }[] }) {
  const [i, setI] = useState(0);
  const slug = (n: string) => n.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden bg-soft lg:aspect-[5/4]">
        {finishes.map((f, n) => (
          <Image key={f.name} src={`/images/${set}-granite-finish-${slug(f.name)}.webp`} alt={n === i ? `${stone} with a ${f.name.toLowerCase()} finish, simulated` : ""} aria-hidden={n !== i} fill sizes="(min-width: 64rem) 45vw, 100vw" className={`object-cover transition-opacity duration-500 ${n === i ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
      <div>
        <div role="group" aria-label="Choose a finish">
          {finishes.map((f, n) => (
            <button key={f.name} type="button" aria-pressed={n === i} onClick={() => setI(n)} className="group block w-full border-t border-umber/20 py-4 text-left last:border-b">
              <span className="font-display text-2xl leading-tight group-hover:text-clay group-aria-pressed:text-clay">{f.name}</span>
              <span className="mt-1 block text-soft">{f.text}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-[0.95rem] text-soft">Finishes shown are digital simulations. Please judge the final look on a physical sample.</p>
      </div>
    </div>
  );
}
