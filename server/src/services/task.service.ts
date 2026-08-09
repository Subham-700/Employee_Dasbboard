import mongoose from "mongoose";

import Task, { TaskStatus } from "../models/Task.js";
import User from "../models/User.js";
import AppError from "../utils/AppError.js";

interface CreateTaskData {
  title: string;
  description: string;
  assignedTo: string;
  dueDate?: string;
}

interface UpdateTaskData {
  title?: string;
  description?: string;
  assignedTo?: string;
  dueDate?: string;
  status?: TaskStatus;
}

export const createTask = async (
  data: CreateTaskData,
  adminId: string
) => {
  const employee = await User.findOne({
    _id: data.assignedTo,
    role: "employee",
  });

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  const task = await Task.create({
    title: data.title,
    description: data.description,
    assignedTo: data.assignedTo,
    createdBy: adminId,
    dueDate: data.dueDate,
  });

  return Task.findById(task._id)
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email");
};

export const getAllTasks = async () => {
  return Task.find()
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
};

export const getTaskById = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task ID", 400);
  }

  const task = await Task.findById(id)
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email");

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  return task;
};

export const updateTask = async (
  id: string,
  data: UpdateTaskData
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task ID", 400);
  }

  const task = await Task.findById(id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  if (data.assignedTo) {
    const employee = await User.findOne({
      _id: data.assignedTo,
      role: "employee",
    });

    if (!employee) {
      throw new AppError("Employee not found", 404);
    }

    task.assignedTo = new mongoose.Types.ObjectId(
      data.assignedTo
    );
  }

  if (data.title !== undefined) {
    task.title = data.title;
  }

  if (data.description !== undefined) {
    task.description = data.description;
  }

  if (data.dueDate !== undefined) {
    task.dueDate = new Date(data.dueDate);
  }

  if (data.status !== undefined) {
    task.status = data.status;
  }

  await task.save();

  return Task.findById(task._id)
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email");
};

export const deleteTask = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid task ID", 400);
  }

  const task = await Task.findById(id);

  if (!task) {
    throw new AppError("Task not found", 404);
  }

  await Task.deleteOne({ _id: id });

  return {
    message: "Task deleted successfully",
  };
};

export const getMyTasks = async (employeeId: string) => {
  if (!mongoose.Types.ObjectId.isValid(employeeId)) {
    throw new AppError("Invalid employee ID", 400);
  }

  return Task.find({
    assignedTo: employeeId,
  })
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
};

export const updateMyTaskStatus = async (
  taskId: string,
  employeeId: string,
  status: TaskStatus
) => {
  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    throw new AppError("Invalid task ID", 400);
  }

  const task = await Task.findOne({
    _id: taskId,
    assignedTo: employeeId,
  });

  if (!task) {
    throw new AppError(
      "Task not found or task is not assigned to you",
      404
    );
  }

  task.status = status;

  await task.save();

  return Task.findById(task._id)
    .populate("assignedTo", "name email")
    .populate("createdBy", "name email");
};
