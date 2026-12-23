import { PlusIcon } from "./icons";

export function FaqList({ items, name }: { items: { q: string; a: string }[]; name: string }) {
  return (
    <div className="faq border-t border-umber/20">
      {items.map((f, i) => (
        <details key={f.q} name={name} open={i === 0} className="border-b border-umber/20">
          <summary className="flex items-start justify-between gap-5 py-5 hover:text-clay">
            <h3 className="text-[1.22rem] leading-snug sm:text-[1.4rem]">{f.q}</h3>
            <PlusIcon className="plus mt-1 shrink-0" />
          </summary>
          <p className="max-w-[68ch] pb-6 pr-8 text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
