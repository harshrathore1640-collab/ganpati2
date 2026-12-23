import { createHmac, timingSafeEqual } from "node:crypto";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Enquiries", robots: { index: false, follow: false } };

const COOKIE = "ganpati_admin";
const sign = (secret: string, value: string) => createHmac("sha256", secret).update(value).digest();
const same = (a: Buffer, b: Buffer) => a.length === b.length && timingSafeEqual(a, b);

async function login(form: FormData) {
  "use server";
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) notFound();
  const given = String(form.get("password") ?? "");
  await new Promise((r) => setTimeout(r, 600)); // slows down guessing
  if (!same(sign(secret, given), sign(secret, secret))) redirect("/admin/enquiries?error=1");
  (await cookies()).set(COOKIE, sign(secret, "session").toString("hex"), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/admin", maxAge: 60 * 60 * 24 * 7 });
  redirect("/admin/enquiries");
}

/** Private list of website enquiries. Off (404) until ADMIN_PASSWORD is set. */
export default async function AdminEnquiries({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) notFound();
  const token = (await cookies()).get(COOKIE)?.value ?? "";
  if (!same(Buffer.from(token, "hex"), sign(secret, "session"))) {
    const { error } = await searchParams;
    return (
      <form action={login} className="wrap max-w-md pb-32 pt-40">
        <h1 className="t-2">Enquiries</h1>
        <label htmlFor="password" className="mt-8 block font-medium">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="field mt-1.5" />
        {error && <p role="alert" className="mt-2 text-[#a4231b]">That password is not correct.</p>}
        <button className="btn btn-clay mt-5">Sign in</button>
      </form>
    );
  }
  const rows = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(200);
  return (
    <div className="wrap pb-28 pt-36">
      <h1 className="t-2">Enquiries</h1>
      <p className="mt-3 text-soft">{rows.length ? `Latest ${rows.length}, newest first.` : "No enquiries yet. New ones from the website will appear here."}</p>
      <ul className="mt-10 border-t border-umber/25">
        {rows.map((r) => (
          <li key={r.id} className="grid gap-x-10 gap-y-2 border-b border-umber/25 py-6 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2 className="t-3">{r.name}</h2>
              <p><a className="link" href={`tel:${r.mobile.replace(/[^\d+]/g, "")}`}>{r.mobile}</a>{r.email && <>, <a className="link break-all" href={`mailto:${r.email}`}>{r.email}</a></>}</p>
              <p className="text-soft">{r.customerType}, {r.city}</p>
              <p className="text-soft">{r.reference}, {r.createdAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}</p>
            </div>
            <div>
              <p><strong className="font-semibold">{r.work}</strong> in {r.stone}</p>
              <p className="text-soft">{[r.measurements, r.quantity, r.designRef].filter(Boolean).join(" / ")}</p>
              <p className="mt-2 whitespace-pre-line break-words">{r.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
