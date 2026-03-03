import { WithdrawalMethod } from "@/backend.d";
import type { Withdrawal } from "@/backend.d";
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
import { useAppContext } from "@/context/AppContext";
import { useRequestWithdrawal, useWithdrawalHistory } from "@/hooks/useQueries";
import {
  AlertCircle,
  ArrowDownToLine,
  CheckCircle2,
  Clock,
  DollarSign,
  Loader2,
  Wallet,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type WithdrawalStatus = Withdrawal["status"];
import { toast } from "sonner";

function formatDate(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: WithdrawalStatus }) {
  const config = {
    pending: {
      label: "Pending",
      icon: Clock,
      className: "bg-yellow-100 text-yellow-700 border-yellow-200",
    },
    approved: {
      label: "Approved",
      icon: CheckCircle2,
      className: "bg-green-100 text-green-700 border-green-200",
    },
    rejected: {
      label: "Rejected",
      icon: XCircle,
      className: "bg-red-100 text-red-700 border-red-200",
    },
  } as const;

  // Handle the enum values which might be strings
  const statusKey = typeof status === "string" ? status : String(status);
  const c = config[statusKey as keyof typeof config] ?? config.pending;
  const Icon = c.icon;

  return (
    <Badge className={`text-xs font-medium gap-1 ${c.className}`}>
      <Icon className="h-3 w-3" />
      {c.label}
    </Badge>
  );
}

const WITHDRAWAL_METHODS = [
  { value: WithdrawalMethod.bKash, label: "bKash", emoji: "📱" },
  { value: WithdrawalMethod.Rocket, label: "Rocket", emoji: "🚀" },
  { value: WithdrawalMethod.Nagad, label: "Nagad", emoji: "💳" },
  { value: WithdrawalMethod.Bank, label: "Bank Transfer", emoji: "🏦" },
];

const MIN_WITHDRAWAL = 1.0;

export default function WalletPage() {
  const { userProfile, refetchProfile } = useAppContext();
  const { data: history, isLoading: histLoading } = useWithdrawalHistory(
    userProfile?.id ?? null,
  );
  const withdrawMutation = useRequestWithdrawal();

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState<WithdrawalMethod | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const balance = userProfile?.walletBalance ?? 0;

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number.parseFloat(amount);
    if (Number.isNaN(amountNum) || amountNum < MIN_WITHDRAWAL) {
      toast.error(`Minimum withdrawal is $${MIN_WITHDRAWAL.toFixed(2)}`);
      return;
    }
    if (amountNum > balance) {
      toast.error("Insufficient balance.");
      return;
    }
    if (!method) {
      toast.error("Please select a withdrawal method.");
      return;
    }
    if (!userProfile) {
      toast.error("User profile not found.");
      return;
    }

    setIsSubmitting(true);
    try {
      await withdrawMutation.mutateAsync({
        userId: userProfile.id,
        amount: amountNum,
        method: method as WithdrawalMethod,
      });
      await refetchProfile();
      toast.success("Withdrawal request submitted! 💸");
      setAmount("");
      setMethod("");
    } catch (err) {
      console.error(err);
      toast.error("Withdrawal request failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoading = isSubmitting || withdrawMutation.isPending;

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Wallet
          </h1>
          <p className="text-muted-foreground">
            Manage your earnings and withdrawals
          </p>
        </div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl mb-6 p-8 bg-[#06050f] border border-white/10"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 30% 50%, rgba(99,102,241,0.2) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(168,85,247,0.15) 0%, transparent 60%)",
            }}
          />
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wallet className="h-5 w-5 text-white/60" />
                <span className="text-white/60 text-sm font-medium">
                  Available Balance
                </span>
              </div>
              <div className="font-display font-extrabold text-5xl text-white">
                ${balance.toFixed(3)}
              </div>
              <p className="text-white/40 text-sm mt-2">
                ≈ ${balance.toFixed(2)} USD
              </p>
            </div>
            <div className="flex flex-col gap-2 text-right">
              <Badge className="bg-green-950/50 text-green-400 border-green-500/20 text-xs">
                ✓ Verified Account
              </Badge>
              <p className="text-white/40 text-xs">
                Min withdrawal: ${MIN_WITHDRAWAL.toFixed(2)}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Withdrawal Form */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl brand-gradient flex items-center justify-center text-white">
                <ArrowDownToLine className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg">
                  Request Withdrawal
                </h2>
                <p className="text-xs text-muted-foreground">
                  Processed within 24 hours
                </p>
              </div>
            </div>

            <form onSubmit={handleWithdraw} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="w-amount" className="text-sm font-medium">
                  Amount (USD)
                </Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="w-amount"
                    type="number"
                    step="0.001"
                    min={MIN_WITHDRAWAL}
                    max={balance}
                    placeholder={`Min $${MIN_WITHDRAWAL.toFixed(2)}`}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-9"
                    data-ocid="wallet.amount_input"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Available:{" "}
                  <span className="font-medium text-foreground">
                    ${balance.toFixed(3)}
                  </span>
                </p>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Withdrawal Method</Label>
                <Select
                  value={method}
                  onValueChange={(v) => setMethod(v as WithdrawalMethod)}
                >
                  <SelectTrigger data-ocid="wallet.method_select">
                    <SelectValue placeholder="Select method..." />
                  </SelectTrigger>
                  <SelectContent>
                    {WITHDRAWAL_METHODS.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.emoji} {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {balance < MIN_WITHDRAWAL && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-amber-700">
                    Minimum balance of ${MIN_WITHDRAWAL.toFixed(2)} required to
                    withdraw.
                  </p>
                </div>
              )}

              <Button
                type="submit"
                className="w-full brand-gradient text-white border-0 hover:opacity-90 transition-opacity font-semibold gap-2"
                disabled={isLoading || balance < MIN_WITHDRAWAL}
                data-ocid="wallet.submit_button"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <ArrowDownToLine className="h-4 w-4" />
                    Request Withdrawal
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-4"
          >
            {[
              {
                label: "Total Withdrawn",
                value: `$${(history ?? [])
                  .filter((w) => {
                    const s =
                      typeof w.status === "string"
                        ? w.status
                        : String(w.status);
                    return s === "approved";
                  })
                  .reduce((sum, w) => sum + w.amount, 0)
                  .toFixed(3)}`,
                color: "from-emerald-500 to-teal-600",
                icon: CheckCircle2,
              },
              {
                label: "Pending Withdrawals",
                value: `${
                  (history ?? []).filter((w) => {
                    const s =
                      typeof w.status === "string"
                        ? w.status
                        : String(w.status);
                    return s === "pending";
                  }).length
                }`,
                color: "from-orange-500 to-amber-600",
                icon: Clock,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-2xl p-5 border border-border/50 shadow-soft flex items-center gap-4"
              >
                <div
                  className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white flex-shrink-0`}
                >
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-2xl">
                    {item.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100">
              <h3 className="font-semibold text-sm text-indigo-800 mb-2">
                Supported Methods
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {WITHDRAWAL_METHODS.map((m) => (
                  <div
                    key={m.value}
                    className="flex items-center gap-1.5 text-sm text-indigo-700"
                  >
                    <span>{m.emoji}</span>
                    <span>{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Withdrawal History */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden"
        >
          <div className="p-6 border-b border-border/50">
            <h2 className="font-display font-bold text-lg">
              Withdrawal History
            </h2>
          </div>
          {histLoading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <Skeleton
                  key={`w-skel-${n}`}
                  className="h-10 w-full rounded-lg"
                />
              ))}
            </div>
          ) : !history || history.length === 0 ? (
            <div
              className="p-10 text-center text-muted-foreground"
              data-ocid="wallet.empty_state"
            >
              <Wallet className="h-10 w-10 mx-auto mb-3 opacity-25" />
              <p className="font-medium text-sm">No withdrawals yet</p>
              <p className="text-xs mt-1">
                Your withdrawal history will appear here
              </p>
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
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((w, i) => (
                    <TableRow
                      key={w.id.toString()}
                      data-ocid={`wallet.item.${i + 1}`}
                    >
                      <TableCell className="text-sm text-muted-foreground">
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
                        <StatusBadge status={w.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
