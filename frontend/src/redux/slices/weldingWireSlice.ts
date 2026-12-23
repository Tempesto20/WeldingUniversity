import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface WeldingWire {
  wireId: number;
  wireName: string;
  characteristic: string | null;
}

interface WeldingWireState {
  wires: WeldingWire[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: WeldingWireState = {
  wires: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchWeldingWires = createAsyncThunk(
  'weldingWire/fetchStatus',
  async () => {
    console.log('[weldingWireSlice] fetchWeldingWires → GET', `${API_BASE_URL}/welding-wire`);
    const { data } = await axios.get<WeldingWire[]>(`${API_BASE_URL}/welding-wire`);
    console.log('[weldingWireSlice] fetchWeldingWires OK:', data);
    return data;
  }
);

export const createWeldingWire = createAsyncThunk(
  'weldingWire/createStatus',
  async (dto: { wireName: string; characteristic?: string | null }) => {
    console.log('[weldingWireSlice] createWeldingWire → POST', `${API_BASE_URL}/welding-wire`, dto);
    const { data } = await axios.post<WeldingWire>(`${API_BASE_URL}/welding-wire`, dto);
    console.log('[weldingWireSlice] createWeldingWire OK:', data);
    return data;
  }
);

export const updateWeldingWire = createAsyncThunk(
  'weldingWire/updateStatus',
  async ({ id, ...updateData }: { id: number; wireName?: string; characteristic?: string | null }) => {
    console.log('[weldingWireSlice] updateWeldingWire → PATCH', `${API_BASE_URL}/welding-wire/${id}`, updateData);
    try {
      const { data } = await axios.patch<WeldingWire>(`${API_BASE_URL}/welding-wire/${id}`, updateData);
      console.log('[weldingWireSlice] updateWeldingWire OK:', data);
      return data;
    } catch (err: any) {
      console.error('[weldingWireSlice] updateWeldingWire ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteWeldingWire = createAsyncThunk(
  'weldingWire/deleteStatus',
  async (id: number) => {
    console.log('[weldingWireSlice] deleteWeldingWire → DELETE', `${API_BASE_URL}/welding-wire/${id}`);
    await axios.delete(`${API_BASE_URL}/welding-wire/${id}`);
    console.log('[weldingWireSlice] deleteWeldingWire OK:', id);
    return id;
  }
);

const weldingWireSlice = createSlice({
  name: 'weldingWire',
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
      .addCase(fetchWeldingWires.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeldingWires.fulfilled, (state, action: PayloadAction<WeldingWire[]>) => {
        state.status = 'succeeded';
        state.wires = action.payload;
      })
      .addCase(fetchWeldingWires.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки проволоки';
        console.error('[weldingWireSlice] fetchWeldingWires REJECTED:', state.error);
      })
      .addCase(createWeldingWire.fulfilled, (state, action: PayloadAction<WeldingWire>) => {
        console.log('[weldingWireSlice] createWeldingWire.fulfilled payload:', action.payload);
        state.wires.push(action.payload);
        state.successMessage = 'Проволока успешно добавлена';
      })
      .addCase(updateWeldingWire.fulfilled, (state, action: PayloadAction<WeldingWire>) => {
        console.log('[weldingWireSlice] updateWeldingWire.fulfilled payload:', action.payload);
        const index = state.wires.findIndex((w) => w.wireId === action.payload.wireId);
        console.log('[weldingWireSlice] updateWeldingWire index:', index);
        if (index !== -1) {
          state.wires[index] = action.payload;
        }
        state.successMessage = 'Проволока успешно обновлена';
      })
      .addCase(updateWeldingWire.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении проволоки';
        console.error('[weldingWireSlice] updateWeldingWire REJECTED:', action.error);
      })
      .addCase(deleteWeldingWire.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteWeldingWire.fulfilled, (state, action: PayloadAction<number>) => {
        state.wires = state.wires.filter((w) => w.wireId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Проволока успешно удалена';
      })
      .addCase(deleteWeldingWire.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении проволоки';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = weldingWireSlice.actions;
export default weldingWireSlice.reducer;