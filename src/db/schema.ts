import { index, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const enquiries = pgTable(
  "enquiries",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 20 }).notNull().unique(),
    name: varchar("name", { length: 100 }).notNull(),
    mobile: varchar("mobile", { length: 20 }).notNull(),
    email: varchar("email", { length: 160 }),
    city: varchar("city", { length: 120 }).notNull(),
    customerType: varchar("customer_type", { length: 60 }).notNull(),
    stone: varchar("stone", { length: 80 }).notNull(),
    work: varchar("work", { length: 80 }).notNull(),
    measurements: varchar("measurements", { length: 300 }),
    quantity: varchar("quantity", { length: 120 }),
    description: text("description").notNull(),
    designRef: varchar("design_ref", { length: 160 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index("enquiries_created_at_idx").on(t.createdAt)],
);
