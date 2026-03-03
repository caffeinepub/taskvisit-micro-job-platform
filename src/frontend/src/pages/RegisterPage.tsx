import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/AppContext";
import { useActor } from "@/hooks/useActor";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { useRegisterUser } from "@/hooks/useQueries";
import { Link, useRouter } from "@tanstack/react-router";
import { Loader2, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "sonner";

export default function RegisterPage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const { userProfile, isLoadingProfile, refetchProfile } = useAppContext();
  const registerMutation = useRegisterUser();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if already registered
  useEffect(() => {
    if (identity && userProfile && !isLoadingProfile) {
      void router.navigate({ to: "/dashboard" });
    }
  }, [identity, userProfile, isLoadingProfile, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    if (!identity) {
      toast.error("Please connect your wallet first by clicking Sign In.");
      login();
      return;
    }

    if (!actor || isFetching) {
      toast.error("Still connecting. Please wait...");
      return;
    }

    setIsSubmitting(true);
    try {
      await registerMutation.mutateAsync({
        name: name.trim(),
        email: email.trim(),
        referralCode: referralCode.trim() || undefined,
      });
      await refetchProfile();
      toast.success("Account created! Welcome to TaskVisit! 🎉");
      void router.navigate({ to: "/dashboard" });
    } catch (err) {
      console.error(err);
      toast.error("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isLoading = isSubmitting || registerMutation.isPending;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#06050f] relative overflow-hidden py-12">
      {/* Background */}
      <div className="absolute inset-0 hero-glow" />
      <div
        className="absolute top-0 right-1/4 w-[400px] h-[400px] blur-[100px] opacity-15 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.8) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-8"
        >
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl brand-gradient shadow-glow-indigo">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-white">
              Task<span className="brand-gradient-text">Visit</span>
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-glow-purple"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-purple-400 uppercase mb-3 border border-purple-400/30 px-3 py-1 rounded-full">
              GET STARTED
            </span>
            <h1 className="font-display font-bold text-3xl text-white mb-2">
              Create Account
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/10" />
              <div className="h-1 w-1 rounded-full bg-indigo-500" />
              <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              <div className="h-1 w-1 rounded-full bg-pink-500" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/10" />
            </div>
          </div>

          {/* Identity status */}
          {!identity ? (
            <div className="mb-6 rounded-xl border border-yellow-500/20 bg-yellow-950/30 p-4">
              <p className="text-sm text-yellow-400/80 text-center">
                First, connect your wallet to verify your identity
              </p>
              <Button
                className="w-full mt-3 brand-gradient text-white border-0 hover:opacity-90 h-10 font-medium"
                onClick={() => login()}
                disabled={isLoggingIn}
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  "Connect Wallet"
                )}
              </Button>
            </div>
          ) : (
            <div className="mb-6 rounded-xl border border-green-500/20 bg-green-950/30 p-3 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <p className="text-sm text-green-400/80">
                Wallet connected — complete your profile below
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="reg-name">
                Full Name *
              </Label>
              <Input
                id="reg-name"
                type="text"
                placeholder="Alex Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                data-ocid="register.name_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-purple-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="reg-email">
                Email Address *
              </Label>
              <Input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-ocid="register.email_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-purple-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="reg-password">
                Password *
              </Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                data-ocid="register.password_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-purple-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="reg-confirm">
                Confirm Password *
              </Label>
              <Input
                id="reg-confirm"
                type="password"
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-purple-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="reg-referral">
                Referral Code <span className="text-white/30">(optional)</span>
              </Label>
              <Input
                id="reg-referral"
                type="text"
                placeholder="Enter referral code"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                data-ocid="register.referral_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-purple-500 focus:ring-purple-500/20"
              />
            </div>

            <Button
              type="submit"
              className="w-full brand-gradient text-white border-0 hover:opacity-90 transition-opacity font-semibold text-base h-12 mt-2"
              disabled={isLoading || !identity}
              data-ocid="register.submit_button"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                "Create Account →"
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Login
              </Link>
            </p>
          </div>
        </motion.div>

        {/* SSL note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-2 mt-6 text-white/30 text-xs"
        >
          <Shield className="h-3.5 w-3.5" />
          SSL Secure & Encrypted Access
        </motion.div>
      </div>
    </div>
  );
}
