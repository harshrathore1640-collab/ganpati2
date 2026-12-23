import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { locations, site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How Ganpati Sandstone and Ganpati Granite collect, use and protect the details you share through this website, by phone or on WhatsApp.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <div className="pt-[4.75rem]">
      <div className="wrap pb-28 pt-8">
        <Breadcrumbs trail={[{ name: "Privacy Policy", path: "/privacy-policy" }]} />
        <h1 className="t-1 mt-12">Privacy Policy</h1>
        <div className="prose-stone mt-8 [&_h2]:text-[1.7rem] [&_h2]:!mt-10">
          <p className="lead">We ask only for what we need to answer your enquiry. We do not sell your details or use them for advertising.</p>
          <h2>What we collect</h2>
          <p>When you send the enquiry form, we store your name, mobile number, city, customer type and project details. Email, measurements, quantity and design reference are stored if you give them. If you call or message us, we also receive what you share there.</p>
          <h2>How we use it</h2>
          <p>We use these details to reply to you, prepare a quotation, and complete an order if you place one.</p>
          <h2>Who else is involved</h2>
          <p>WhatsApp messages are handled by WhatsApp under its own terms. The maps and reviews on this site come from Google, which may receive your IP address and set its own cookies when a map loads. Our hosting provider processes data on our behalf, and may keep short technical logs for security.</p>
          <h2>Cookies</h2>
          <p>We do not use advertising or analytics cookies. Content from Google Maps may set cookies controlled by Google.</p>
          <h2>How long we keep it</h2>
          <p>We keep enquiries for as long as we need them to deal with your project and meet legal or accounting duties. You can ask us to delete yours sooner.</p>
          <h2>Your choices</h2>
          <p>You can ask to see, correct or delete the details we hold, or withdraw your consent. Call {site.phones.map((p) => p.label).join(" or ")}, or write to {site.name}, {locations[0].street}, {locations[0].town}, India.</p>
          <h2>Changes</h2>
          <p>If this policy changes, the new version will appear on this page.</p>
        </div>
      </div>
    </div>
  );
}
