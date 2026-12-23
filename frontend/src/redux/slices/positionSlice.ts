import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface Position {
  positionId: number;
  positionName: string;
}

interface PositionState {
  positions: Position[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: PositionState = {
  positions: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchPositions = createAsyncThunk(
  'position/fetchPositionsStatus',
  async () => {
    console.log('[positionSlice] fetchPositions → GET', `${API_BASE_URL}/position`);
    const { data } = await axios.get<Position[]>(`${API_BASE_URL}/position`);
    console.log('[positionSlice] fetchPositions OK:', data);
    return data;
  }
);

export const createPosition = createAsyncThunk(
  'position/createPositionStatus',
  async (positionData: { positionName: string }) => {
    console.log('[positionSlice] createPosition → POST', `${API_BASE_URL}/position`, positionData);
    const { data } = await axios.post<Position>(`${API_BASE_URL}/position`, positionData);
    console.log('[positionSlice] createPosition OK:', data);
    return data;
  }
);

export const updatePosition = createAsyncThunk(
  'position/updatePositionStatus',
  async ({ id, ...updateData }: { id: number; positionName?: string }) => {
    console.log('[positionSlice] updatePosition → PATCH', `${API_BASE_URL}/position/${id}`, updateData);
    try {
      const { data } = await axios.patch<Position>(`${API_BASE_URL}/position/${id}`, updateData);
      console.log('[positionSlice] updatePosition OK:', data);
      return data;
    } catch (err: any) {
      console.error('[positionSlice] updatePosition ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deletePosition = createAsyncThunk(
  'position/deletePositionStatus',
  async (id: number) => {
    console.log('[positionSlice] deletePosition → DELETE', `${API_BASE_URL}/position/${id}`);
    await axios.delete(`${API_BASE_URL}/position/${id}`);
    console.log('[positionSlice] deletePosition OK:', id);
    return id;
  }
);

const positionSlice = createSlice({
  name: 'position',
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
      .addCase(fetchPositions.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPositions.fulfilled, (state, action: PayloadAction<Position[]>) => {
        state.status = 'succeeded';
        state.positions = action.payload;
      })
      .addCase(fetchPositions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки должностей';
        console.error('[positionSlice] fetchPositions REJECTED:', state.error);
      })
      .addCase(createPosition.fulfilled, (state, action: PayloadAction<Position>) => {
        console.log('[positionSlice] createPosition.fulfilled payload:', action.payload);
        state.positions.push(action.payload);
        state.successMessage = 'Должность успешно добавлена';
      })
      .addCase(updatePosition.fulfilled, (state, action: PayloadAction<Position>) => {
        console.log('[positionSlice] updatePosition.fulfilled payload:', action.payload);
        const index = state.positions.findIndex((p) => p.positionId === action.payload.positionId);
        console.log('[positionSlice] updatePosition index:', index);
        if (index !== -1) {
          state.positions[index] = action.payload;
        }
        state.successMessage = 'Должность успешно обновлена';
      })
      .addCase(updatePosition.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении должности';
        console.error('[positionSlice] updatePosition REJECTED:', action.error);
      })
      .addCase(deletePosition.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deletePosition.fulfilled, (state, action: PayloadAction<number>) => {
        state.positions = state.positions.filter((p) => p.positionId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Должность успешно удалена';
      })
      .addCase(deletePosition.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении должности';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = positionSlice.actions;
export default positionSlice.reducer;