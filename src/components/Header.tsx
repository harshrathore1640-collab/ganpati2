"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, quoteHref } from "@/data/nav";
import { site } from "@/data/site";
import { Logo } from "./Logo";
import { CloseIcon, DownIcon, MenuIcon, PhoneIcon } from "./icons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    dialog.current?.close();
  };

  const active = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-300 ${
        overHero ? "on-dark bg-transparent text-ivory" : "bg-ivory text-umber shadow-[0_1px_0_rgb(52_34_26/.14)]"
      }`}
    >
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" aria-label="Ganpati Sandstone, home" onClick={closeAll}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => item.children && setOpenMenu(null)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpenMenu(null);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu((m) => (m === item.label ? null : m));
                }}
              >
                <span className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`block whitespace-nowrap py-2.5 pl-2.5 text-[1rem] underline-offset-8 hover:underline aria-[current=page]:underline ${item.children ? "pr-1" : "pr-2.5"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-expanded={openMenu === item.label}
                      aria-label={`Show ${item.label} menu`}
                      onClick={() => setOpenMenu((m) => (m === item.label ? null : item.label))}
                      className="grid h-10 w-6 place-items-center"
                    >
                      <DownIcon width={15} height={15} className={`transition-transform ${openMenu === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </span>
                {item.children && openMenu === item.label && (
                  <ul className="absolute left-0 top-full w-72 border-t-2 border-gold bg-ivory py-3 text-umber shadow-[0_24px_50px_-20px_rgb(28_21_18/.45)]">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <Link href={c.href} onClick={closeAll} className="block px-5 py-2 hover:bg-linen">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="ml-3">
              <Link href={quoteHref} onClick={closeAll} className={`btn !min-h-11 whitespace-nowrap !px-5 !py-2 ${overHero ? "btn-light" : "btn-clay"}`}>
                Request a Quote
              </Link>
            </li>
          </ul>
        </nav>

        <button type="button" onClick={() => dialog.current?.showModal()} aria-label="Open menu" className="-mr-2 grid h-12 w-12 place-items-center xl:hidden">
          <MenuIcon width={28} height={28} />
        </button>
      </div>

      <dialog ref={dialog} aria-label="Menu" className="full on-dark bg-umber text-ivory">
        <div className="grain flex min-h-full flex-col">
          <div className="wrap flex h-[4.75rem] shrink-0 items-center justify-between">
            <Logo />
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close menu" className="-mr-2 grid h-12 w-12 place-items-center">
              <CloseIcon width={26} height={26} />
            </button>
          </div>
          <nav aria-label="Mobile" className="wrap flex-1 pb-6 pt-4">
            <ul>
              {nav.map((item) => (
                <li key={item.label} className="border-b border-ivory/15">
                  {item.children ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 font-display text-[1.6rem] leading-tight [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <DownIcon className="transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="pb-4">
                        {item.children.map((c) => (
                          <li key={c.label}>
                            <Link href={c.href} onClick={closeAll} className="block py-2 text-[1.05rem] text-ivory/85">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href} onClick={closeAll} className="block py-3.5 font-display text-[1.6rem] leading-tight">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="wrap grid gap-3 pb-8">
            <Link href={quoteHref} onClick={closeAll} className="btn btn-light">
              Request a Quote
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="btn btn-line">
              <PhoneIcon /> {site.phones[0].label}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
