import { users, plans, investments, transactions, type User, type InsertUser, type Plan, type Investment, type InsertInvestment, type Transaction, type InsertTransaction } from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserBalance(userId: number, amount: number): Promise<User>;

  // Plans
  getPlans(): Promise<Plan[]>;
  seedPlans(): Promise<void>;

  // Investments
  createInvestment(investment: InsertInvestment): Promise<Investment>;
  getInvestments(userId: number): Promise<Investment[]>;
  getAllInvestments(): Promise<Investment[]>;

  // Transactions
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactions(userId: number): Promise<Transaction[]>;
  getAllTransactions(): Promise<(Transaction & { username: string })[]>;
  updateTransactionStatus(id: number, status: string): Promise<Transaction | undefined>;
  
  // Admin
  getStats(): Promise<{ totalUsers: number, totalInvested: string, pendingWithdrawals: number }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser & { isAdmin?: boolean }): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserBalance(userId: number, amount: number): Promise<User> {
    // amount can be negative
    const [user] = await db.update(users)
      .set({ 
        balance: sql`${users.balance} + ${amount}`,
        totalInvested: amount < 0 ? sql`${users.totalInvested}` : sql`${users.totalInvested} + ${amount}` // Simplify for now
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getPlans(): Promise<Plan[]> {
    return await db.select().from(plans).orderBy(plans.minAmount);
  }

  async seedPlans(): Promise<void> {
    const existing = await this.getPlans();
    if (existing.length === 0) {
      await db.insert(plans).values([
        { name: "Bronze", minAmount: 15, returnRate: 40, durationHours: 24 },
        { name: "Silver", minAmount: 30, returnRate: 40, durationHours: 24 },
        { name: "Investor", minAmount: 40, returnRate: 40, durationHours: 24 },
        { name: "Gold", minAmount: 50, returnRate: 40, durationHours: 24 },
      ]);
    }
  }

  async createInvestment(insertInvestment: InsertInvestment): Promise<Investment> {
    const [investment] = await db.insert(investments).values(insertInvestment).returning();
    return investment;
  }

  async getInvestments(userId: number): Promise<Investment[]> {
    return await db.select().from(investments).where(eq(investments.userId, userId));
  }
  
  async getAllInvestments(): Promise<Investment[]> {
    return await db.select().from(investments);
  }

  async createTransaction(insertTransaction: InsertTransaction): Promise<Transaction> {
    const [transaction] = await db.insert(transactions).values(insertTransaction).returning();
    return transaction;
  }

  async getTransactions(userId: number): Promise<Transaction[]> {
    return await db.select().from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.date));
  }

  async getAllTransactions(): Promise<(Transaction & { username: string })[]> {
    const result = await db.select({
      id: transactions.id,
      userId: transactions.userId,
      type: transactions.type,
      amount: transactions.amount,
      status: transactions.status,
      date: transactions.date,
      username: users.username
    })
    .from(transactions)
    .innerJoin(users, eq(transactions.userId, users.id))
    .orderBy(desc(transactions.date));
    
    return result;
  }

  async updateTransactionStatus(id: number, status: string): Promise<Transaction | undefined> {
    const [transaction] = await db.update(transactions)
      .set({ status })
      .where(eq(transactions.id, id))
      .returning();
    return transaction;
  }

  async getStats(): Promise<{ totalUsers: number, totalInvested: string, pendingWithdrawals: number }> {
    const [userCount] = await db.select({ count: sql<number>`count(*)` }).from(users);
    const [invested] = await db.select({ sum: sql<string>`sum(${users.totalInvested})` }).from(users);
    const [pending] = await db.select({ count: sql<number>`count(*)` }).from(transactions).where(eq(transactions.type, 'withdrawal')).where(eq(transactions.status, 'pending'));
    
    return {
      totalUsers: Number(userCount?.count || 0),
      totalInvested: invested?.sum || "0",
      pendingWithdrawals: Number(pending?.count || 0),
    };
  }
}

export const storage = new DatabaseStorage();
