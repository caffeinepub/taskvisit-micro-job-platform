import type { Task } from "@/backend.d";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useActiveTasks } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, ListTodo, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const CATEGORIES = [
  "All",
  "Social Media",
  "Writing",
  "Design",
  "Data Entry",
  "Marketing",
  "Research",
  "Testing",
  "Video",
];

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

function formatDate(ns: bigint): string {
  const ms = Number(ns) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function TaskCard({ task, index }: { task: Task; index: number }) {
  const progress =
    Number(task.maxWorkers) > 0
      ? Math.min(
          (Number(task.completedCount) / Number(task.maxWorkers)) * 100,
          100,
        )
      : 0;
  const isFull = Number(task.completedCount) >= Number(task.maxWorkers);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -3 }}
      data-ocid={`tasks.item.${index + 1}`}
      className="bg-white rounded-2xl p-5 border border-border/50 shadow-soft hover:shadow-card-hover transition-all flex flex-col gap-4"
    >
      {/* Header badges */}
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <Badge
          className={`text-xs font-medium ${getCategoryColor(task.category)}`}
        >
          {task.category}
        </Badge>
        {isFull ? (
          <Badge className="text-xs bg-red-50 text-red-600 border-red-100">
            Full
          </Badge>
        ) : (
          <Badge className="text-xs bg-green-50 text-green-600 border-green-100 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
            Active
          </Badge>
        )}
      </div>

      {/* Title */}
      <h3 className="font-semibold text-foreground leading-snug line-clamp-2">
        {task.title}
      </h3>

      {/* Description snippet */}
      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
        {task.description}
      </p>

      {/* Reward */}
      <div className="flex items-baseline gap-1">
        <span className="font-display font-extrabold text-2xl brand-gradient-text">
          ${task.reward.toFixed(3)}
        </span>
        <span className="text-xs text-muted-foreground">per task</span>
      </div>

      {/* Progress */}
      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {Number(task.completedCount)}/{Number(task.maxWorkers)} workers
          </span>
          <span className="font-medium">{progress.toFixed(0)}%</span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-muted-foreground">
          Posted {formatDate(task.createdAt)}
        </span>
        <Button
          size="sm"
          asChild
          disabled={isFull}
          className="brand-gradient text-white border-0 hover:opacity-90 text-xs gap-1.5"
        >
          <Link to="/tasks/$id" params={{ id: task.id.toString() }}>
            View Task
            <ArrowRight className="h-3 w-3" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}

export default function TasksPage() {
  const { data: tasks, isLoading } = useActiveTasks();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (!tasks) return [];
    return tasks.filter((t) => {
      const matchesSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [tasks, search, activeCategory]);

  // Get available categories from tasks
  const availableCategories = useMemo(() => {
    if (!tasks) return CATEGORIES;
    const cats = new Set(tasks.map((t) => t.category));
    return ["All", ...CATEGORIES.slice(1).filter((c) => cats.has(c))];
  }, [tasks]);

  return (
    <DashboardLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Browse Tasks
          </h1>
          <p className="text-muted-foreground">
            {isLoading ? "..." : `${filtered.length} tasks available`}
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-6 space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="tasks.search_input"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {availableCategories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-ocid="tasks.filter.tab"
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "brand-gradient text-white shadow-glow-indigo"
                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Task Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={`task-card-skel-${n}`}
                className="bg-white rounded-2xl p-5 border border-border/50 space-y-4"
              >
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-14 rounded-full" />
                </div>
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-1.5 w-full rounded-full" />
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-20 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="tasks.empty_state"
          >
            <ListTodo className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p className="font-medium">No tasks found</p>
            <p className="text-sm mt-1">Try adjusting your search or filters</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((task, i) => (
              <TaskCard key={task.id.toString()} task={task} index={i} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
