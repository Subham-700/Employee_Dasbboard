import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  ListTodo,
  Users,
} from "lucide-react";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hook";
import { fetchEmployees } from "../../features/employees/employeeSlice";
import { fetchTasks } from "../../features/tasks/taskSlice";
import StatCard from "../../components/common/StatCard";

const Dashboard = () => {
  const dispatch = useAppDispatch();

  const { employees } = useAppSelector((state) => state.employees);

  const { tasks, loading, error } = useAppSelector(
    (state) => state.tasks
  );

  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchTasks());
  }, [dispatch]);

  const totalEmployees = employees.filter(
    (employee) => employee.role === "employee"
  ).length;

  const totalTasks = tasks.length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const completionRate =
    totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

  const recentTasks = tasks.slice(0, 5);

  const stats = [
    {
      title: "Total Employees",
      value: totalEmployees,
      icon: Users,
      description: "All registered employees",
    },
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      description: "Tasks assigned to team",
    },
    {
      title: "In Progress",
      value: inProgressTasks,
      icon: Clock3,
      description: "Currently being worked on",
    },
    {
      title: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      description: "Successfully completed",
    },
  ];

  const getStatusClass = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";

      case "in-progress":
        return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";

      default:
        return "bg-slate-100 text-slate-700 ring-1 ring-slate-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";

      case "in-progress":
        return "In Progress";

      default:
        return "Todo";
    }
  };

  return (
    <div className="space-y-6">
      {/* =========================
          HEADER
      ========================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-6 shadow-xl shadow-indigo-200 sm:p-8">
        {/* Decorative circles */}
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 right-24 h-40 w-40 rounded-full bg-white/5" />

        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            Admin Dashboard
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Dashboard
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">
            Monitor your team's productivity, manage employees,
            and keep track of ongoing tasks.
          </p>
        </div>
      </div>

      {/* =========================
          STATS
      ========================= */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* =========================
          OVERVIEW
      ========================= */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Completion Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Task Completion
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {completionRate}%
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Completed tasks
              </span>

              <span className="font-semibold text-slate-700">
                {completedTasks}/{totalTasks}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                style={{
                  width: `${completionRate}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* In Progress */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                In Progress
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {inProgressTasks}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50">
              <Clock3 className="h-5 w-5 text-amber-600" />
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />

            <span className="text-sm text-slate-500">
              Tasks currently active
            </span>
          </div>
        </div>

        {/* Todo */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Pending Tasks
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {todoTasks}
              </h3>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
              <ListTodo className="h-5 w-5 text-indigo-600" />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-slate-500">
              Waiting to be started
            </span>

            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100">
              <ArrowUpRight className="h-4 w-4 text-slate-500" />
            </span>
          </div>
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
          RECENT TASKS
      ========================= */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">
                <ListTodo className="h-5 w-5 text-indigo-600" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Recent Tasks
                </h2>

                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Latest tasks assigned to employees
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />

            <span className="text-xs font-semibold text-slate-600">
              {recentTasks.length} Recent
            </span>
          </div>
        </div>

        {/* Loading */}
        {loading && tasks.length === 0 ? (
          <div className="space-y-4 p-5 sm:p-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl bg-slate-100"
              />
            ))}
          </div>
        ) : recentTasks.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <ListTodo className="h-7 w-7 text-slate-400" />
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              No tasks yet
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Create your first task and assign it to an
              employee to see it appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50">
                  <tr className="text-xs uppercase tracking-wide text-slate-500">
                    <th className="px-6 py-4 font-semibold">
                      Task
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Employee
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Status
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Due Date
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {recentTasks.map((task) => (
                    <tr
                      key={task._id}
                      className="group transition-colors hover:bg-slate-50/80"
                    >
                      {/* Task */}
                      <td className="max-w-md px-6 py-5">
                        <div>
                          <p className="font-semibold text-slate-900 transition group-hover:text-indigo-600">
                            {task.title}
                          </p>

                          <p className="mt-1 max-w-sm truncate text-xs text-slate-500">
                            {task.description}
                          </p>
                        </div>
                      </td>

                      {/* Employee */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                            {task.assignedTo?.name
                              ?.charAt(0)
                              .toUpperCase() || "?"}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-medium text-slate-800">
                              {task.assignedTo?.name ||
                                "Unknown"}
                            </p>

                            <p className="max-w-[180px] truncate text-xs text-slate-500">
                              {task.assignedTo?.email || "-"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusClass(
                            task.status
                          )}`}
                        >
                          {getStatusLabel(task.status)}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-5">
                        <span className="text-sm text-slate-500">
                          {task.dueDate
                            ? new Date(
                                task.dueDate
                              ).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "No due date"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-slate-100 md:hidden">
              {recentTasks.map((task) => (
                <div
                  key={task._id}
                  className="p-5 transition hover:bg-slate-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900">
                        {task.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                        {task.description}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClass(
                        task.status
                      )}`}
                    >
                      {getStatusLabel(task.status)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
                        {task.assignedTo?.name
                          ?.charAt(0)
                          .toUpperCase() || "?"}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-700">
                          {task.assignedTo?.name ||
                            "Unknown"}
                        </p>

                        <p className="truncate text-[11px] text-slate-400">
                          {task.assignedTo?.email || "-"}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                        Due
                      </p>

                      <p className="mt-0.5 text-xs font-semibold text-slate-600">
                        {task.dueDate
                          ? new Date(
                              task.dueDate
                            ).toLocaleDateString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                              }
                            )
                          : "No date"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;