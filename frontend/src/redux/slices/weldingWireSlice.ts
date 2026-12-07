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
    const { data } = await axios.get<WeldingWire[]>(`${API_BASE_URL}/welding-wire`);
    return data;
  }
);

export const createWeldingWire = createAsyncThunk(
  'weldingWire/createStatus',
  async (dto: { wireName: string; characteristic?: string | null }) => {
    const { data } = await axios.post<WeldingWire>(`${API_BASE_URL}/welding-wire`, dto);
    return data;
  }
);

export const updateWeldingWire = createAsyncThunk(
  'weldingWire/updateStatus',
  async ({ id, ...updateData }: { id: number; wireName?: string; characteristic?: string | null }) => {
    const { data } = await axios.patch<WeldingWire>(`${API_BASE_URL}/welding-wire/${id}`, updateData);
    return data;
  }
);

export const deleteWeldingWire = createAsyncThunk(
  'weldingWire/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/welding-wire/${id}`);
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
      })
      .addCase(createWeldingWire.fulfilled, (state, action: PayloadAction<WeldingWire>) => {
        state.wires.push(action.payload);
        state.successMessage = 'Проволока успешно добавлена';
      })
      .addCase(updateWeldingWire.fulfilled, (state, action: PayloadAction<WeldingWire>) => {
        const index = state.wires.findIndex((w) => w.wireId === action.payload.wireId);
        if (index !== -1) {
          state.wires[index] = action.payload;
        }
        state.successMessage = 'Проволока успешно обновлена';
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