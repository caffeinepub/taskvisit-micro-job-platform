import { SubmissionStatus } from "@/backend.d";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAppContext } from "@/context/AppContext";
import { useMySubmissions, useSubmitTask, useTask } from "@/hooks/useQueries";
import { Link, useParams } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function formatDate(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function TaskDetailPage() {
  const { id } = useParams({ from: "/protected/tasks/$id" });
  const taskId = BigInt(id);
  const { userProfile } = useAppContext();
  const { data: task, isLoading: taskLoading } = useTask(taskId);
  const { data: submissions } = useMySubmissions(userProfile?.id ?? null);
  const submitMutation = useSubmitTask();
  const [proofText, setProofText] = useState("");

  // Check if user already submitted for this task
  const existingSubmission = submissions?.find((s) => s.taskId === taskId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proofText.trim()) {
      toast.error("Please provide proof of completion.");
      return;
    }
    if (!userProfile) {
      toast.error("You must be logged in to submit.");
      return;
    }

    try {
      await submitMutation.mutateAsync({
        userId: userProfile.id,
        input: { taskId, proofText: proofText.trim() },
      });
      toast.success("Proof submitted! Awaiting review. 🎉");
      setProofText("");
    } catch (err) {
      console.error(err);
      toast.error("Submission failed. Please try again.");
    }
  };

  const progress =
    task && Number(task.maxWorkers) > 0
      ? Math.min(
          (Number(task.completedCount) / Number(task.maxWorkers)) * 100,
          100,
        )
      : 0;

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Back button */}
        <Button variant="ghost" size="sm" asChild className="mb-6 -ml-2 gap-2">
          <Link to="/tasks">
            <ArrowLeft className="h-4 w-4" />
            Back to Tasks
          </Link>
        </Button>

        {taskLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <div className="flex gap-3">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
          </div>
        ) : !task ? (
          <div className="text-center py-20 text-muted-foreground">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p>Task not found.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Task Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-indigo-100 text-indigo-700 border-indigo-200 text-xs font-medium">
                    {task.category}
                  </Badge>
                  <Badge
                    className={
                      task.status === "active"
                        ? "bg-green-100 text-green-700 border-green-200 text-xs"
                        : "bg-gray-100 text-gray-600 border-gray-200 text-xs"
                    }
                  >
                    {task.status === "active" ? "● Active" : "Closed"}
                  </Badge>
                </div>
                <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  Posted {formatDate(task.createdAt)}
                </span>
              </div>

              <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                {task.title}
              </h1>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-xl bg-muted/40">
                  <DollarSign className="h-5 w-5 mx-auto text-indigo-600 mb-1" />
                  <div className="font-display font-bold text-lg brand-gradient-text">
                    ${task.reward.toFixed(3)}
                  </div>
                  <div className="text-xs text-muted-foreground">Reward</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-muted/40">
                  <Users className="h-5 w-5 mx-auto text-purple-600 mb-1" />
                  <div className="font-display font-bold text-lg">
                    {Number(task.maxWorkers)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Max Workers
                  </div>
                </div>
                <div className="text-center p-3 rounded-xl bg-muted/40">
                  <CheckCircle2 className="h-5 w-5 mx-auto text-emerald-600 mb-1" />
                  <div className="font-display font-bold text-lg">
                    {Number(task.completedCount)}
                  </div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
              </div>

              {/* Worker progress */}
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    Worker slots filled
                  </span>
                  <span className="font-medium">
                    {Number(task.completedCount)}/{Number(task.maxWorkers)}
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft"
            >
              <h2 className="font-display font-bold text-lg mb-4">
                Task Description
              </h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                <p>{task.description}</p>
              </div>
            </motion.div>

            {/* Submission Section */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft"
            >
              <h2 className="font-display font-bold text-lg mb-4">
                Submit Proof
              </h2>

              {existingSubmission ? (
                <div
                  className="rounded-xl border p-4 flex items-start gap-3"
                  data-ocid="task.success_state"
                >
                  <div
                    className={`mt-0.5 flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-white text-xs
                    ${
                      existingSubmission.status === SubmissionStatus.approved
                        ? "bg-green-500"
                        : existingSubmission.status ===
                            SubmissionStatus.rejected
                          ? "bg-red-500"
                          : "bg-yellow-500"
                    }`}
                  >
                    {existingSubmission.status === SubmissionStatus.approved
                      ? "✓"
                      : existingSubmission.status === SubmissionStatus.rejected
                        ? "✗"
                        : "~"}
                  </div>
                  <div>
                    <p className="font-semibold text-sm capitalize">
                      Submission {existingSubmission.status}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {existingSubmission.status === SubmissionStatus.pending &&
                        "Your proof is under review. We'll notify you once it's approved."}
                      {existingSubmission.status ===
                        SubmissionStatus.approved &&
                        "Congratulations! Your submission was approved and earnings added to your wallet."}
                      {existingSubmission.status ===
                        SubmissionStatus.rejected &&
                        "Your submission was rejected. Please check the requirements and try again."}
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-2 font-mono">
                      Proof: {existingSubmission.proofText}
                    </p>
                  </div>
                </div>
              ) : task.status !== "active" ? (
                <div
                  className="rounded-xl bg-muted/40 p-4 text-center text-muted-foreground"
                  data-ocid="task.error_state"
                >
                  <p className="text-sm">
                    This task is no longer accepting submissions.
                  </p>
                </div>
              ) : Number(task.completedCount) >= Number(task.maxWorkers) ? (
                <div
                  className="rounded-xl bg-muted/40 p-4 text-center text-muted-foreground"
                  data-ocid="task.error_state"
                >
                  <p className="text-sm">
                    All worker slots for this task have been filled.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="proof-text" className="text-sm font-medium">
                      Proof of Completion
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Describe how you completed this task. Include links,
                      screenshots, or other evidence as text.
                    </p>
                    <Textarea
                      id="proof-text"
                      value={proofText}
                      onChange={(e) => setProofText(e.target.value)}
                      placeholder="I completed the task by... (include links, usernames, or any proof)"
                      rows={5}
                      required
                      data-ocid="task.proof_textarea"
                      className="resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="brand-gradient text-white border-0 hover:opacity-90 transition-opacity font-semibold gap-2"
                    disabled={submitMutation.isPending}
                    data-ocid="task.submit_button"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Proof"
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
