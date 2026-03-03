import DashboardLayout from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { useReferralInfo } from "@/hooks/useQueries";
import {
  Check,
  Copy,
  DollarSign,
  Gift,
  Link2,
  TrendingUp,
  UserPlus,
  Users,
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

export default function ReferralPage() {
  const { userProfile } = useAppContext();
  const { data: referralInfo, isLoading } = useReferralInfo(
    userProfile?.id ?? null,
  );
  const [copied, setCopied] = useState(false);

  const referralLink = referralInfo
    ? `${window.location.origin}/register?ref=${referralInfo.myReferralCode}`
    : "";

  const handleCopy = () => {
    if (!referralLink) return;
    void navigator.clipboard.writeText(referralLink).then(() => {
      setCopied(true);
      toast.success("Referral link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-4xl mx-auto">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl mb-8 bg-[#06050f] border border-white/10 p-8"
        >
          <div className="absolute inset-0 hero-glow opacity-40" />
          <div className="relative z-10 text-center">
            <Gift className="h-12 w-12 mx-auto mb-4 text-purple-400" />
            <h1 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">
              Earn with Every{" "}
              <span className="brand-gradient-text">Referral</span>
            </h1>
            <p className="text-white/60 text-lg max-w-lg mx-auto">
              Invite friends and earn a bonus every time they complete tasks. No
              limits, no cap.
            </p>
          </div>
        </motion.div>

        {/* Referral Link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft mb-6"
        >
          <h2 className="font-display font-bold text-lg mb-1">
            Your Referral Link
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Share this link and earn when friends join and complete tasks.
          </p>

          {isLoading ? (
            <Skeleton className="h-12 w-full rounded-xl" />
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border">
              <Link2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <span className="text-sm text-foreground font-mono flex-1 truncate">
                {referralLink || "Loading..."}
              </span>
              <Button
                size="sm"
                onClick={handleCopy}
                disabled={!referralLink}
                className="brand-gradient text-white border-0 hover:opacity-90 gap-2 flex-shrink-0"
                data-ocid="referral.copy_button"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Link
                  </>
                )}
              </Button>
            </div>
          )}

          {referralInfo && (
            <div className="mt-3 p-3 rounded-xl bg-indigo-50 border border-indigo-100">
              <p className="text-xs text-indigo-600">
                Your referral code:{" "}
                <span className="font-bold font-mono">
                  {referralInfo.myReferralCode}
                </span>
              </p>
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-5 border border-border/50 shadow-soft"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display font-bold text-3xl">
                  {isLoading ? (
                    <Skeleton className="h-8 w-16" />
                  ) : (
                    (referralInfo?.referredUsers.length ?? 0)
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total Referred
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl p-5 border border-border/50 shadow-soft"
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                <DollarSign className="h-6 w-6" />
              </div>
              <div>
                <div className="font-display font-bold text-3xl brand-gradient-text">
                  {isLoading ? (
                    <Skeleton className="h-8 w-20" />
                  ) : (
                    `$${(referralInfo?.totalReferralEarnings ?? 0).toFixed(3)}`
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  Earned from Referrals
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Referred Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-border/50 shadow-soft overflow-hidden mb-6"
        >
          <div className="p-6 border-b border-border/50">
            <h2 className="font-display font-bold text-lg">Referred Users</h2>
          </div>
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((n) => (
                <Skeleton
                  key={`ref-skel-${n}`}
                  className="h-10 w-full rounded-lg"
                />
              ))}
            </div>
          ) : !referralInfo || referralInfo.referredUsers.length === 0 ? (
            <div
              className="p-8 text-center text-muted-foreground"
              data-ocid="referral.empty_state"
            >
              <Users className="h-10 w-10 mx-auto mb-3 opacity-25" />
              <p className="font-medium text-sm">No referrals yet</p>
              <p className="text-xs mt-1">Share your link to start earning!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {referralInfo.referredUsers.map((user, i) => (
                    <TableRow
                      key={user.id.toString()}
                      data-ocid={`referral.item.${i + 1}`}
                    >
                      <TableCell className="font-medium text-sm">
                        {user.name}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {user.email}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(user.joinDate)}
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
          )}
        </motion.div>

        {/* How Referral Works */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-border/50 shadow-soft"
        >
          <h2 className="font-display font-bold text-lg mb-6">
            How Referrals Work
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Link2,
                step: "1",
                title: "Share Your Link",
                desc: "Copy your unique referral link and share it with friends via social media, email, or chat.",
                color: "from-indigo-500 to-purple-600",
              },
              {
                icon: UserPlus,
                step: "2",
                title: "Friend Registers",
                desc: "Your friend signs up using your referral link or code and creates their account.",
                color: "from-purple-500 to-pink-600",
              },
              {
                icon: TrendingUp,
                step: "3",
                title: "You Both Earn",
                desc: "Once they complete tasks, you both receive referral bonuses directly in your wallets.",
                color: "from-pink-500 to-rose-600",
              },
            ].map((step) => (
              <div
                key={step.step}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-3 shadow-soft`}
                >
                  <step.icon className="h-6 w-6" />
                </div>
                <div className="text-xs font-bold text-muted-foreground/50 mb-1">
                  STEP {step.step}
                </div>
                <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
