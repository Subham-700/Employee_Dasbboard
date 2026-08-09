import {
  CalendarDays,
  ClipboardList,
  Edit,
  Mail,
  Plus,
  Search,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "../../app/hook";
import {
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from "../../features/tasks/taskSlice";

import type {
  CreateTaskData,
  Task,
  TaskStatus,
  UpdateTaskData,
} from "../../types";

import { fetchEmployees } from "../../features/employees/employeeSlice";

interface TaskForm {
  title: string;
  description: string;
  assignedTo: string;
  dueDate: string;
  status: TaskStatus;
}

const emptyForm: TaskForm = {
  title: "",
  description: "",
  assignedTo: "",
  dueDate: "",
  status: "todo",
};

const Tasks = () => {
  const dispatch = useAppDispatch();

  const { tasks, loading, error } = useAppSelector(
    (state) => state.tasks
  );

  const { employees } = useAppSelector(
    (state) => state.employees
  );

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(
    null
  );

  const [form, setForm] = useState<TaskForm>(emptyForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    if (employees.length === 0) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, employees.length]);

  const filteredTasks = tasks.filter((task) => {
    const searchValue = search.toLowerCase();

    return (
      task.title.toLowerCase().includes(searchValue) ||
      task.description.toLowerCase().includes(searchValue) ||
      task.assignedTo?.name
        ?.toLowerCase()
        .includes(searchValue) ||
      task.assignedTo?.email
        ?.toLowerCase()
        .includes(searchValue)
    );
  });

  const employeeList = employees.filter(
    (employee) => employee.role === "employee"
  );

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  ).length;

  const handleInputChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
  };

  // =========================
  // CREATE
  // =========================

  const openCreateModal = () => {
    setEditingTask(null);
    setForm(emptyForm);
    setFormError("");
    setShowModal(true);
  };

  // =========================
  // EDIT
  // =========================

  const openEditModal = (task: Task) => {
    setEditingTask(task);

    setForm({
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo?._id || "",
      dueDate: task.dueDate
        ? task.dueDate.slice(0, 10)
        : "",
      status: task.status,
    });

    setFormError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setForm(emptyForm);
    setFormError("");
  };

  // =========================
  // VALIDATION
  // =========================

  const validateForm = () => {
    if (form.title.trim().length < 2) {
      setFormError(
        "Task title must contain at least 2 characters."
      );
      return false;
    }

    if (form.description.trim().length < 2) {
      setFormError(
        "Task description must contain at least 2 characters."
      );
      return false;
    }

    if (!form.assignedTo) {
      setFormError("Please select an employee.");
      return false;
    }

    return true;
  };

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (editingTask) {
      const data: UpdateTaskData = {
        title: form.title.trim(),
        description: form.description.trim(),
        assignedTo: form.assignedTo,
        status: form.status,
      };

      if (form.dueDate) {
        data.dueDate = new Date(
          `${form.dueDate}T00:00:00.000Z`
        ).toISOString();
      }

      const result = await dispatch(
        updateTask({
          id: editingTask._id,
          data,
        })
      );

      if (updateTask.fulfilled.match(result)) {
        closeModal();
      }

      return;
    }

    const data: CreateTaskData = {
      title: form.title.trim(),
      description: form.description.trim(),
      assignedTo: form.assignedTo,
    };

    if (form.dueDate) {
      data.dueDate = new Date(
        `${form.dueDate}T00:00:00.000Z`
      ).toISOString();
    }

    const result = await dispatch(createTask(data));

    if (createTask.fulfilled.match(result)) {
      closeModal();
    }
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    await dispatch(deleteTask(id));
  };

  // =========================
  // STATUS
  // =========================

  const getStatusClass = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return "bg-emerald-50 text-emerald-700";

      case "in-progress":
        return "bg-amber-50 text-amber-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  const getStatusDot = (status: TaskStatus) => {
    switch (status) {
      case "completed":
        return "bg-emerald-500";

      case "in-progress":
        return "bg-amber-500";

      default:
        return "bg-slate-400";
    }
  };

  const getStatusLabel = (status: TaskStatus) => {
    switch (status) {
      case "in-progress":
        return "In Progress";

      case "completed":
        return "Completed";

      default:
        return "Todo";
    }
  };

  return (
    <div className="min-h-full space-y-6 pb-8">

      {/* ========================= */}
      {/* HERO HEADER */}
      {/* ========================= */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 shadow-xl shadow-indigo-200 sm:p-8">

        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10" />

        <div className="absolute -bottom-24 right-24 h-44 w-44 rounded-full bg-white/5" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
              <ClipboardList className="h-6 w-6" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Tasks
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100">
              Create, assign and track employee tasks from one
              centralized workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-600 shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-indigo-50 sm:w-auto"
          >
            <Plus className="h-5 w-5" />
            Create Task
          </button>

        </div>
      </div>

      {/* ========================= */}
      {/* TASK STATS */}
      {/* ========================= */}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {/* Total */}

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Total Tasks
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {tasks.length}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:scale-105">
              <ClipboardList className="h-5 w-5" />
            </div>

          </div>
        </div>

        {/* Todo */}

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Todo
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {todoTasks}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:scale-105">
              <ClipboardList className="h-5 w-5" />
            </div>

          </div>
        </div>

        {/* Progress */}

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                In Progress
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {inProgressTasks}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:scale-105">
              <ClipboardList className="h-5 w-5" />
            </div>

          </div>
        </div>

        {/* Completed */}

        <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-medium text-slate-500 sm:text-sm">
                Completed
              </p>

              <p className="mt-1 text-2xl font-bold text-slate-900">
                {completedTasks}
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:scale-105">
              <ClipboardList className="h-5 w-5" />
            </div>

          </div>
        </div>

      </div>

      {/* ========================= */}
      {/* SEARCH */}
      {/* ========================= */}

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="font-bold text-slate-900">
              Task Directory
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Search tasks, descriptions or assigned employees.
            </p>
          </div>

          <div className="relative w-full sm:max-w-sm">

            <Search className="absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search tasks..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}

          </div>

        </div>

      </div>

      {/* ========================= */}
      {/* ERROR */}
      {/* ========================= */}

      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm font-medium text-red-700">
          <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-red-500" />
          <span>{error}</span>
        </div>
      )}

      {/* ========================= */}
      {/* TASK LIST */}
      {/* ========================= */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* List Header */}

        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ClipboardList className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                All Tasks
              </h3>

              <p className="text-xs text-slate-500">
                {filteredTasks.length} task
                {filteredTasks.length !== 1 ? "s" : ""} found
              </p>
            </div>

          </div>

          <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
            {filteredTasks.length} Results
          </span>

        </div>

        {/* ========================= */}
        {/* LOADING */}
        {/* ========================= */}

        {loading && tasks.length === 0 ? (

          <div className="space-y-4 p-5 sm:p-6">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex animate-pulse items-center gap-4 rounded-xl border border-slate-100 p-4"
              >
                <div className="h-11 w-11 rounded-xl bg-slate-100" />

                <div className="flex-1 space-y-2">
                  <div className="h-3 w-40 rounded bg-slate-100" />
                  <div className="h-3 w-64 rounded bg-slate-100" />
                </div>

                <div className="hidden h-8 w-20 rounded bg-slate-100 sm:block" />
              </div>
            ))}

          </div>

        ) : filteredTasks.length === 0 ? (

          /* ========================= */
          /* EMPTY */
          /* ========================= */

          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <ClipboardList className="h-7 w-7 text-slate-400" />
            </div>

            <h3 className="mt-5 font-bold text-slate-900">
              No tasks found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              {search
                ? "We couldn't find any tasks matching your search."
                : "No tasks have been created yet. Create your first task to get started."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateModal}
                className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                Create Task
              </button>
            )}

          </div>

        ) : (

          <>
            {/* ========================= */}
            {/* DESKTOP TABLE */}
            {/* ========================= */}

            <div className="hidden overflow-x-auto md:block">

              <table className="w-full text-left text-sm">

                <thead className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500">

                  <tr>
                    <th className="px-6 py-4">
                      Task
                    </th>

                    <th className="px-6 py-4">
                      Assigned To
                    </th>

                    <th className="px-6 py-4">
                      Due Date
                    </th>

                    <th className="px-6 py-4">
                      Status
                    </th>

                    <th className="px-6 py-4 text-right">
                      Actions
                    </th>
                  </tr>

                </thead>

                <tbody className="divide-y divide-slate-100">

                  {filteredTasks.map((task) => (

                    <tr
                      key={task._id}
                      className="group transition hover:bg-indigo-50/30"
                    >

                      {/* Task */}

                      <td className="max-w-sm px-6 py-4">

                        <div className="flex items-start gap-3">

                          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <ClipboardList className="h-4 w-4" />
                          </div>

                          <div className="min-w-0">

                            <p className="truncate font-semibold text-slate-900">
                              {task.title}
                            </p>

                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                              {task.description}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* Employee */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-3">

                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
                            {task.assignedTo?.name
                              ?.charAt(0)
                              .toUpperCase() || "?"}
                          </div>

                          <div className="min-w-0">

                            <p className="truncate font-semibold text-slate-800">
                              {task.assignedTo?.name ||
                                "Unknown"}
                            </p>

                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                              <Mail className="h-3 w-3" />

                              <span className="max-w-[180px] truncate">
                                {task.assignedTo?.email ||
                                  "-"}
                              </span>
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* Due Date */}

                      <td className="px-6 py-4">

                        <div className="flex items-center gap-2 text-slate-600">

                          <CalendarDays className="h-4 w-4 text-slate-400" />

                          <span>
                            {task.dueDate
                              ? new Date(
                                  task.dueDate
                                ).toLocaleDateString(
                                  undefined,
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )
                              : "No due date"}
                          </span>

                        </div>

                      </td>

                      {/* Status */}

                      <td className="px-6 py-4">

                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${getStatusClass(
                            task.status
                          )}`}
                        >

                          <span
                            className={`h-1.5 w-1.5 rounded-full ${getStatusDot(
                              task.status
                            )}`}
                          />

                          {getStatusLabel(task.status)}

                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-6 py-4">

                        <div className="flex justify-end gap-1.5">

                          <button
                            type="button"
                            onClick={() =>
                              openEditModal(task)
                            }
                            disabled={loading}
                            className="rounded-xl p-2.5 text-slate-400 transition hover:bg-indigo-100 hover:text-indigo-600 disabled:opacity-50"
                            title="Edit task"
                          >
                            <Edit className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(task._id)
                            }
                            disabled={loading}
                            className="rounded-xl p-2.5 text-slate-400 transition hover:bg-red-100 hover:text-red-600 disabled:opacity-50"
                            title="Delete task"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* ========================= */}
            {/* MOBILE CARDS */}
            {/* ========================= */}

            <div className="divide-y divide-slate-100 md:hidden">

              {filteredTasks.map((task) => (

                <div
                  key={task._id}
                  className="p-4 transition active:bg-slate-50"
                >

                  <div className="flex gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <ClipboardList className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-3">

                        <h4 className="min-w-0 truncate font-bold text-slate-900">
                          {task.title}
                        </h4>

                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${getStatusClass(
                            task.status
                          )}`}
                        >
                          {getStatusLabel(task.status)}
                        </span>

                      </div>

                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
                        {task.description}
                      </p>

                      {/* Assigned */}

                      <div className="mt-4 rounded-xl bg-slate-50 p-3">

                        <div className="flex items-center gap-2">

                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-[10px] font-bold text-white">
                            {task.assignedTo?.name
                              ?.charAt(0)
                              .toUpperCase() || "?"}
                          </div>

                          <div className="min-w-0">

                            <p className="truncate text-xs font-semibold text-slate-800">
                              {task.assignedTo?.name ||
                                "Unknown"}
                            </p>

                            <p className="truncate text-[11px] text-slate-400">
                              {task.assignedTo?.email ||
                                "-"}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* Bottom Info */}

                      <div className="mt-3 flex items-center justify-between">

                        <div className="flex items-center gap-1.5 text-xs text-slate-500">

                          <CalendarDays className="h-3.5 w-3.5 text-slate-400" />

                          {task.dueDate
                            ? new Date(
                                task.dueDate
                              ).toLocaleDateString(
                                undefined,
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "No due date"}

                        </div>

                        <div className="flex gap-1">

                          <button
                            type="button"
                            onClick={() =>
                              openEditModal(task)
                            }
                            disabled={loading}
                            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:opacity-50"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(task._id)
                            }
                            disabled={loading}
                            className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          </>
        )}

      </div>

      {/* ========================= */}
      {/* CREATE / EDIT MODAL */}
      {/* ========================= */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">

          <div className="max-h-[95vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  {editingTask ? (
                    <Edit className="h-5 w-5" />
                  ) : (
                    <Plus className="h-5 w-5" />
                  )}
                </div>

                <div>

                  <h2 className="font-bold text-slate-900">
                    {editingTask
                      ? "Edit Task"
                      : "Create Task"}
                  </h2>

                  <p className="text-xs text-slate-500">
                    {editingTask
                      ? "Update task information."
                      : "Assign a new task to an employee."}
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>

            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5 p-5 sm:p-6"
            >

              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {formError}
                </div>
              )}

              {/* Title */}

              <div>

                <label
                  htmlFor="task-title"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Task Title
                </label>

                <input
                  id="task-title"
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleInputChange}
                  placeholder="e.g. Build login page"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />

              </div>

              {/* Description */}

              <div>

                <label
                  htmlFor="task-description"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Description
                </label>

                <textarea
                  id="task-description"
                  name="description"
                  value={form.description}
                  onChange={handleInputChange}
                  placeholder="Describe what needs to be done..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />

              </div>

              {/* Employee */}

              <div>

                <label
                  htmlFor="task-employee"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Assign Employee
                </label>

                <div className="relative">

                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <select
                    id="task-employee"
                    name="assignedTo"
                    value={form.assignedTo}
                    onChange={handleInputChange}
                    className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                  >

                    <option value="">
                      Select employee
                    </option>

                    {employeeList.map((employee) => (
                      <option
                        key={employee._id}
                        value={employee._id}
                      >
                        {employee.name} — {employee.email}
                      </option>
                    ))}

                  </select>

                </div>

                {employeeList.length === 0 && (
                  <p className="mt-2 text-xs text-amber-600">
                    No employees available. Create an employee first.
                  </p>
                )}

              </div>

              {/* Due Date */}

              <div>

                <label
                  htmlFor="task-dueDate"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Due Date
                </label>

                <div className="relative">

                  <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                  <input
                    id="task-dueDate"
                    name="dueDate"
                    type="date"
                    value={form.dueDate}
                    onChange={handleInputChange}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Status */}

              {editingTask && (

                <div>

                  <label
                    htmlFor="task-status"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Status
                  </label>

                  <select
                    id="task-status"
                    name="status"
                    value={form.status}
                    onChange={handleInputChange}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                  >

                    <option value="todo">
                      Todo
                    </option>

                    <option value="in-progress">
                      In Progress
                    </option>

                    <option value="completed">
                      Completed
                    </option>

                  </select>

                </div>
              )}

              {/* Buttons */}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">

                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex flex-1 items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? editingTask
                      ? "Updating..."
                      : "Creating..."
                    : editingTask
                      ? "Update Task"
                      : "Create Task"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};

export default Tasks;