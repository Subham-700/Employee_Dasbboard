import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

import type {
  Employee,
  EmployeeResponse,
  EmployeesResponse,
} from "../../types";

interface EmployeeState {
  employees: Employee[];
  loading: boolean;
  error: string | null;
}

const initialState: EmployeeState = {
  employees: [],
  loading: false,
  error: null,
};

// =========================
// FETCH EMPLOYEES
// =========================

export const fetchEmployees = createAsyncThunk<
  Employee[],
  void,
  { rejectValue: string }
>(
  "employees/fetchEmployees",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/users");

      return response.data.data.map((employee: any) => ({
        ...employee,
        _id: employee._id || employee.id,
      }));
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to fetch employees."
      );
    }
  }
);
// =========================
// CREATE EMPLOYEE
// =========================

export const createEmployee = createAsyncThunk<
  Employee,
  {
    name: string;
    email: string;
    password: string;
  },
  { rejectValue: string }
>(
  "employees/createEmployee",
  async (employeeData, { rejectWithValue }) => {
    try {
      const response = await api.post(
        "/users",
        employeeData
      );

      const employee = response.data.data;

      return {
        ...employee,
        _id: employee._id || employee.id,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to create employee."
      );
    }
  }
);
// =========================
// UPDATE EMPLOYEE
// =========================

export const updateEmployee = createAsyncThunk<
  Employee,
  {
    id: string;
    data: {
      name?: string;
      email?: string;
      password?: string;
    };
  },
  { rejectValue: string }
>(
  "employees/updateEmployee",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/users/${id}`, data);

      const employee = response.data.data;

      return {
        ...employee,
        _id: employee._id || employee.id,
      };
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to update employee."
      );
    }
  }
);
// =========================
// DELETE EMPLOYEE
// =========================

export const deleteEmployee = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("employees/deleteEmployee", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/users/${id}`);

    return id;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to delete employee.",
    );
  }
});

// =========================
// SLICE
// =========================

const employeeSlice = createSlice({
  name: "employees",
  initialState,

  reducers: {
    clearEmployeeError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // =========================
      // FETCH
      // =========================

      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;

        state.employees = action.payload.map((employee) => ({
          ...employee,
          _id: employee._id,
        }));
      })

      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch employees.";
      })

      // =========================
      // CREATE
      // =========================

      .addCase(createEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createEmployee.fulfilled, (state, action) => {
        state.loading = false;

        state.employees.unshift(action.payload);
      })

      .addCase(createEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create employee.";
      })

      // =========================
      // UPDATE
      // =========================

      .addCase(updateEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.loading = false;

        const updatedEmployee = action.payload;

        const index = state.employees.findIndex(
          (employee) => employee._id === updatedEmployee._id,
        );

        if (index !== -1) {
          state.employees[index] = updatedEmployee;
        }
      })

      .addCase(updateEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update employee.";
      })

      // =========================
      // DELETE
      // =========================

      .addCase(deleteEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.loading = false;

        state.employees = state.employees.filter(
          (employee) => employee._id !== action.payload,
        );
      })

      .addCase(deleteEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete employee.";
      });
  },
});

export const { clearEmployeeError } = employeeSlice.actions;

export default employeeSlice.reducer;
