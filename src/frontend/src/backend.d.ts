import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SessionId = string;
export type Time = bigint;
export interface Expense {
    id: bigint;
    timestamp: Time;
    category: Category;
    amount: bigint;
}
export interface Insight {
    weeklyTotal: bigint;
    topCategory: Category;
    aiFeedback: string;
    habits: Array<string>;
}
export enum Category {
    other = "other",
    entertainment = "entertainment",
    food = "food",
    transport = "transport",
    bills = "bills",
    shopping = "shopping"
}
export interface backendInterface {
    addExpense(sessionId: SessionId, amount: bigint, category: Category): Promise<Expense>;
    checkAndSendNudge(sessionId: SessionId): Promise<string | null>;
    getStats(sessionId: SessionId): Promise<Insight>;
    getWeeklyExpenses(sessionId: SessionId): Promise<Array<Expense>>;
    initializeSession(sessionId: SessionId): Promise<void>;
}
