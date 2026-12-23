import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface Model3D {
  modelId: number;
  modelName: string;
  dimensions: string | null;
  screenshotPath: string | null;
  filePath: string | null;
}

interface Model3DState {
  models: Model3D[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: Model3DState = {
  models: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchModels3D = createAsyncThunk(
  'model3D/fetchStatus',
  async () => {
    console.log('[model3DSlice] fetchModels3D → GET', `${API_BASE_URL}/model-3d`);
    const { data } = await axios.get<Model3D[]>(`${API_BASE_URL}/model-3d`);
    console.log('[model3DSlice] fetchModels3D OK:', data);
    return data;
  }
);

export const createModel3D = createAsyncThunk(
  'model3D/createStatus',
  async (dto: {
    modelName: string;
    dimensions?: string | null;
    screenshotPath?: string | null;
    filePath?: string | null;
  }) => {
    console.log('[model3DSlice] createModel3D → POST', `${API_BASE_URL}/model-3d`, dto);
    const { data } = await axios.post<Model3D>(`${API_BASE_URL}/model-3d`, dto);
    console.log('[model3DSlice] createModel3D OK:', data);
    return data;
  }
);

export const updateModel3D = createAsyncThunk(
  'model3D/updateStatus',
  async ({
    id,
    ...updateData
  }: {
    id: number;
    modelName?: string;
    dimensions?: string | null;
    screenshotPath?: string | null;
    filePath?: string | null;
  }) => {
    console.log('[model3DSlice] updateModel3D → PATCH', `${API_BASE_URL}/model-3d/${id}`, updateData);
    try {
      const { data } = await axios.patch<Model3D>(`${API_BASE_URL}/model-3d/${id}`, updateData);
      console.log('[model3DSlice] updateModel3D OK:', data);
      return data;
    } catch (err: any) {
      console.error('[model3DSlice] updateModel3D ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteModel3D = createAsyncThunk(
  'model3D/deleteStatus',
  async (id: number) => {
    console.log('[model3DSlice] deleteModel3D → DELETE', `${API_BASE_URL}/model-3d/${id}`);
    await axios.delete(`${API_BASE_URL}/model-3d/${id}`);
    console.log('[model3DSlice] deleteModel3D OK:', id);
    return id;
  }
);

const model3DSlice = createSlice({
  name: 'model3D',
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
      .addCase(fetchModels3D.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchModels3D.fulfilled, (state, action: PayloadAction<Model3D[]>) => {
        state.status = 'succeeded';
        state.models = action.payload;
      })
      .addCase(fetchModels3D.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки 3D-моделей';
        console.error('[model3DSlice] fetchModels3D REJECTED:', state.error);
      })
      .addCase(createModel3D.fulfilled, (state, action: PayloadAction<Model3D>) => {
        console.log('[model3DSlice] createModel3D.fulfilled payload:', action.payload);
        state.models.push(action.payload);
        state.successMessage = '3D-модель успешно добавлена';
      })
      .addCase(updateModel3D.fulfilled, (state, action: PayloadAction<Model3D>) => {
        console.log('[model3DSlice] updateModel3D.fulfilled payload:', action.payload);
        const index = state.models.findIndex((m) => m.modelId === action.payload.modelId);
        console.log('[model3DSlice] updateModel3D index:', index);
        if (index !== -1) {
          state.models[index] = action.payload;
        }
        state.successMessage = '3D-модель успешно обновлена';
      })
      .addCase(updateModel3D.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении 3D-модели';
        console.error('[model3DSlice] updateModel3D REJECTED:', action.error);
      })
      .addCase(deleteModel3D.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteModel3D.fulfilled, (state, action: PayloadAction<number>) => {
        state.models = state.models.filter((m) => m.modelId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = '3D-модель успешно удалена';
      })
      .addCase(deleteModel3D.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении 3D-модели';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = model3DSlice.actions;
export default model3DSlice.reducer;