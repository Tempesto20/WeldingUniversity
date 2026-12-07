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
    const { data } = await axios.get<Position[]>(`${API_BASE_URL}/position`);
    return data;
  }
);

export const createPosition = createAsyncThunk(
  'position/createPositionStatus',
  async (positionData: { positionName: string }) => {
    const { data } = await axios.post<Position>(`${API_BASE_URL}/position`, positionData);
    return data;
  }
);

export const updatePosition = createAsyncThunk(
  'position/updatePositionStatus',
  async ({ id, ...updateData }: { id: number; positionName?: string }) => {
    const { data } = await axios.patch<Position>(`${API_BASE_URL}/position/${id}`, updateData);
    return data;
  }
);

export const deletePosition = createAsyncThunk(
  'position/deletePositionStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/position/${id}`);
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
      })
      .addCase(createPosition.fulfilled, (state, action: PayloadAction<Position>) => {
        state.positions.push(action.payload);
        state.successMessage = 'Должность успешно добавлена';
      })
      .addCase(updatePosition.fulfilled, (state, action: PayloadAction<Position>) => {
        const index = state.positions.findIndex((p) => p.positionId === action.payload.positionId);
        if (index !== -1) {
          state.positions[index] = action.payload;
        }
        state.successMessage = 'Должность успешно обновлена';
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