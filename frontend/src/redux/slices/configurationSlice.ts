import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface Configuration {
  configurationId: number;
  robotId: number;
  equipmentId: number;
  gasId: number | null;
  wireId: number | null;
  configurationName: string;
  robot?: { robotId: number; robotName: string } | null;
  equipment?: { equipmentId: number; equipmentName: string } | null;
  gas?: { gasId: number; gasName: string } | null;
  wire?: { wireId: number; wireName: string } | null;
}

interface ConfigurationState {
  configurations: Configuration[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: ConfigurationState = {
  configurations: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchConfigurations = createAsyncThunk(
  'configuration/fetchStatus',
  async () => {
    const { data } = await axios.get<Configuration[]>(`${API_BASE_URL}/configuration`);
    return data;
  }
);

export const createConfiguration = createAsyncThunk(
  'configuration/createStatus',
  async (dto: {
    robotId: number;
    equipmentId: number;
    gasId?: number | null;
    wireId?: number | null;
    configurationName: string;
  }) => {
    const { data } = await axios.post<Configuration>(`${API_BASE_URL}/configuration`, dto);
    return data;
  }
);

export const updateConfiguration = createAsyncThunk(
  'configuration/updateStatus',
  async ({
    id,
    ...updateData
  }: {
    id: number;
    robotId?: number;
    equipmentId?: number;
    gasId?: number | null;
    wireId?: number | null;
    configurationName?: string;
  }) => {
    const { data } = await axios.patch<Configuration>(`${API_BASE_URL}/configuration/${id}`, updateData);
    return data;
  }
);

export const deleteConfiguration = createAsyncThunk(
  'configuration/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/configuration/${id}`);
    return id;
  }
);

const configurationSlice = createSlice({
  name: 'configuration',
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
      .addCase(fetchConfigurations.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchConfigurations.fulfilled, (state, action: PayloadAction<Configuration[]>) => {
        state.status = 'succeeded';
        state.configurations = action.payload;
      })
      .addCase(fetchConfigurations.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки конфигураций';
      })
      .addCase(createConfiguration.fulfilled, (state, action: PayloadAction<Configuration>) => {
        state.configurations.push(action.payload);
        state.successMessage = 'Конфигурация успешно добавлена';
      })
      .addCase(updateConfiguration.fulfilled, (state, action: PayloadAction<Configuration>) => {
        const index = state.configurations.findIndex(
          (c) => c.configurationId === action.payload.configurationId
        );
        if (index !== -1) {
          state.configurations[index] = action.payload;
        }
        state.successMessage = 'Конфигурация успешно обновлена';
      })
      .addCase(deleteConfiguration.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteConfiguration.fulfilled, (state, action: PayloadAction<number>) => {
        state.configurations = state.configurations.filter(
          (c) => c.configurationId !== action.payload
        );
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Конфигурация успешно удалена';
      })
      .addCase(deleteConfiguration.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении конфигурации';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = configurationSlice.actions;
export default configurationSlice.reducer;