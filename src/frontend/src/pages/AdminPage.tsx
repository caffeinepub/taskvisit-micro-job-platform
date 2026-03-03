import { SubmissionStatus, WithdrawalMethod } from "@/backend.d";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/AppContext";
import {
  useActiveTasks,
  useAllUsers,
  useApproveSubmission,
  useApproveWithdrawal,
  useCreateTask,
  useMySubmissions,
  usePlatformStats,
  useRejectSubmission,
  useRejectWithdrawal,
  useWithdrawalHistory,
} from "@/hooks/useQueries";
import {
  Check,
  CheckCircle2,
  DollarSign,
  ListTodo,
  Loader2,
  Plus,
  Shield,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function formatDate(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const CATEGORIES = [
  "Social Media",
  "Writing",
  "Design",
  "Data Entry",
  "Marketing",
  "Research",
  "Testing",
  "Video",
];

// Admin submissions - we need to access per-user submissions. For admin we'll show submissions for the current admin user as a demo.
function AdminSubmissionsTab() {
  const { userProfile } = useAppContext();
  const { data: submissions, isLoading } = useMySubmissions(
    userProfile?.id ?? null,
  );
  const approveMutation = useApproveSubmission();
  const rejectMutation = useRejectSubmission();
  const { data: tasks } = useActiveTasks();

  const getTaskTitle = (taskId: bigint) => {
    return (
      tasks?.find((t) => t.id === taskId)?.title ?? `Task #${taskId.toString()}`
    );
  };

  const handleApprove = async (id: bigint) => {
    try {
      await approveMutation.mutateAsync(id);
      toast.success("Submission approved!");
    } catch {
      toast.error("Failed to approve.");
    }
  };

  const handleReject = async (id: bigint) => {
    try {
      await rejectMutation.mutateAsync(id);
      toast.success("Submission rejected.");
    } catch {
      toast.error("Failed to reject.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-border/50 flex items-center justify-between">
        <h2 className="font-display font-bold text-lg">Submissions</h2>
        <Badge variant="secondary">{submissions?.length ?? 0} total</Badge>
      </div>
      {isLoading ? (
        <div className="p-6 space-y-3">
          {[1, 2, 3].map((n) => (
            <Skeleton
              key={`sub-skel-${n}`}
              className="h-12 w-full rounded-lg"
            />
          ))}
        </div>
      ) : !submissions || submissions.length === 0 ? (
        <div className="p-10 text-center text-muted-foreground">
          <CheckCircle2 className="h-10 w-10 mx-auto mb-3 opacity-25" />
          <p className="text-sm">No submissions yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task</TableHead>
                <TableHead>Proof</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.map((sub, i) => (
                <TableRow
                  key={sub.id.toString()}
                  data-ocid={`admin.item.${i + 1}`}
                >
                  <TableCell className="font-medium text-sm max-w-[150px] truncate">
                    {getTaskTitle(sub.taskId)}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                    {sub.proofText}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(sub.submittedAt)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`text-xs ${
                        sub.status === SubmissionStatus.approved
                          ? "bg-green-100 text-green-700 border-green-200"
                          : sub.status === SubmissionStatus.rejected
                            ? "bg-red-100 text-red-700 border-red-200"
                            : "bg-yellow-100 text-yellow-700 border-yellow-200"
                      }`}
                    >
                      {sub.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {sub.status === SubmissionStatus.pending && (
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          className="h-7 px-2 gap-1 bg-green-600 hover:bg-green-700 text-white text-xs"
                          onClick={() => handleApprove(sub.id)}
                          disabled={approveMutation.isPending}
                          data-ocid="admin.approve_button"
                        >
                          <Check className="h-3 w-3" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 px-2 gap-1 border-red-200 text-red-600 hover:bg-red-50 text-xs"
                          onClick={() => handleReject(sub.id)}
                          disabled={rejectMutation.isPending}
                          data-ocid="admin.reject_button"
                        >
                          <X className="h-3 w-3" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

function AdminWithdrawalsTab() {
  const { userProfile } = useAppContext();
  const { data: history, isLoading } = useWithdrawalHistory(
    userProfile?.id ?? null,
  );
  const approveMutation = useApproveWithdrawal();
  const rejectMutation = useRejectWithdrawal();

  const handleApprove = async (id: bigint) => {
    try {
      await approveMutation.mutateAsync(id);
      toast.success("Withdrawal approved!");
    } catch {
      toast.error("Failed to approve.");
    }
  };

  const handleReject = async (id: bigint) => {
    try {
      await rejectMutation.mutateAsync(id);
      toast.success("Withdrawal rejected.");
    } catch {
      toast.error("Failed to reject.");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="font-display font-bold text-lg">Withdrawal Requests</h2>
      </div>
      {isLoading ? (
        <div className="p-6 space-y-3">
          {[1, 2, 3].map((n) => (
            <Skeleton key={`wd-skel-${n}`} className="h-12 w-full rounded-lg" />
          ))}
        </div>
      ) : !history || history.length === 0 ? (
        <div className="p-10 text-center text-muted-foreground">
          <DollarSign className="h-10 w-10 mx-auto mb-3 opacity-25" />
          <p className="text-sm">No withdrawal requests</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((w, i) => {
                const statusStr =
                  typeof w.status === "string" ? w.status : String(w.status);
                return (
                  <TableRow
                    key={w.id.toString()}
                    data-ocid={`admin.withdrawal.item.${i + 1}`}
                  >
                    <TableCell className="text-sm">
                      #{w.id.toString()}
                    </TableCell>
                    <TableCell className="font-semibold text-sm">
                      ${w.amount.toFixed(3)}
                    </TableCell>
                    <TableCell className="text-sm">{w.method}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDate(w.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`text-xs ${
                          statusStr === "approved"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : statusStr === "rejected"
                              ? "bg-red-100 text-red-700 border-red-200"
                              : "bg-yellow-100 text-yellow-700 border-yellow-200"
                        }`}
                      >
                        {statusStr}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {statusStr === "pending" && (
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            className="h-7 px-2 gap-1 bg-green-600 hover:bg-green-700 text-white text-xs"
                            onClick={() => handleApprove(w.id)}
                            disabled={approveMutation.isPending}
                            data-ocid="admin.approve_button"
                          >
                            <Check className="h-3 w-3" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-7 px-2 gap-1 border-red-200 text-red-600 hover:bg-red-50 text-xs"
                            onClick={() => handleReject(w.id)}
                            disabled={rejectMutation.isPending}
                            data-ocid="admin.reject_button"
                          >
                            <X className="h-3 w-3" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const { data: stats, isLoading: statsLoading } = usePlatformStats();
  const { data: users, isLoading: usersLoading } = useAllUsers();
  const { data: tasks } = useActiveTasks();
  const createTaskMutation = useCreateTask();

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    category: "",
    reward: "",
    maxWorkers: "",
  });

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !taskForm.title ||
      !taskForm.category ||
      !taskForm.reward ||
      !taskForm.maxWorkers
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await createTaskMutation.mutateAsync({
        title: taskForm.title,
        description: taskForm.description,
        category: taskForm.category,
        reward: Number.parseFloat(taskForm.reward),
        maxWorkers: BigInt(Number.parseInt(taskForm.maxWorkers)),
      });
      toast.success("Task created successfully! 🚀");
      setTaskForm({
        title: "",
        description: "",
        category: "",
        reward: "",
        maxWorkers: "",
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to create task.");
    }
  };

  const overviewStats = [
    {
      label: "Total Tasks",
      value: stats ? Number(stats.totalTasks).toString() : "—",
      icon: ListTodo,
      gradient: "from-indigo-500 to-purple-600",
    },
    {
      label: "Total Users",
      value: stats ? Number(stats.totalUsers).toString() : "—",
      icon: Users,
      gradient: "from-purple-500 to-pink-600",
    },
    {
      label: "Tasks Done",
      value: stats ? Number(stats.totalTasksDone).toString() : "—",
      icon: CheckCircle2,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      label: "Total Paid",
      value: stats ? `$${stats.totalPaid.toFixed(2)}` : "—",
      icon: DollarSign,
      gradient: "from-orange-500 to-amber-600",
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 rounded-xl brand-gradient flex items-center justify-center text-white">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground">
              Admin Panel
            </h1>
            <p className="text-muted-foreground text-sm">
              Manage tasks, users, and platform operations
            </p>
          </div>
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6 h-auto flex-wrap gap-1 bg-muted p-1 rounded-xl">
            {[
              "overview",
              "post-task",
              "submissions",
              "users",
              "withdrawals",
            ].map((tab) => (
              <TabsTrigger
                key={tab}
                value={tab}
                data-ocid="admin.tab"
                className="rounded-lg capitalize text-sm"
              >
                {tab.replace("-", " ")}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Overview */}
          <TabsContent value="overview">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {overviewStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-5 border border-border/50 shadow-soft"
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-4`}
                  >
                    <stat.icon className="h-5 w-5" />
                  </div>
                  {statsLoading ? (
                    <Skeleton className="h-8 w-20 mb-1" />
                  ) : (
                    <div className="font-display font-bold text-2xl">
                      {stat.value}
                    </div>
                  )}
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Active Tasks Summary */}
            <div className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden">
              <div className="p-6 border-b border-border/50">
                <h2 className="font-display font-bold text-lg">
                  Active Tasks ({tasks?.length ?? 0})
                </h2>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Reward</TableHead>
                      <TableHead>Workers</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(tasks ?? []).slice(0, 8).map((task, i) => (
                      <TableRow
                        key={task.id.toString()}
                        data-ocid={`admin.task.item.${i + 1}`}
                      >
                        <TableCell className="font-medium text-sm max-w-[200px] truncate">
                          {task.title}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-xs">
                            {task.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-semibold text-sm">
                          ${task.reward.toFixed(3)}
                        </TableCell>
                        <TableCell className="text-sm">
                          {Number(task.completedCount)}/
                          {Number(task.maxWorkers)}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-700 border-green-200 text-xs">
                            Active
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Post Task */}
          <TabsContent value="post-task">
            <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg">
                    Post New Task
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Create a task for workers to complete
                  </p>
                </div>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div className="space-y-2">
                  <Label>Task Title *</Label>
                  <Input
                    value={taskForm.title}
                    onChange={(e) =>
                      setTaskForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="e.g., Follow and like our Instagram post"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={taskForm.description}
                    onChange={(e) =>
                      setTaskForm((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Describe the task requirements in detail..."
                    rows={4}
                    className="resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select
                      value={taskForm.category}
                      onValueChange={(v) =>
                        setTaskForm((p) => ({ ...p, category: v }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Reward (USD) *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="number"
                        step="0.001"
                        min="0.001"
                        value={taskForm.reward}
                        onChange={(e) =>
                          setTaskForm((p) => ({ ...p, reward: e.target.value }))
                        }
                        placeholder="0.080"
                        className="pl-9"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Max Workers *</Label>
                  <Input
                    type="number"
                    min="1"
                    value={taskForm.maxWorkers}
                    onChange={(e) =>
                      setTaskForm((p) => ({ ...p, maxWorkers: e.target.value }))
                    }
                    placeholder="e.g., 50"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="brand-gradient text-white border-0 hover:opacity-90 font-semibold gap-2"
                  disabled={createTaskMutation.isPending}
                  data-ocid="admin.post_task_button"
                >
                  {createTaskMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Create Task
                    </>
                  )}
                </Button>
              </form>
            </div>
          </TabsContent>

          {/* Submissions */}
          <TabsContent value="submissions">
            <AdminSubmissionsTab />
          </TabsContent>

          {/* Users */}
          <TabsContent value="users">
            <div className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden">
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-display font-bold text-lg">All Users</h2>
                <Badge variant="secondary">
                  {users?.length ?? 0} registered
                </Badge>
              </div>
              {usersLoading ? (
                <div className="p-6 space-y-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Skeleton
                      key={`user-skel-${n}`}
                      className="h-12 w-full rounded-lg"
                    />
                  ))}
                </div>
              ) : !users || users.length === 0 ? (
                <div className="p-10 text-center text-muted-foreground">
                  <Users className="h-10 w-10 mx-auto mb-3 opacity-25" />
                  <p className="text-sm">No users found</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Balance</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user, i) => (
                        <TableRow
                          key={user.id.toString()}
                          data-ocid={`admin.user.item.${i + 1}`}
                        >
                          <TableCell className="font-medium text-sm">
                            <div className="flex items-center gap-2">
                              <div className="h-7 w-7 rounded-full brand-gradient flex items-center justify-center text-white text-xs font-bold">
                                {user.name.charAt(0).toUpperCase()}
                              </div>
                              {user.name}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {user.email}
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={`text-xs ${
                                user.role === "admin"
                                  ? "bg-purple-100 text-purple-700 border-purple-200"
                                  : "bg-indigo-100 text-indigo-700 border-indigo-200"
                              }`}
                            >
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm font-semibold">
                            ${user.walletBalance.toFixed(3)}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {formatDate(user.joinDate)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Withdrawals */}
          <TabsContent value="withdrawals">
            <AdminWithdrawalsTab />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
