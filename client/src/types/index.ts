export type UserRole = "admin" | "employee";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: User;
  };
}

export interface Employee {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

export interface EmployeeResponse {
  success: boolean;
  message?: string;
  data: Employee;
}

export interface EmployeesResponse {
  success: boolean;
  data: Employee[];
}

export type TaskStatus =
  | "todo"
  | "in-progress"
  | "completed";

export interface TaskUser {
  _id: string;
  name: string;
  email: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  assignedTo: TaskUser;
  createdBy: TaskUser;
  dueDate?: string;
  status: TaskStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  assignedTo: string;
  dueDate?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  assignedTo?: string;
  dueDate?: string;
  status?: TaskStatus;
}