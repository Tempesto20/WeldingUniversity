import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export type UserRole = 'admin' | 'operator' | 'welder' | 'otk' | 'director' | 'manager' | 'technic';

export interface AppUser {
  userId: number;
  login: string;
  password: string;
  fullName: string;
  role: UserRole;
  employeeId: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  employee?: { employeeId: number; fullName: string } | null;
}

interface AppUserState {
  users: AppUser[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: AppUserState = {
  users: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchAppUsers = createAsyncThunk(
  'appUser/fetchStatus',
  async () => {
    const { data } = await axios.get<AppUser[]>(`${API_BASE_URL}/app-user`);
    return data;
  }
);

export const createAppUser = createAsyncThunk(
  'appUser/createStatus',
  async (dto: {
    login: string;
    password: string;
    fullName: string;
    role: UserRole;
    employeeId?: number | null;
    isActive?: boolean;
  }) => {
    const { data } = await axios.post<AppUser>(`${API_BASE_URL}/app-user`, dto);
    return data;
  }
);

export const updateAppUser = createAsyncThunk(
  'appUser/updateStatus',
  async ({
    id,
    ...updateData
  }: {
    id: number;
    login?: string;
    password?: string;
    fullName?: string;
    role?: UserRole;
    employeeId?: number | null;
    isActive?: boolean;
  }) => {
    const { data } = await axios.patch<AppUser>(`${API_BASE_URL}/app-user/${id}`, updateData);
    return data;
  }
);

export const deleteAppUser = createAsyncThunk(
  'appUser/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/app-user/${id}`);
    return id;
  }
);

const appUserSlice = createSlice({
  name: 'appUser',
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
      .addCase(fetchAppUsers.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchAppUsers.fulfilled, (state, action: PayloadAction<AppUser[]>) => {
        state.status = 'succeeded';
        state.users = action.payload;
      })
      .addCase(fetchAppUsers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки пользователей';
      })
      .addCase(createAppUser.fulfilled, (state, action: PayloadAction<AppUser>) => {
        state.users.push(action.payload);
        state.successMessage = 'Пользователь успешно добавлен';
      })
      .addCase(updateAppUser.fulfilled, (state, action: PayloadAction<AppUser>) => {
        const index = state.users.findIndex((u) => u.userId === action.payload.userId);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
        state.successMessage = 'Пользователь успешно обновлён';
      })
      .addCase(deleteAppUser.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteAppUser.fulfilled, (state, action: PayloadAction<number>) => {
        state.users = state.users.filter((u) => u.userId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Пользователь успешно удалён';
      })
      .addCase(deleteAppUser.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении пользователя';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = appUserSlice.actions;
export default appUserSlice.reducer;