import {
  CheckCircle2,
  Clock3,
  ClipboardList,
  Loader2,
  RefreshCw,
  CalendarDays,
  UserRound,
  ArrowUpRight,
} from "lucide-react";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hook";
import {
  fetchMyTasks,
  updateMyTaskStatus,
} from "../../features/tasks/taskSlice";

import type { TaskStatus } from "../../types";

const EmployeeDashboard = () => {
  const dispatch = useAppDispatch();

  const { tasks, loading, error } = useAppSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    dispatch(fetchMyTasks());
  }, [dispatch]);

  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const completionPercentage =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const handleStatusChange = async (
    id: string,
    status: TaskStatus
  ) => {
    await dispatch(
      updateMyTaskStatus({
        id,
        status,
      })
    );
  };

  const getStatusClass = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";

      case "in-progress":
        return "bg-amber-50 text-amber-700 border-amber-100";

      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusLabel = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return "Completed";

      case "in-progress":
        return "In Progress";

      default:
        return "Todo";
    }
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />;

      case "in-progress":
        return <Loader2 className="h-4 w-4" />;

      default:
        return <Clock3 className="h-4 w-4" />;
    }
  };

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      description: "All assigned tasks",
      icon: ClipboardList,
      iconClass: "bg-indigo-50 text-indigo-600",
      accent: "from-indigo-500 to-violet-500",
    },
    {
      title: "To Do",
      value: todoTasks,
      description: "Waiting to start",
      icon: Clock3,
      iconClass: "bg-slate-100 text-slate-600",
      accent: "from-slate-400 to-slate-500",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      description: "Currently working",
      icon: Loader2,
      iconClass: "bg-amber-50 text-amber-600",
      accent: "from-amber-400 to-orange-500",
    },
    {
      title: "Completed",
      value: completedTasks,
      description: "Successfully finished",
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-600",
      accent: "from-emerald-400 to-teal-500",
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* =========================
          HEADER
      ========================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-6 text-white shadow-xl shadow-indigo-200 sm:p-8">
        {/* Decorative elements */}
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-300/20 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-indigo-100">
              <ClipboardList className="h-5 w-5" />
              <span className="text-sm font-semibold">
                Employee Workspace
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My Dashboard
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
              Stay on top of your assigned work, track progress,
              and keep your tasks moving forward.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(fetchMyTasks())}
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          >
            <RefreshCw
              className={`h-4 w-4 transition-transform ${
                loading ? "animate-spin" : "group-hover:rotate-180"
              }`}
            />

            Refresh Tasks
          </button>
        </div>
      </div>

      {/* =========================
          ERROR
      ========================= */}

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm font-medium text-red-700">
          <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-red-500" />
          <span>{error}</span>
        </div>
      )}

      {/* =========================
          STATISTICS
      ========================= */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Top accent */}
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${stat.accent}`}
              />

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {stat.description}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.iconClass} transition duration-300 group-hover:scale-110`}
                >
                  <Icon
                    className={`h-6 w-6 ${
                      stat.title === "In Progress"
                        ? "group-hover:animate-spin"
                        : ""
                    }`}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =========================
          PROGRESS OVERVIEW
      ========================= */}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50">
                <ArrowUpRight className="h-5 w-5 text-indigo-600" />
              </div>

              <h2 className="font-bold text-slate-900">
                Overall Progress
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Your current task completion rate.
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-2xl font-bold text-slate-900">
              {completionPercentage}%
            </p>

            <p className="text-xs text-slate-500">
              {completedTasks} of {totalTasks} completed
            </p>
          </div>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
            style={{
              width: `${completionPercentage}%`,
            }}
          />
        </div>
      </div>

      {/* =========================
          TASKS
      ========================= */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Task header */}
        <div className="border-b border-slate-200 p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50">
                  <ClipboardList className="h-5 w-5 text-indigo-600" />
                </div>

                <h2 className="font-bold text-slate-900">
                  My Tasks
                </h2>

                <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-600">
                  {tasks.length}
                </span>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                Manage and update the tasks assigned to you.
              </p>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && tasks.length === 0 ? (
          <div className="space-y-4 p-5 sm:p-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl bg-slate-100"
              />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50">
              <ClipboardList className="h-7 w-7 text-indigo-400" />
            </div>

            <h3 className="mt-5 font-bold text-slate-900">
              No tasks assigned
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
              You don't have any tasks assigned to you yet.
              New tasks will appear here once they're assigned.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <div
                key={task._id}
                className="group p-5 transition duration-200 hover:bg-slate-50 sm:p-6"
              >
                <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                  {/* Task information */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                          {task.title}
                        </h3>

                        <p className="mt-1.5 max-w-3xl text-sm leading-6 text-slate-500">
                          {task.description}
                        </p>
                      </div>

                      {/* Mobile status */}
                      <span
                        className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold xl:hidden ${getStatusClass(
                          task.status
                        )}`}
                      >
                        {getStatusIcon(task.status)}
                        {getStatusLabel(task.status)}
                      </span>
                    </div>

                    {/* Meta */}
                    <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays className="h-4 w-4 text-slate-400" />

                        <span>
                          {task.dueDate
                            ? new Date(
                                task.dueDate
                              ).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "No due date"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <UserRound className="h-4 w-4 text-slate-400" />

                        <span>
                          Created by{" "}
                          <span className="font-semibold text-slate-600">
                            {task.createdBy?.name || "Admin"}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Status controls */}
                  <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center xl:w-auto">
                    {/* Desktop status */}
                    <span
                      className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold xl:flex ${getStatusClass(
                        task.status
                      )}`}
                    >
                      {getStatusIcon(task.status)}
                      {getStatusLabel(task.status)}
                    </span>

                    <select
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(
                          task._id,
                          event.target.value as TaskStatus
                        )
                      }
                      disabled={loading}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 outline-none transition hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-60 sm:w-48"
                    >
                      <option value="todo">Todo</option>

                      <option value="in-progress">
                        In Progress
                      </option>

                      <option value="completed">
                        Completed
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;