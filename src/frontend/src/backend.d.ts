import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PlatformStats {
    totalTasks: bigint;
    totalPaid: number;
    totalUsers: bigint;
    totalTasksDone: bigint;
}
export type Time = bigint;
export interface TaskResult {
    taskId: bigint;
}
export interface WithdrawalResult {
    withdrawalId: bigint;
}
export interface Task {
    id: bigint;
    status: TaskStatus;
    maxWorkers: bigint;
    reward: number;
    title: string;
    postedBy: UserRole;
    createdAt: Time;
    description: string;
    completedCount: bigint;
    category: string;
}
export interface TaskInput {
    maxWorkers: bigint;
    reward: number;
    title: string;
    description: string;
    category: string;
}
export interface RegisterResult {
    userId: bigint;
}
export interface SubmissionInput {
    proofText: string;
    taskId: bigint;
}
export interface Withdrawal {
    id: bigint;
    status: WithdrawalStatus;
    method: WithdrawalMethod;
    userId: bigint;
    createdAt: Time;
    amount: number;
}
export interface ReferralInfo {
    referredUsers: Array<UserProfile>;
    myReferralCode: string;
    totalReferralEarnings: number;
}
export interface WithdrawalInput {
    method: WithdrawalMethod;
    userId: bigint;
    amount: number;
}
export interface UserInput {
    referralCode?: string;
    name: string;
    email: string;
}
export interface SubmissionResult {
    submissionId: bigint;
}
export interface UserProfile {
    id: bigint;
    referralCode: string;
    joinDate: Time;
    name: string;
    role: UserRole;
    email: string;
    referredBy?: string;
    walletBalance: number;
}
export interface Submission {
    id: bigint;
    status: SubmissionStatus;
    proofText: string;
    userId: bigint;
    submittedAt: Time;
    taskId: bigint;
}
export enum SubmissionStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum TaskStatus {
    closed = "closed",
    active = "active"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum WithdrawalMethod {
    Nagad = "Nagad",
    Bank = "Bank",
    bKash = "bKash",
    Rocket = "Rocket"
}
export interface backendInterface {
    approveSubmission(submissionId: bigint): Promise<void>;
    approveWithdrawal(withdrawalId: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createTask(input: TaskInput): Promise<TaskResult>;
    getActiveTasks(): Promise<Array<Task>>;
    getAllUsers(): Promise<Array<UserProfile>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMySubmissions(userId: bigint): Promise<Array<Submission>>;
    getPlatformStats(): Promise<PlatformStats>;
    getReferralInfo(userId: bigint): Promise<ReferralInfo>;
    getTask(taskId: bigint): Promise<Task>;
    getUserProfile(userId: bigint): Promise<UserProfile | null>;
    getWalletBalance(userId: bigint): Promise<number>;
    getWithdrawalHistory(userId: bigint): Promise<Array<Withdrawal>>;
    isCallerAdmin(): Promise<boolean>;
    registerUser(input: UserInput): Promise<RegisterResult>;
    rejectSubmission(submissionId: bigint): Promise<void>;
    rejectWithdrawal(withdrawalId: bigint): Promise<void>;
    requestWithdrawal(input: WithdrawalInput): Promise<WithdrawalResult>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    seedData(): Promise<void>;
    submitTask(userId: bigint, input: SubmissionInput): Promise<SubmissionResult>;
}
