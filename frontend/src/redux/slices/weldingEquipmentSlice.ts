import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface WeldingEquipment {
  equipmentId: number;
  equipmentName: string;
  characteristic: string | null;
}

interface WeldingEquipmentState {
  equipments: WeldingEquipment[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: WeldingEquipmentState = {
  equipments: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchWeldingEquipments = createAsyncThunk(
  'weldingEquipment/fetchStatus',
  async () => {
    const { data } = await axios.get<WeldingEquipment[]>(`${API_BASE_URL}/welding-equipment`);
    return data;
  }
);

export const createWeldingEquipment = createAsyncThunk(
  'weldingEquipment/createStatus',
  async (dto: { equipmentName: string; characteristic?: string | null }) => {
    const { data } = await axios.post<WeldingEquipment>(`${API_BASE_URL}/welding-equipment`, dto);
    return data;
  }
);

export const updateWeldingEquipment = createAsyncThunk(
  'weldingEquipment/updateStatus',
  async ({ id, ...updateData }: { id: number; equipmentName?: string; characteristic?: string | null }) => {
    const { data } = await axios.patch<WeldingEquipment>(`${API_BASE_URL}/welding-equipment/${id}`, updateData);
    return data;
  }
);

export const deleteWeldingEquipment = createAsyncThunk(
  'weldingEquipment/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/welding-equipment/${id}`);
    return id;
  }
);

const weldingEquipmentSlice = createSlice({
  name: 'weldingEquipment',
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
      .addCase(fetchWeldingEquipments.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeldingEquipments.fulfilled, (state, action: PayloadAction<WeldingEquipment[]>) => {
        state.status = 'succeeded';
        state.equipments = action.payload;
      })
      .addCase(fetchWeldingEquipments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки оборудования';
      })
      .addCase(createWeldingEquipment.fulfilled, (state, action: PayloadAction<WeldingEquipment>) => {
        state.equipments.push(action.payload);
        state.successMessage = 'Оборудование успешно добавлено';
      })
      .addCase(updateWeldingEquipment.fulfilled, (state, action: PayloadAction<WeldingEquipment>) => {
        const index = state.equipments.findIndex((e) => e.equipmentId === action.payload.equipmentId);
        if (index !== -1) {
          state.equipments[index] = action.payload;
        }
        state.successMessage = 'Оборудование успешно обновлено';
      })
      .addCase(deleteWeldingEquipment.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteWeldingEquipment.fulfilled, (state, action: PayloadAction<number>) => {
        state.equipments = state.equipments.filter((e) => e.equipmentId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Оборудование успешно удалено';
      })
      .addCase(deleteWeldingEquipment.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении оборудования';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = weldingEquipmentSlice.actions;
export default weldingEquipmentSlice.reducer;