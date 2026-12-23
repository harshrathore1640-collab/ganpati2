"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { site, whatsappLink } from "@/data/site";
import { customerTypes, enquiryMessage, stoneOptions, validateEnquiry, workOptions, type EnquiryErrors, type EnquiryInput } from "@/lib/enquiry";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const blank: EnquiryInput = { name: "", mobile: "", email: "", city: "", customerType: "", stone: "", work: "", measurements: "", quantity: "", description: "", designRef: "" };
type Key = keyof EnquiryInput;

export function EnquiryForm() {
  const params = useSearchParams();
  const pick = (v: string | null, list: string[]) => (v && list.includes(v) ? v : "");
  const [v, setV] = useState<EnquiryInput>(() => ({
    ...blank,
    stone: pick(params.get("stone"), stoneOptions),
    work: pick(params.get("work"), workOptions),
    designRef: (params.get("ref") ?? "").slice(0, 160),
  }));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [problem, setProblem] = useState("");
  const [reference, setReference] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const change = (k: Key, value: string) => {
    setV((p) => ({ ...p, [k]: value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const fail = (e: EnquiryErrors) => {
    setErrors(e);
    const first = (Object.keys(blank) as Key[]).find((k) => e[k]);
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    setProblem("");
    const check = validateEnquiry(v);
    if (Object.keys(check.errors).length) return fail(check.errors);
    setStatus("sending");
    try {
      const website = (form.current?.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...check.values, website }) });
      const data = (await res.json().catch(() => ({}))) as { reference?: string; message?: string; errors?: EnquiryErrors };
      if (!res.ok || !data.reference) {
        setStatus("idle");
        if (data.errors) fail(data.errors);
        setProblem(data.message ?? "Something went wrong on our side. Please send your enquiry on WhatsApp instead.");
        return;
      }
      setReference(data.reference);
      setStatus("done");
    } catch {
      setStatus("idle");
      setProblem("We could not reach the server. Check your connection, or send your enquiry on WhatsApp instead.");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="border-l-4 border-clay bg-ivory p-6 sm:p-10">
        <h3 className="t-3">Thank you, {v.name.split(" ")[0]}. Your enquiry is saved.</h3>
        <p className="mt-3">Your enquiry number is <strong className="font-semibold">{reference}</strong>.</p>
        <p className="mt-3 max-w-[54ch]">For the quickest reply, send the same details to us on WhatsApp. The message is already written. You can attach your drawing or photographs there too.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink(enquiryMessage(v, reference))} target="_blank" rel="noopener" className="btn btn-clay"><WhatsAppIcon /> Send on WhatsApp</a>
          <a href={`tel:${site.phones[0].tel}`} className="btn btn-line"><PhoneIcon /> Call {site.phones[0].label}</a>
        </div>
        <button type="button" className="link mt-6 py-1" onClick={() => { setV(blank); setStatus("idle"); }}>Send another enquiry</button>
      </div>
    );
  }

  const field = (k: Key, label: string, opts: { type?: string; required?: boolean; hint?: string; placeholder?: string; autoComplete?: string; inputMode?: "tel" | "email"; options?: string[]; area?: boolean; wide?: boolean } = {}) => {
    const described = [opts.hint && `${k}-hint`, errors[k] && `${k}-error`].filter(Boolean).join(" ") || undefined;
    const common = { id: k, name: k, value: v[k], "aria-invalid": errors[k] ? true : undefined, "aria-describedby": described, "aria-required": opts.required || undefined, className: "field mt-1.5" };
    return (
      <div className={opts.wide ? "sm:col-span-2" : ""}>
        <label htmlFor={k} className="font-medium">{label}{!opts.required && <span className="font-normal text-soft"> (optional)</span>}</label>
        {opts.hint && <p id={`${k}-hint`} className="text-[0.95rem] leading-snug text-soft">{opts.hint}</p>}
        {opts.options ? (
          <select {...common} onChange={(e) => change(k, e.target.value)}>
            <option value="">Please choose</option>
            {opts.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        ) : opts.area ? (
          <textarea {...common} rows={5} onChange={(e) => change(k, e.target.value)} />
        ) : (
          <input {...common} type={opts.type ?? "text"} inputMode={opts.inputMode} autoComplete={opts.autoComplete ?? "off"} placeholder={opts.placeholder} onChange={(e) => change(k, e.target.value)} />
        )}
        {errors[k] && <p id={`${k}-error`} className="mt-1.5 text-[0.95rem] font-medium text-[#a4231b]">{errors[k]}</p>}
      </div>
    );
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
      {field("name", "Full name", { required: true, autoComplete: "name" })}
      {field("mobile", "Mobile number", { required: true, type: "tel", inputMode: "tel", autoComplete: "tel" })}
      {field("email", "Email address", { type: "email", inputMode: "email", autoComplete: "email" })}
      {field("city", "City and location", { required: true, autoComplete: "address-level2" })}
      {field("customerType", "I am a", { required: true, options: customerTypes })}
      {field("stone", "Stone", { required: true, options: stoneOptions })}
      {field("work", "Required stonework", { required: true, options: workOptions })}
      {field("designRef", "Design reference", { placeholder: "For example GS-CH-01" })}
      {field("measurements", "Approximate measurements", { placeholder: "For example 3.5 × 7 ft opening, 9 in wall" })}
      {field("quantity", "Quantity", { placeholder: "For example 6 frames or 1,200 sq ft" })}
      {field("description", "Project description", { required: true, area: true, wide: true, hint: "What are you building, and when do you need the stone?" })}
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        {problem && (
          <div role="alert" className="mb-5 border-l-4 border-[#a4231b] bg-ivory p-4">
            <p>{problem}</p>
            <a href={whatsappLink(enquiryMessage(validateEnquiry(v).values))} target="_blank" rel="noopener" className="link mt-1 inline-block py-1 font-medium">Send these details on WhatsApp</a>
          </div>
        )}
        <button type="submit" disabled={status === "sending"} className="btn btn-clay w-full disabled:opacity-60 sm:w-auto">{status === "sending" ? "Sending…" : "Send enquiry"}</button>
        <p className="mt-4 text-[0.95rem] text-soft">We use these details only to answer your enquiry. See our <a href="/privacy-policy" className="link">privacy policy</a>.</p>
      </div>
    </form>
  );
}
