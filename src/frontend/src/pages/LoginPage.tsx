import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppContext } from "@/context/AppContext";
import { useInternetIdentity } from "@/hooks/useInternetIdentity";
import { Link, useRouter } from "@tanstack/react-router";
import { Loader2, Shield, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "sonner";

export default function LoginPage() {
  const { login, isLoggingIn, isLoginError, loginError, identity } =
    useInternetIdentity();
  const { userProfile, isLoadingProfile } = useAppContext();
  const router = useRouter();
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    if (identity && !isLoadingProfile) {
      if (userProfile) {
        void router.navigate({ to: "/dashboard" });
      } else if (identity && !userProfile) {
        void router.navigate({ to: "/register" });
      }
    }
  }, [identity, userProfile, isLoadingProfile, router]);

  useEffect(() => {
    if (isLoginError && loginError) {
      toast.error("Login failed. Please try again.");
    }
  }, [isLoginError, loginError]);

  const handleLogin = () => {
    login();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#06050f] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-glow" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] blur-[100px] opacity-20 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.8) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md mx-auto px-4 py-12">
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
          className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-glow-indigo"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-3 border border-indigo-400/30 px-3 py-1 rounded-full">
              WELCOME BACK
            </span>
            <h1 className="font-display font-bold text-3xl text-white mb-2">
              Member Login
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/10" />
              <div className="h-1 w-1 rounded-full bg-indigo-500" />
              <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
              <div className="h-1 w-1 rounded-full bg-pink-500" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/10" />
            </div>
          </div>

          {/* Form fields (decorative) */}
          <div className="space-y-4 mb-6">
            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="login-email">
                Email Address
              </Label>
              <Input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                data-ocid="login.email_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-indigo-500 focus:ring-indigo-500/20"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-white/70 text-sm" htmlFor="login-password">
                Password
              </Label>
              <Input
                id="login-password"
                type="password"
                placeholder="••••••••"
                data-ocid="login.password_input"
                className="bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-indigo-500 focus:ring-indigo-500/20"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(v) => setRememberMe(v === true)}
                  className="border-white/30 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                />
                <Label
                  htmlFor="remember"
                  className="text-sm text-white/60 cursor-pointer"
                >
                  Remember me
                </Label>
              </div>
              <button
                type="button"
                className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          {/* ICP Login CTA */}
          <div className="mb-4 rounded-xl bg-indigo-950/50 border border-indigo-500/20 p-4 text-center">
            <p className="text-xs text-white/50 mb-2">
              We use secure Internet Identity for authentication
            </p>
          </div>

          <Button
            className="w-full brand-gradient text-white border-0 hover:opacity-90 transition-opacity font-semibold text-base h-12"
            onClick={handleLogin}
            disabled={isLoggingIn || isLoadingProfile}
            data-ocid="login.submit_button"
          >
            {isLoggingIn || isLoadingProfile ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isLoggingIn ? "Opening wallet..." : "Loading profile..."}
              </>
            ) : (
              "Sign In Now →"
            )}
          </Button>

          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              New to platform?{" "}
              <Link
                to="/register"
                className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
                data-ocid="login.register_link"
              >
                Create Account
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
