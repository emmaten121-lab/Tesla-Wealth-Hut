import { pgTable, text, serial, integer, boolean, timestamp, decimal, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email"),
  currency: varchar("currency", { length: 3 }).notNull().default("USD"), // USD or NGN
  isAdmin: boolean("is_admin").notNull().default(false),
  balance: decimal("balance", { precision: 10, scale: 2 }).default("0.00"),
  totalInvested: decimal("total_invested", { precision: 10, scale: 2 }).default("0.00"),
  totalReturns: decimal("total_returns", { precision: 10, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const plans = pgTable("plans", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(), // Bronze, Silver, Investor, Gold
  minAmount: integer("min_amount").notNull(),
  returnRate: integer("return_rate").notNull(), // e.g., 40 for 40%
  durationHours: integer("duration_hours").notNull(), // 24
});

export const investments = pgTable("investments", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  planId: integer("plan_id").notNull(),
  company: text("company").notNull(), // Tesla, Apple, etc.
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method").notNull(), // 'cash' or 'wallet'
  status: text("status").notNull().default("active"), // active, completed
  startDate: timestamp("start_date").defaultNow(),
  endDate: timestamp("end_date").notNull(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  type: text("type").notNull(), // deposit, withdrawal, bonus
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // pending, approved, rejected
  date: timestamp("date").defaultNow(),
});

// === RELATIONS ===

export const investmentsRelations = relations(investments, ({ one }) => ({
  user: one(users, {
    fields: [investments.userId],
    references: [users.id],
  }),
  plan: one(plans, {
    fields: [investments.planId],
    references: [plans.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.userId],
    references: [users.id],
  }),
}));

// === BASE SCHEMAS ===

export const insertUserSchema = createInsertSchema(users).omit({ 
  id: true, 
  createdAt: true, 
  isAdmin: true, 
  balance: true, 
  totalInvested: true, 
  totalReturns: true 
});

export const insertInvestmentSchema = createInsertSchema(investments).omit({ 
  id: true, 
  status: true,
  startDate: true,
  endDate: true 
});

export const insertTransactionSchema = createInsertSchema(transactions).omit({ 
  id: true, 
  date: true,
  status: true
});

// === EXPLICIT API CONTRACT TYPES ===

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Plan = typeof plans.$inferSelect;

export type Investment = typeof investments.$inferSelect;
export type InsertInvestment = z.infer<typeof insertInvestmentSchema>;

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;

// Request types
export type LoginRequest = { username: string; password: string };
export type RegisterRequest = InsertUser;

// Response types
export type AuthResponse = User;

// Helper to calculate ROI
export const calculateROI = (amount: number, rate: number) => {
  return amount + (amount * rate / 100);
};
