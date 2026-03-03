import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useActor } from "@/hooks/useActor";
import {
  useActiveTasks,
  usePlatformStats,
  useSeedData,
} from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  ListTodo,
  Search,
  Shield,
  Star,
  TrendingUp,
  UserPlus,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const CATEGORY_COLORS: Record<string, string> = {
  "Social Media": "bg-pink-100 text-pink-700",
  Writing: "bg-blue-100 text-blue-700",
  Design: "bg-purple-100 text-purple-700",
  "Data Entry": "bg-green-100 text-green-700",
  Marketing: "bg-orange-100 text-orange-700",
  Research: "bg-cyan-100 text-cyan-700",
  Testing: "bg-yellow-100 text-yellow-700",
  Video: "bg-red-100 text-red-700",
};

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? "bg-indigo-100 text-indigo-700";
}

export default function LandingPage() {
  const { actor } = useActor();
  const seedMutation = useSeedData();
  const { data: stats } = usePlatformStats();
  const { data: tasks } = useActiveTasks();

  const seedMutateRef = seedMutation.mutate;
  useEffect(() => {
    if (actor) {
      seedMutateRef();
    }
  }, [actor, seedMutateRef]);

  const displayStats = [
    {
      label: "Job Posted",
      value: stats ? `${Number(stats.totalTasks)}+` : "321+",
      icon: ListTodo,
      color: "text-indigo-600",
    },
    {
      label: "Total Users",
      value: stats
        ? `${(Number(stats.totalUsers) / 1000).toFixed(1)}k`
        : "7.3k",
      icon: Users,
      color: "text-purple-600",
    },
    {
      label: "Tasks Done",
      value: stats ? `${Number(stats.totalTasksDone)}+` : "24k+",
      icon: CheckCircle2,
      color: "text-pink-600",
    },
    {
      label: "Total Paid",
      value: stats ? `$${stats.totalPaid.toFixed(0)}` : "$654",
      icon: DollarSign,
      color: "text-emerald-600",
    },
  ];

  const displayTasks = tasks?.slice(0, 8) ?? [];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#06050f]">
        {/* Background glow */}
        <div className="absolute inset-0 hero-glow" />
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.6) 0%, rgba(168,85,247,0.4) 50%, rgba(236,72,153,0.2) 100%)",
          }}
        />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-20 right-20 h-24 w-24 rounded-full blur-2xl"
          style={{ background: "rgba(168,85,247,0.4)" }}
        />
        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute bottom-32 left-16 h-16 w-16 rounded-full blur-xl"
          style={{ background: "rgba(236,72,153,0.5)" }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 brand-gradient text-white border-0 text-xs font-semibold tracking-wider px-4 py-1.5">
                🚀 JOIN 7,300+ ACTIVE WORKERS
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-tight text-white mb-6"
            >
              Turn Small Tasks Into{" "}
              <span className="brand-gradient-text">Massive Earning</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 mb-10 leading-relaxed"
            >
              Complete micro-tasks, earn real money, and withdraw instantly. The
              most trusted gig platform with thousands of daily opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                asChild
                className="brand-gradient text-white border-0 hover:opacity-90 transition-opacity shadow-glow-indigo px-8 text-base font-semibold gap-2"
                data-ocid="hero.start_working_button"
              >
                <Link to="/register">
                  Start Working
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 px-8 text-base font-semibold"
                data-ocid="hero.hire_workers_button"
              >
                <Link to="/login">Hire Workers</Link>
              </Button>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center gap-6 mt-12"
            >
              {[
                { icon: Shield, text: "SSL Secured" },
                { icon: Clock, text: "Instant Payouts" },
                { icon: Star, text: "Verified Tasks" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-1.5 text-white/40 text-sm"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {text}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-border">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {displayStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-5 rounded-2xl bg-muted/40 stat-card-glow"
              >
                <div className={`flex justify-center mb-3 ${stat.color}`}>
                  <stat.icon className="h-7 w-7" />
                </div>
                <div className="font-display font-extrabold text-3xl text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Task Stream */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-green-100 text-green-700 border-green-200 text-xs font-semibold">
              🟢 LIVE NOW
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Live Task Stream
            </h2>
            <p className="text-muted-foreground">
              Real-time tasks ready for you to complete and earn
            </p>
          </motion.div>

          {displayTasks.length === 0 ? (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="tasks.empty_state"
            >
              <ListTodo className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p>Loading tasks...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {displayTasks.map((task, i) => {
                const progress =
                  Number(task.maxWorkers) > 0
                    ? Math.min(
                        (Number(task.completedCount) /
                          Number(task.maxWorkers)) *
                          100,
                        100,
                      )
                    : 0;

                return (
                  <motion.div
                    key={task.id.toString()}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-2xl p-5 shadow-soft hover:shadow-card-hover transition-all border border-border/50 flex flex-col gap-3"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2">
                      <Badge
                        className={`text-xs font-medium ${getCategoryColor(task.category)}`}
                      >
                        {task.category}
                      </Badge>
                      <Badge className="text-xs bg-green-50 text-green-600 border-green-100 flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
                        Live
                      </Badge>
                    </div>

                    <h3 className="font-semibold text-sm text-foreground leading-snug line-clamp-2">
                      {task.title}
                    </h3>

                    {/* Reward */}
                    <div className="flex items-center gap-1.5">
                      <span className="font-display font-bold text-2xl brand-gradient-text">
                        ${task.reward.toFixed(3)}
                      </span>
                    </div>

                    {/* Progress */}
                    <div>
                      <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                        <span>
                          {Number(task.completedCount)} of{" "}
                          {Number(task.maxWorkers)} workers found
                        </span>
                        <span>{progress.toFixed(0)}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>

                    <Badge className="self-start text-xs bg-indigo-50 text-indigo-600 border-indigo-100">
                      ✓ Live Task Verified
                    </Badge>
                  </motion.div>
                );
              })}
            </div>
          )}

          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg" className="gap-2">
              <Link to="/login">
                View All Tasks
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Three simple steps to start earning from anywhere in the world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "01",
                title: "Register Account",
                desc: "Create your free account in seconds. No verification hassle, no hidden fees. Just sign up and dive in.",
                icon: UserPlus,
                gradient: "from-indigo-500 to-purple-600",
              },
              {
                step: "02",
                title: "Select & Finish",
                desc: "Browse hundreds of micro-tasks daily. Pick the ones that match your skills and complete them with ease.",
                icon: Search,
                gradient: "from-purple-500 to-pink-600",
              },
              {
                step: "03",
                title: "Get Paid",
                desc: "Once your work is approved, earnings hit your wallet instantly. Withdraw via bKash, Rocket, Nagad, or Bank.",
                icon: TrendingUp,
                gradient: "from-pink-500 to-rose-600",
              },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[calc(50%+3rem)] right-[-calc(50%-3rem)] h-px bg-gradient-to-r from-border to-transparent" />
                )}

                <div
                  className={`inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} text-white shadow-soft-lg mb-6`}
                >
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="absolute top-0 right-[calc(50%-2.5rem)] -translate-y-1 text-xs font-bold text-muted-foreground/40 font-display">
                  {step.step}
                </div>
                <h3 className="font-display font-bold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[#06050f] relative overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-50" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <Zap className="h-12 w-12 mx-auto mb-6 text-indigo-400" />
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Join thousands of workers earning daily. Your first task is
              waiting.
            </p>
            <Button
              size="lg"
              asChild
              className="brand-gradient text-white border-0 hover:opacity-90 transition-opacity shadow-glow-purple px-10 text-base font-semibold"
            >
              <Link to="/register">
                Join Now — It's Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
