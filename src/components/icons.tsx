import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, "aria-hidden": true } as const;

export const PhoneIcon = (p: P) => (<svg {...base} {...p}><path d="M5 3.500h4l1.700 4.700-2.300 1.600a13 13 0 0 0 5.800 5.800l1.600-2.300 4.700 1.700v4c0 .8-.7 1.500-1.500 1.500C11 20.500 3.500 13 3.500 5c0-.8.7-1.500 1.500-1.500z" /></svg>);
export const PinIcon = (p: P) => (<svg {...base} {...p}><path d="M12 21.500s7-6.200 7-11.700a7 7 0 1 0-14 0c0 5.500 7 11.700 7 11.700z" /><circle cx="12" cy="9.700" r="2.500" /></svg>);
export const CloseIcon = (p: P) => (<svg {...base} {...p}><path d="M5 5l14 14M19 5L5 19" /></svg>);
export const PlusIcon = (p: P) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
export const MinusIcon = (p: P) => (<svg {...base} {...p}><path d="M5 12h14" /></svg>);
export const MenuIcon = (p: P) => (<svg {...base} {...p}><path d="M3 7.500h18M3 16.500h18" /></svg>);
export const DownIcon = (p: P) => (<svg {...base} {...p}><path d="M6 9.500l6 6 6-6" /></svg>);
export const PrevIcon = (p: P) => (<svg {...base} {...p}><path d="M14.500 5l-7 7 7 7" /></svg>);
export const NextIcon = (p: P) => (<svg {...base} {...p}><path d="M9.500 5l7 7-7 7" /></svg>);
export const ExpandIcon = (p: P) => (<svg {...base} {...p}><path d="M4 9.500V4h5.500M20 9.500V4h-5.500M4 14.500V20h5.500M20 14.500V20h-5.500" /></svg>);
export const ListIcon = (p: P) => (<svg {...base} {...p}><path d="M4 6h16M4 12h16M4 18h10" /></svg>);
export const WhatsAppIcon = (p: P) => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.700-6.100c-.3-.1-1.500-.8-1.800-.9-.2-.1-.4-.1-.6.100l-.8 1c-.1.2-.3.200-.5.100-1.500-.7-2.500-1.400-3.500-3.100-.3-.5.300-.4.700-1.400.1-.2 0-.3 0-.5l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.9 1-1 2.200-.3 3.600 1.300 2.500 3 4 5.400 5 1.800.8 2.500.8 3.400.7.500-.1 1.500-.6 1.800-1.200.2-.6.200-1.100.1-1.200-.1-.1-.3-.2-.5-.3z" />
  </svg>
);
export const Star = ({ on }: { on: boolean }) => (<svg width={18} height={18} viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} aria-hidden><path d="M12 3l2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z" /></svg>);
