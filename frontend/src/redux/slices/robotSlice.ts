import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

// Типы
export interface Robot {
  robotId: number;
  robotName: string;
  characteristic: string | null;
}

interface RobotState {
  robots: Robot[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: RobotState = {
  robots: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

// --- Thunks ---
export const fetchRobots = createAsyncThunk(
  'robot/fetchRobotsStatus',
  async () => {
    const { data } = await axios.get<Robot[]>(`${API_BASE_URL}/robot`);
    return data;
  }
);

export const createRobot = createAsyncThunk(
  'robot/createRobotStatus',
  async (robotData: { robotName: string; characteristic?: string | null }) => {
    const { data } = await axios.post<Robot>(`${API_BASE_URL}/robot`, robotData);
    return data;
  }
);

export const updateRobot = createAsyncThunk(
  'robot/updateRobotStatus',
  async ({ id, ...updateData }: { id: number; robotName?: string; characteristic?: string | null }) => {
    const { data } = await axios.patch<Robot>(`${API_BASE_URL}/robot/${id}`, updateData);
    return data;
  }
);

export const deleteRobot = createAsyncThunk(
  'robot/deleteRobotStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/robot/${id}`);
    return id;
  }
);

// --- Slice ---
const robotSlice = createSlice({
  name: 'robot',
  initialState,
  reducers: {
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
    resetDeleteStatus: (state) => {
      state.deleteStatus = 'idle';
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchRobots.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchRobots.fulfilled, (state, action: PayloadAction<Robot[]>) => {
        state.status = 'succeeded';
        state.robots = action.payload;
      })
      .addCase(fetchRobots.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки роботов';
      })
      // Create
      .addCase(createRobot.fulfilled, (state, action: PayloadAction<Robot>) => {
        state.robots.push(action.payload);
        state.successMessage = 'Робот успешно добавлен';
      })
      // Update
      .addCase(updateRobot.fulfilled, (state, action: PayloadAction<Robot>) => {
        const index = state.robots.findIndex((r) => r.robotId === action.payload.robotId);
        if (index !== -1) {
          state.robots[index] = action.payload;
        }
        state.successMessage = 'Робот успешно обновлён';
      })
      // Delete
      .addCase(deleteRobot.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteRobot.fulfilled, (state, action: PayloadAction<number>) => {
        state.robots = state.robots.filter((r) => r.robotId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Робот успешно удалён';
      })
      .addCase(deleteRobot.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении робота';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = robotSlice.actions;
export default robotSlice.reducer;