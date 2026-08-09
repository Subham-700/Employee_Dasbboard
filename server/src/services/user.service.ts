import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";
import Task from "../models/Task.js";
import AppError from "../utils/AppError.js";

interface CreateEmployeeData {
  name: string;
  email: string;
  password: string;
}

interface UpdateEmployeeData {
  name?: string;
  email?: string;
  password?: string;
}

export const getEmployees = async () => {
  return User.find({ role: "employee" })
    .select("-password")
    .sort({ createdAt: -1 });
};

export const getEmployeeById = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid employee ID", 400);
  }

  const employee = await User.findOne({
    _id: id,
    role: "employee",
  }).select("-password");

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  return employee;
};

export const createEmployee = async ({
  name,
  email,
  password,
}: CreateEmployeeData) => {
  const existingEmployee = await User.findOne({ email });

  if (existingEmployee) {
    throw new AppError("User with this email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const employee = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "employee",
  });

  return {
    id: employee._id,
    name: employee.name,
    email: employee.email,
    role: employee.role,
    createdAt: employee.createdAt,
  };
};

export const updateEmployee = async (
  id: string,
  data: UpdateEmployeeData
) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid employee ID", 400);
  }

  const employee = await User.findOne({
    _id: id,
    role: "employee",
  });

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  if (data.email && data.email !== employee.email) {
    const emailExists = await User.findOne({
      email: data.email,
      _id: { $ne: id },
    });

    if (emailExists) {
      throw new AppError("Email already in use", 409);
    }
  }

  if (data.name !== undefined) {
    employee.name = data.name;
  }

  if (data.email !== undefined) {
    employee.email = data.email;
  }

  if (data.password !== undefined) {
    employee.password = await bcrypt.hash(data.password, 12);
  }

  await employee.save();

  return {
    id: employee._id,
    name: employee.name,
    email: employee.email,
    role: employee.role,
    updatedAt: employee.updatedAt,
  };
};

export const deleteEmployee = async (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError("Invalid employee ID", 400);
  }

  const employee = await User.findOne({
    _id: id,
    role: "employee",
  });

  if (!employee) {
    throw new AppError("Employee not found", 404);
  }

  const assignedTask = await Task.findOne({
    assignedTo: id,
  });

  if (assignedTask) {
    throw new AppError(
      "Cannot delete employee with assigned tasks",
      400
    );
  }

  await User.deleteOne({ _id: id });

  return {
    id,
    message: "Employee deleted successfully",
  };
};