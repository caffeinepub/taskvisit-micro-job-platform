import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  PlatformStats,
  ReferralInfo,
  Submission,
  SubmissionInput,
  Task,
  TaskInput,
  UserInput,
  UserProfile,
  Withdrawal,
  WithdrawalInput,
} from "../backend.d";
import { useActor } from "./useActor";

// ── Platform Stats ────────────────────────────────────────────────────────
export function usePlatformStats() {
  const { actor, isFetching } = useActor();
  return useQuery<PlatformStats>({
    queryKey: ["platformStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getPlatformStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

// ── Tasks ─────────────────────────────────────────────────────────────────
export function useActiveTasks() {
  const { actor, isFetching } = useActor();
  return useQuery<Task[]>({
    queryKey: ["activeTasks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveTasks();
    },
    enabled: !!actor && !isFetching,
    staleTime: 15_000,
  });
}

export function useTask(taskId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Task>({
    queryKey: ["task", taskId?.toString()],
    queryFn: async () => {
      if (!actor || taskId === null) throw new Error("No actor or taskId");
      return actor.getTask(taskId);
    },
    enabled: !!actor && !isFetching && taskId !== null,
  });
}

// ── User Profile ──────────────────────────────────────────────────────────
export function useCallerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Submissions ───────────────────────────────────────────────────────────
export function useMySubmissions(userId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Submission[]>({
    queryKey: ["mySubmissions", userId?.toString()],
    queryFn: async () => {
      if (!actor || userId === null) return [];
      return actor.getMySubmissions(userId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}

// ── Wallet ────────────────────────────────────────────────────────────────
export function useWalletBalance(userId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ["walletBalance", userId?.toString()],
    queryFn: async () => {
      if (!actor || userId === null) return 0;
      return actor.getWalletBalance(userId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}

export function useWithdrawalHistory(userId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<Withdrawal[]>({
    queryKey: ["withdrawalHistory", userId?.toString()],
    queryFn: async () => {
      if (!actor || userId === null) return [];
      return actor.getWithdrawalHistory(userId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}

// ── Referrals ─────────────────────────────────────────────────────────────
export function useReferralInfo(userId: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<ReferralInfo>({
    queryKey: ["referralInfo", userId?.toString()],
    queryFn: async () => {
      if (!actor || userId === null) throw new Error("No actor/userId");
      return actor.getReferralInfo(userId);
    },
    enabled: !!actor && !isFetching && userId !== null,
  });
}

// ── Admin ─────────────────────────────────────────────────────────────────
export function useAllUsers() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile[]>({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Mutations ─────────────────────────────────────────────────────────────
export function useRegisterUser() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: UserInput) => {
      if (!actor) throw new Error("No actor");
      return actor.registerUser(input);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useSubmitTask() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      input,
    }: { userId: bigint; input: SubmissionInput }) => {
      if (!actor) throw new Error("No actor");
      return actor.submitTask(userId, input);
    },
    onSuccess: (_, { userId }) => {
      void qc.invalidateQueries({
        queryKey: ["mySubmissions", userId.toString()],
      });
      void qc.invalidateQueries({ queryKey: ["activeTasks"] });
    },
  });
}

export function useRequestWithdrawal() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: WithdrawalInput) => {
      if (!actor) throw new Error("No actor");
      return actor.requestWithdrawal(input);
    },
    onSuccess: (_, input) => {
      void qc.invalidateQueries({
        queryKey: ["withdrawalHistory", input.userId.toString()],
      });
      void qc.invalidateQueries({
        queryKey: ["walletBalance", input.userId.toString()],
      });
      void qc.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useCreateTask() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: TaskInput) => {
      if (!actor) throw new Error("No actor");
      return actor.createTask(input);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["activeTasks"] });
    },
  });
}

export function useApproveSubmission() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (submissionId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.approveSubmission(submissionId);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["allSubmissions"] });
      void qc.invalidateQueries({ queryKey: ["activeTasks"] });
    },
  });
}

export function useRejectSubmission() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (submissionId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.rejectSubmission(submissionId);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["allSubmissions"] });
    },
  });
}

export function useApproveWithdrawal() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (withdrawalId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.approveWithdrawal(withdrawalId);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["allWithdrawals"] });
    },
  });
}

export function useRejectWithdrawal() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (withdrawalId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.rejectWithdrawal(withdrawalId);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["allWithdrawals"] });
    },
  });
}

export function useSeedData() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.seedData();
    },
    onSuccess: () => {
      void qc.invalidateQueries();
    },
  });
}

// All submissions (admin) - we fetch per-user for now, or do all tasks submissions
export function useAllSubmissions(tasks: Task[]) {
  const { actor, isFetching } = useActor();
  return useQuery<Submission[]>({
    queryKey: ["allSubmissions", tasks.map((t) => t.id.toString()).join(",")],
    queryFn: async () => {
      if (!actor || tasks.length === 0) return [];
      // We don't have a getAll submissions API – return empty, admin can view by task
      return [];
    },
    enabled: !!actor && !isFetching,
  });
}
