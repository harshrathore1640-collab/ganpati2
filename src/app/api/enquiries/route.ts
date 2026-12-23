import { randomInt } from "node:crypto";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { validateEnquiry } from "@/lib/enquiry";

export const dynamic = "force-dynamic";

const WINDOW = 10 * 60 * 1000;
const LIMIT = 6;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

// No 0/O or 1/I, so the number is easy to read out on a call.
const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const newReference = () => `GE-${Array.from({ length: 6 }, () => chars[randomInt(chars.length)]).join("")}`;

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return Response.json({ message: "That enquiry is too long. Please shorten the description." }, { status: 413 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ message: "We could not read the form. Please try again." }, { status: 400 });
  }
  // Hidden field that people never see. Bots that fill it are ignored.
  if (typeof body === "object" && body !== null && (body as { website?: string }).website) return Response.json({ reference: newReference() }, { status: 201 });

  const { values, errors } = validateEnquiry(body);
  if (Object.keys(errors).length) return Response.json({ message: "Please check the highlighted fields.", errors }, { status: 422 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return Response.json({ message: "Several enquiries have already come from this connection. Please wait a few minutes, or send it on WhatsApp." }, { status: 429 });

  try {
    const reference = newReference();
    await db.insert(enquiries).values({
      ...values,
      reference,
      email: values.email || null,
      measurements: values.measurements || null,
      quantity: values.quantity || null,
      designRef: values.designRef || null,
    });
    return Response.json({ reference }, { status: 201 });
  } catch (e) {
    console.error("Enquiry could not be saved", e);
    return Response.json({ message: "We could not save your enquiry just now. Your details are still in the form, so you can send them on WhatsApp instead." }, { status: 500 });
  }
}
