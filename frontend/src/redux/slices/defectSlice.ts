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
    console.log('[defectSlice] fetchDefects → GET', `${API_BASE_URL}/defect`);
    const { data } = await axios.get<Defect[]>(`${API_BASE_URL}/defect`);
    console.log('[defectSlice] fetchDefects OK:', data);
    return data;
  }
);

export const createDefect = createAsyncThunk(
  'defect/createStatus',
  async (dto: { defectType: string }) => {
    console.log('[defectSlice] createDefect → POST', `${API_BASE_URL}/defect`, dto);
    const { data } = await axios.post<Defect>(`${API_BASE_URL}/defect`, dto);
    console.log('[defectSlice] createDefect OK:', data);
    return data;
  }
);

export const updateDefect = createAsyncThunk(
  'defect/updateStatus',
  async ({ id, ...updateData }: { id: number; defectType?: string }) => {
    console.log('[defectSlice] updateDefect → PATCH', `${API_BASE_URL}/defect/${id}`, updateData);
    try {
      const { data } = await axios.patch<Defect>(`${API_BASE_URL}/defect/${id}`, updateData);
      console.log('[defectSlice] updateDefect OK:', data);
      return data;
    } catch (err: any) {
      console.error('[defectSlice] updateDefect ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteDefect = createAsyncThunk(
  'defect/deleteStatus',
  async (id: number) => {
    console.log('[defectSlice] deleteDefect → DELETE', `${API_BASE_URL}/defect/${id}`);
    await axios.delete(`${API_BASE_URL}/defect/${id}`);
    console.log('[defectSlice] deleteDefect OK:', id);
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
        console.error('[defectSlice] fetchDefects REJECTED:', state.error);
      })
      .addCase(createDefect.fulfilled, (state, action: PayloadAction<Defect>) => {
        console.log('[defectSlice] createDefect.fulfilled payload:', action.payload);
        state.defects.push(action.payload);
        state.successMessage = 'Дефект успешно добавлен';
      })
      .addCase(updateDefect.fulfilled, (state, action: PayloadAction<Defect>) => {
        console.log('[defectSlice] updateDefect.fulfilled payload:', action.payload);
        const index = state.defects.findIndex((d) => d.defectId === action.payload.defectId);
        console.log('[defectSlice] updateDefect index:', index);
        if (index !== -1) {
          state.defects[index] = action.payload;
        }
        state.successMessage = 'Дефект успешно обновлён';
      })
      .addCase(updateDefect.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении дефекта';
        console.error('[defectSlice] updateDefect REJECTED:', action.error);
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