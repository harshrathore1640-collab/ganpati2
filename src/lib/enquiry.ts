export const customerTypes = ["Homeowner", "Architect", "Interior designer", "Builder", "Contractor", "Commercial developer", "Stone dealer", "Retail customer", "Wholesale customer", "Other"];
export const stoneOptions = ["Not sure yet", "Bijoliya Stone (Bhilwara Stone)", "Granite", "Rajasthan Black Granite", "P White Granite", "Jodhpur Sandstone"];
export const workOptions = ["Stone supply only", "Stone Chaukhat", "Stone Door Frames", "Stone Window Frames", "Residential Front Elevations", "Commercial Elevations", "Stone Entrance Gates", "Architectural Stone Pillars", "Mandir Stonework", "CNC Stone Designs", "Decorative Stone Carving", "Custom Architectural Stonework", "Flooring, steps or counters"];

export type EnquiryInput = {
  name: string; mobile: string; email: string; city: string; customerType: string; stone: string; work: string;
  measurements: string; quantity: string; description: string; designRef: string;
};
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const max: Record<keyof EnquiryInput, number> = { name: 100, mobile: 20, email: 160, city: 120, customerType: 60, stone: 80, work: 80, measurements: 300, quantity: 120, description: 3000, designRef: 160 };

/** Shared by the form and the API, so both apply the same rules. */
export function validateEnquiry(raw: unknown): { values: EnquiryInput; errors: EnquiryErrors } {
  const src = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const values = {} as EnquiryInput;
  const errors: EnquiryErrors = {};
  for (const k of Object.keys(max) as (keyof EnquiryInput)[]) {
    const v = src[k];
    // Strip control characters except line breaks.
    values[k] = (typeof v === "string" ? v : "").replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, " ").trim();
    if (values[k].length > max[k]) errors[k] = `Please keep this under ${max[k]} characters.`;
  }
  if (values.name.length < 2) errors.name = "Enter your full name.";
  const digits = values.mobile.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(values.mobile) || digits.length < 10 || digits.length > 15) errors.mobile = "Enter a valid mobile number with at least 10 digits.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Check the email address, for example name@example.com.";
  if (values.city.length < 2) errors.city = "Enter your city or site location.";
  if (!customerTypes.includes(values.customerType)) errors.customerType = "Choose the option that describes you.";
  if (!stoneOptions.includes(values.stone)) errors.stone = "Choose a stone, or select Not sure yet.";
  if (!workOptions.includes(values.work)) errors.work = "Choose the type of stonework.";
  if (values.description.length < 10) errors.description = "Tell us a little about the project, at least 10 characters.";
  return { values, errors };
}

export function enquiryMessage(v: EnquiryInput, reference?: string) {
  const line = (k: string, val: string) => (val ? `*${k}:* ${val}` : "");
  return [
    "*New enquiry for Ganpati Sandstone*",
    line("Enquiry no.", reference ?? ""),
    "",
    line("Name", v.name), line("Mobile", v.mobile), line("Email", v.email), line("Location", v.city), line("Customer type", v.customerType),
    "",
    line("Stone", v.stone), line("Stonework", v.work), line("Measurements", v.measurements), line("Quantity", v.quantity), line("Design reference", v.designRef),
    "",
    line("Project details", v.description),
  ].filter((l, i, a) => l !== "" || (a[i - 1] !== "" && i > 0)).join("\n");
}
