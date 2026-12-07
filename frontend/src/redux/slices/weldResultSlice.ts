import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000';

export interface WeldResult {
  resultId: number;
  configurationId: number;
  modelId: number | null;
  employeeId: number;
  welderId: number | null;
  defectId: number | null;
  jointType: string;
  metalThickness: string;
  weldType: string;
  filletSize: string | null;
  welderParamType: string;
  welderCurrent: string;
  weldSpeed: string | null;
  maxRotation: string | null;
  lowPassFilter: string | null;
  enableTouchBasedSearch: boolean;
  startArcTime: string | null;
  startArcCurrentAmperage: string | null;
  startArcVoltage: string | null;
  startGasTime: string | null;
  startRampUpTime: string | null;
  workArcTime: string | null;
  workArcCurrentAmperage: string | null;
  workArcVoltage: string | null;
  workGasTime: string | null;
  workRampUpTime: string | null;
  endArcTime: string | null;
  endArcCurrentAmperage: string | null;
  endArcVoltage: string | null;
  endGasTime: string | null;
  endRampUpTime: string | null;
  weaving: boolean;
  weavingMethod: string | null;
  swingLAmplitude: string | null;
  swingRAmplitude: string | null;
  weaveFreq: string | null;
  leftDwell: string | null;
  rightDwell: string | null;
  enableArcTracking: boolean;
  noLateralCorrection: boolean;
  noVerticalCorrection: boolean;
  maxVerticalCorrAngle: string | null;
  maxLateralCorrAngle: string | null;
  verticalOffsetLimit: string | null;
  lateralOffsetLimit: string | null;
  leftAndRightCurrentComp: string | null;
  resultPhotoPath: string | null;
  comment: string | null;
  qualityScoreWelder: number | null;
  qualityScoreOtk: number | null;
  isMetalCleaned: boolean;
  weldingDate: string;
  configuration?: any;
  model?: any;
  employee?: any;
  welder?: any;
  defect?: any;
}

interface WeldResultState {
  results: WeldResult[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: WeldResultState = {
  results: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchWeldResults = createAsyncThunk(
  'weldResult/fetchStatus',
  async () => {
    const { data } = await axios.get<WeldResult[]>(`${API_BASE_URL}/weld-result`);
    return data;
  }
);

export const createWeldResult = createAsyncThunk(
  'weldResult/createStatus',
  async (dto: Partial<WeldResult>) => {
    const { data } = await axios.post<WeldResult>(`${API_BASE_URL}/weld-result`, dto);
    return data;
  }
);

export const updateWeldResult = createAsyncThunk(
  'weldResult/updateStatus',
  async ({ id, ...updateData }: { id: number } & Partial<WeldResult>) => {
    const { data } = await axios.patch<WeldResult>(`${API_BASE_URL}/weld-result/${id}`, updateData);
    return data;
  }
);

export const deleteWeldResult = createAsyncThunk(
  'weldResult/deleteStatus',
  async (id: number) => {
    await axios.delete(`${API_BASE_URL}/weld-result/${id}`);
    return id;
  }
);

const weldResultSlice = createSlice({
  name: 'weldResult',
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
      .addCase(fetchWeldResults.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeldResults.fulfilled, (state, action: PayloadAction<WeldResult[]>) => {
        state.status = 'succeeded';
        state.results = action.payload;
      })
      .addCase(fetchWeldResults.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки результатов';
      })
      .addCase(createWeldResult.fulfilled, (state, action: PayloadAction<WeldResult>) => {
        state.results.push(action.payload);
        state.successMessage = 'Результат успешно добавлен';
      })
      .addCase(updateWeldResult.fulfilled, (state, action: PayloadAction<WeldResult>) => {
        const index = state.results.findIndex((r) => r.resultId === action.payload.resultId);
        if (index !== -1) {
          state.results[index] = action.payload;
        }
        state.successMessage = 'Результат успешно обновлён';
      })
      .addCase(deleteWeldResult.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteWeldResult.fulfilled, (state, action: PayloadAction<number>) => {
        state.results = state.results.filter((r) => r.resultId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Результат успешно удалён';
      })
      .addCase(deleteWeldResult.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении результата';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = weldResultSlice.actions;
export default weldResultSlice.reducer;