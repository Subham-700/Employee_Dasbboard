import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

import type {
  CreateTaskData,
  Task,
  TaskStatus,
  UpdateTaskData,
} from "../../types";

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};

// =====================================================
// ADMIN — FETCH ALL TASKS
// =====================================================

export const fetchTasks = createAsyncThunk<
  Task[],
  void,
  { rejectValue: string }
>("tasks/fetchTasks", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/tasks");

    return response.data.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to fetch tasks."
    );
  }
});

// =====================================================
// ADMIN — CREATE TASK
// =====================================================

export const createTask = createAsyncThunk<
  Task,
  CreateTaskData,
  { rejectValue: string }
>("tasks/createTask", async (taskData, { rejectWithValue }) => {
  try {
    const response = await api.post("/tasks", taskData);

    return response.data.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to create task."
    );
  }
});

// =====================================================
// ADMIN — UPDATE TASK
// =====================================================

export const updateTask = createAsyncThunk<
  Task,
  {
    id: string;
    data: UpdateTaskData;
  },
  { rejectValue: string }
>("tasks/updateTask", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/tasks/${id}`, data);

    return response.data.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to update task."
    );
  }
});

// =====================================================
// ADMIN — DELETE TASK
// =====================================================

export const deleteTask = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>("tasks/deleteTask", async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/tasks/${id}`);

    return id;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to delete task."
    );
  }
});

// =====================================================
// EMPLOYEE — FETCH MY TASKS
// =====================================================

export const fetchMyTasks = createAsyncThunk<
  Task[],
  void,
  { rejectValue: string }
>("tasks/fetchMyTasks", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/employee/tasks/my-tasks");

    return response.data.data;
  } catch (error: any) {
    return rejectWithValue(
      error.response?.data?.message || "Unable to fetch your tasks."
    );
  }
});

// =====================================================
// EMPLOYEE — UPDATE TASK STATUS
// =====================================================

export const updateMyTaskStatus = createAsyncThunk<
  Task,
  {
    id: string;
    status: TaskStatus;
  },
  { rejectValue: string }
>(
  "tasks/updateMyTaskStatus",
  async ({ id, status }, { rejectWithValue }) => {
    try {
      const response = await api.patch(
        `/employee/tasks/${id}/status`,
        {
          status,
        }
      );

      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Unable to update task status."
      );
    }
  }
);

// =====================================================
// SLICE
// =====================================================

const taskSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    clearTaskError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // =================================================
      // ADMIN — FETCH TASKS
      // =================================================

      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })

      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to fetch tasks.";
      })

      // =================================================
      // ADMIN — CREATE TASK
      // =================================================

      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks.unshift(action.payload);
      })

      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to create task.";
      })

      // =================================================
      // ADMIN — UPDATE TASK
      // =================================================

      .addCase(updateTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        state.loading = false;

        const index = state.tasks.findIndex(
          (task) => task._id === action.payload._id
        );

        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })

      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to update task.";
      })

      // =================================================
      // ADMIN — DELETE TASK
      // =================================================

      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.loading = false;

        state.tasks = state.tasks.filter(
          (task) => task._id !== action.payload
        );
      })

      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to delete task.";
      })

      // =================================================
      // EMPLOYEE — FETCH MY TASKS
      // =================================================

      .addCase(fetchMyTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchMyTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })

      .addCase(fetchMyTasks.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Failed to fetch your tasks.";
      })

      // =================================================
      // EMPLOYEE — UPDATE STATUS
      // =================================================

      .addCase(updateMyTaskStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        updateMyTaskStatus.fulfilled,
        (state, action) => {
          state.loading = false;

          const index = state.tasks.findIndex(
            (task) =>
              task._id === action.payload._id
          );

          if (index !== -1) {
            state.tasks[index] = action.payload;
          }
        }
      )

      .addCase(
        updateMyTaskStatus.rejected,
        (state, action) => {
          state.loading = false;
          state.error =
            action.payload ||
            "Failed to update task status.";
        }
      );
  },
});

export const { clearTaskError } = taskSlice.actions;

export default taskSlice.reducer;