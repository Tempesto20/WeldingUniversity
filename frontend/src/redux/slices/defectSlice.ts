import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface Defect {
  defectId: number;
  defectType: string;
}

interface DefectState {
  defects: Defect[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: DefectState = {
  defects: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchDefects = createAsyncThunk(
  'defect/fetchStatus',
  async () => {
    const { data } = await axios.get<Defect[]>(`${API_BASE_URL}/defect`);
    return data;
  }
);

export const createDefect = createAsyncThunk(
  'defect/createStatus',
  async (dto: { defectType: string }) => {
    const { data } = await axios.post<Defect>(`${API_BASE_URL}/defect`, dto);
    return data;
  }
);

export const updateDefect = createAsyncThunk(
  'defect/updateStatus',
  async ({ id, ...updateData }: { id: number; defectType?: string }) => {
    const { data } = await axios.patch<Defect>(`${API_BASE_URL}/defect/${id}`, updateData);
    return data;
  }
);

export const deleteDefect = createAsyncThunk(
  'defect/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/defect/${id}`);
    return id;
  }
);

const defectSlice = createSlice({
  name: 'defect',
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
      .addCase(fetchDefects.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchDefects.fulfilled, (state, action: PayloadAction<Defect[]>) => {
        state.status = 'succeeded';
        state.defects = action.payload;
      })
      .addCase(fetchDefects.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки дефектов';
      })
      .addCase(createDefect.fulfilled, (state, action: PayloadAction<Defect>) => {
        state.defects.push(action.payload);
        state.successMessage = 'Дефект успешно добавлен';
      })
      .addCase(updateDefect.fulfilled, (state, action: PayloadAction<Defect>) => {
        const index = state.defects.findIndex((d) => d.defectId === action.payload.defectId);
        if (index !== -1) {
          state.defects[index] = action.payload;
        }
        state.successMessage = 'Дефект успешно обновлён';
      })
      .addCase(deleteDefect.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteDefect.fulfilled, (state, action: PayloadAction<number>) => {
        state.defects = state.defects.filter((d) => d.defectId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Дефект успешно удалён';
      })
      .addCase(deleteDefect.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении дефекта';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = defectSlice.actions;
export default defectSlice.reducer;