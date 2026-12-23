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
    console.log('[weldingEquipmentSlice] fetchWeldingEquipments → GET', `${API_BASE_URL}/welding-equipment`);
    const { data } = await axios.get<WeldingEquipment[]>(`${API_BASE_URL}/welding-equipment`);
    console.log('[weldingEquipmentSlice] fetchWeldingEquipments OK:', data);
    return data;
  }
);

export const createWeldingEquipment = createAsyncThunk(
  'weldingEquipment/createStatus',
  async (dto: { equipmentName: string; characteristic?: string | null }) => {
    console.log('[weldingEquipmentSlice] createWeldingEquipment → POST', `${API_BASE_URL}/welding-equipment`, dto);
    const { data } = await axios.post<WeldingEquipment>(`${API_BASE_URL}/welding-equipment`, dto);
    console.log('[weldingEquipmentSlice] createWeldingEquipment OK:', data);
    return data;
  }
);

export const updateWeldingEquipment = createAsyncThunk(
  'weldingEquipment/updateStatus',
  async ({ id, ...updateData }: { id: number; equipmentName?: string; characteristic?: string | null }) => {
    console.log('[weldingEquipmentSlice] updateWeldingEquipment → PATCH', `${API_BASE_URL}/welding-equipment/${id}`, updateData);
    try {
      const { data } = await axios.patch<WeldingEquipment>(`${API_BASE_URL}/welding-equipment/${id}`, updateData);
      console.log('[weldingEquipmentSlice] updateWeldingEquipment OK:', data);
      return data;
    } catch (err: any) {
      console.error('[weldingEquipmentSlice] updateWeldingEquipment ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteWeldingEquipment = createAsyncThunk(
  'weldingEquipment/deleteStatus',
  async (id: number) => {
    console.log('[weldingEquipmentSlice] deleteWeldingEquipment → DELETE', `${API_BASE_URL}/welding-equipment/${id}`);
    await axios.delete(`${API_BASE_URL}/welding-equipment/${id}`);
    console.log('[weldingEquipmentSlice] deleteWeldingEquipment OK:', id);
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
        console.error('[weldingEquipmentSlice] fetchWeldingEquipments REJECTED:', state.error);
      })
      .addCase(createWeldingEquipment.fulfilled, (state, action: PayloadAction<WeldingEquipment>) => {
        console.log('[weldingEquipmentSlice] createWeldingEquipment.fulfilled payload:', action.payload);
        state.equipments.push(action.payload);
        state.successMessage = 'Оборудование успешно добавлено';
      })
      .addCase(updateWeldingEquipment.fulfilled, (state, action: PayloadAction<WeldingEquipment>) => {
        console.log('[weldingEquipmentSlice] updateWeldingEquipment.fulfilled payload:', action.payload);
        const index = state.equipments.findIndex((e) => e.equipmentId === action.payload.equipmentId);
        console.log('[weldingEquipmentSlice] updateWeldingEquipment index:', index);
        if (index !== -1) {
          state.equipments[index] = action.payload;
        }
        state.successMessage = 'Оборудование успешно обновлено';
      })
      .addCase(updateWeldingEquipment.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении оборудования';
        console.error('[weldingEquipmentSlice] updateWeldingEquipment REJECTED:', action.error);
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