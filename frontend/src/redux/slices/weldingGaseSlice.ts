import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface WeldingGase {
  gasId: number;
  gasName: string;
  characteristic: string | null;
}

interface WeldingGaseState {
  gases: WeldingGase[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: WeldingGaseState = {
  gases: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchWeldingGases = createAsyncThunk(
  'weldingGase/fetchStatus',
  async () => {
    console.log('[weldingGaseSlice] fetchWeldingGases → GET', `${API_BASE_URL}/welding-gase`);
    const { data } = await axios.get<WeldingGase[]>(`${API_BASE_URL}/welding-gase`);
    console.log('[weldingGaseSlice] fetchWeldingGases OK:', data);
    return data;
  }
);

export const createWeldingGase = createAsyncThunk(
  'weldingGase/createStatus',
  async (dto: { gasName: string; characteristic?: string | null }) => {
    console.log('[weldingGaseSlice] createWeldingGase → POST', `${API_BASE_URL}/welding-gase`, dto);
    const { data } = await axios.post<WeldingGase>(`${API_BASE_URL}/welding-gase`, dto);
    console.log('[weldingGaseSlice] createWeldingGase OK:', data);
    return data;
  }
);

export const updateWeldingGase = createAsyncThunk(
  'weldingGase/updateStatus',
  async ({ id, ...updateData }: { id: number; gasName?: string; characteristic?: string | null }) => {
    console.log('[weldingGaseSlice] updateWeldingGase → PATCH', `${API_BASE_URL}/welding-gase/${id}`, updateData);
    try {
      const { data } = await axios.patch<WeldingGase>(`${API_BASE_URL}/welding-gase/${id}`, updateData);
      console.log('[weldingGaseSlice] updateWeldingGase OK:', data);
      return data;
    } catch (err: any) {
      console.error('[weldingGaseSlice] updateWeldingGase ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteWeldingGase = createAsyncThunk(
  'weldingGase/deleteStatus',
  async (id: number) => {
    console.log('[weldingGaseSlice] deleteWeldingGase → DELETE', `${API_BASE_URL}/welding-gase/${id}`);
    await axios.delete(`${API_BASE_URL}/welding-gase/${id}`);
    console.log('[weldingGaseSlice] deleteWeldingGase OK:', id);
    return id;
  }
);

const weldingGaseSlice = createSlice({
  name: 'weldingGase',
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
      .addCase(fetchWeldingGases.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeldingGases.fulfilled, (state, action: PayloadAction<WeldingGase[]>) => {
        state.status = 'succeeded';
        state.gases = action.payload;
      })
      .addCase(fetchWeldingGases.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки газов';
        console.error('[weldingGaseSlice] fetchWeldingGases REJECTED:', state.error);
      })
      .addCase(createWeldingGase.fulfilled, (state, action: PayloadAction<WeldingGase>) => {
        console.log('[weldingGaseSlice] createWeldingGase.fulfilled payload:', action.payload);
        state.gases.push(action.payload);
        state.successMessage = 'Газ успешно добавлен';
      })
      .addCase(updateWeldingGase.fulfilled, (state, action: PayloadAction<WeldingGase>) => {
        console.log('[weldingGaseSlice] updateWeldingGase.fulfilled payload:', action.payload);
        const index = state.gases.findIndex((g) => g.gasId === action.payload.gasId);
        console.log('[weldingGaseSlice] updateWeldingGase index:', index);
        if (index !== -1) {
          state.gases[index] = action.payload;
        }
        state.successMessage = 'Газ успешно обновлён';
      })
      .addCase(updateWeldingGase.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении газа';
        console.error('[weldingGaseSlice] updateWeldingGase REJECTED:', action.error);
      })
      .addCase(deleteWeldingGase.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteWeldingGase.fulfilled, (state, action: PayloadAction<number>) => {
        state.gases = state.gases.filter((g) => g.gasId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Газ успешно удалён';
      })
      .addCase(deleteWeldingGase.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении газа';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = weldingGaseSlice.actions;
export default weldingGaseSlice.reducer;