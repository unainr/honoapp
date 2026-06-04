import {
  pgTable, uuid, varchar, text, timestamp,
  integer, boolean, decimal, pgEnum, jsonb,
} from "drizzle-orm/pg-core";

export const paymentType = pgEnum("payment_type", ["COD", "STRIPE"]);

export const orderStatus = pgEnum("order_status", [
  "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED",
]);

export const paymentStatus = pgEnum("payment_status", [
  "pending", "processing", "succeeded", "canceled",
]);

// ── stores ──────────────────────────────────────────────
export const stores = pgTable("stores", {
  id: uuid("id").defaultRandom().primaryKey(),
  clerkUserId: varchar("clerk_user_id", { length: 255 }).notNull(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).unique().notNull(),
  description: text("description"),
  logo: text("logo"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── products ─────────────────────────────────────────────
// widgetStyle replaces the separate widgets table
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  storeId: uuid("store_id")
    .references(() => stores.id, { onDelete: "cascade" })
    .notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  stock: integer("stock").default(0),
  isActive: boolean("is_active").default(true),
  widgetEnabled: boolean("widget_enabled").default(false),
  widgetStyle: jsonb("widget_style"),       // replaces widgets table
  aiDescription: text("ai_description"),
  aiTags: jsonb("ai_tags"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});

// ── product images ────────────────────────────────────────
export const productImages = pgTable("product_images", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .references(() => products.id, { onDelete: "cascade" })
    .notNull(),
  url: text("url").notNull(),
  order: integer("order").default(0),
});

// ── shareable + embeddable link (one per product) ─────────
export const productLinks = pgTable("product_links", {
  id: uuid("id").defaultRandom().primaryKey(),
  productId: uuid("product_id")
    .references(() => products.id, { onDelete: "cascade" })
    .unique()   // ← enforces one link per product
    .notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  clicks: integer("clicks").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── orders ────────────────────────────────────────────────
// productId is nullable + set null on delete — orders are records, never delete them
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  storeId: uuid("store_id")
    .references(() => stores.id, { onDelete: "cascade" })
    .notNull(),
  productId: uuid("product_id")
    .references(() => products.id, { onDelete: "set null" }), // nullable, no .notNull()
  customerName: varchar("customer_name", { length: 100 }),
  customerEmail: varchar("customer_email", { length: 255 }), // ← added for Stripe
  customerPhone: varchar("customer_phone", { length: 30 }),
  address: text("address"),
  quantity: integer("quantity").default(1),
  total: decimal("total", { precision: 10, scale: 2 }),
  payment: paymentType("payment").default("COD"),
  status: orderStatus("status").default("PENDING"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ── payments ──────────────────────────────────────────────
export const payments = pgTable("payments", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id")
    .references(() => orders.id, { onDelete: "cascade" })
    .notNull(),
  stripePaymentIntentId: text("stripe_payment_intent_id"), // intentId not paymentId
  status: paymentStatus("status").default("pending"),      // typed enum now
  createdAt: timestamp("created_at").defaultNow(),
});




