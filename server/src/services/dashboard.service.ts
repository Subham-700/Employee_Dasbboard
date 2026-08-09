import User from "../models/User.js";
import Task from "../models/Task.js";

export const getDashboardStats = async () => {
  const [
    totalEmployees,
    totalTasks,
    todo,
    inProgress,
    completed,
  ] = await Promise.all([
    User.countDocuments({ role: "employee" }),

    Task.countDocuments(),

    Task.countDocuments({
      status: "todo",
    }),

    Task.countDocuments({
      status: "in-progress",
    }),

    Task.countDocuments({
      status: "completed",
    }),
  ]);

  return {
    totalEmployees,
    totalTasks,
    todo,
    inProgress,
    completed,
  };
};