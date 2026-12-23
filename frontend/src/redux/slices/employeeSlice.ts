import axios from 'axios';
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://localhost:3000'; // ← backend на 3000

export interface Employee {
  employeeId: number;
  fullName: string;
  positionId: number;
  position?: { positionId: number; positionName: string } | null;
}

interface EmployeeState {
  employees: Employee[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  successMessage: string | null;
  deleteStatus: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: EmployeeState = {
  employees: [],
  status: 'idle',
  error: null,
  successMessage: null,
  deleteStatus: 'idle',
};

export const fetchEmployees = createAsyncThunk(
  'employee/fetchStatus',
  async () => {
    console.log('[employeeSlice] fetchEmployees → GET', `${API_BASE_URL}/employee`);
    const { data } = await axios.get<Employee[]>(`${API_BASE_URL}/employee`);
    console.log('[employeeSlice] fetchEmployees OK:', data);
    return data;
  }
);

export const createEmployee = createAsyncThunk(
  'employee/createStatus',
  async (dto: { fullName: string; positionId: number }) => {
    console.log('[employeeSlice] createEmployee → POST', `${API_BASE_URL}/employee`, dto);
    const { data } = await axios.post<Employee>(`${API_BASE_URL}/employee`, dto);
    console.log('[employeeSlice] createEmployee OK:', data);
    return data;
  }
);

export const updateEmployee = createAsyncThunk(
  'employee/updateStatus',
  async ({ id, ...updateData }: { id: number; fullName?: string; positionId?: number }) => {
    console.log('[employeeSlice] updateEmployee → PATCH', `${API_BASE_URL}/employee/${id}`, updateData);
    try {
      const { data } = await axios.patch<Employee>(`${API_BASE_URL}/employee/${id}`, updateData);
      console.log('[employeeSlice] updateEmployee OK:', data);
      return data;
    } catch (err: any) {
      console.error('[employeeSlice] updateEmployee ERROR:', {
        message: err?.message,
        status: err?.response?.status,
        data: err?.response?.data,
      });
      throw err;
    }
  }
);

export const deleteEmployee = createAsyncThunk(
  'employee/deleteStatus',
  async (id: number) => {
    console.log('[employeeSlice] deleteEmployee → DELETE', `${API_BASE_URL}/employee/${id}`);
    await axios.delete(`${API_BASE_URL}/employee/${id}`);
    console.log('[employeeSlice] deleteEmployee OK:', id);
    return id;
  }
);

const employeeSlice = createSlice({
  name: 'employee',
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
      .addCase(fetchEmployees.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action: PayloadAction<Employee[]>) => {
        state.status = 'succeeded';
        state.employees = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Ошибка загрузки сотрудников';
        console.error('[employeeSlice] fetchEmployees REJECTED:', state.error);
      })
      .addCase(createEmployee.fulfilled, (state, action: PayloadAction<Employee>) => {
        console.log('[employeeSlice] createEmployee.fulfilled payload:', action.payload);
        state.employees.push(action.payload);
        state.successMessage = 'Сотрудник успешно добавлен';
      })
      .addCase(updateEmployee.fulfilled, (state, action: PayloadAction<Employee>) => {
        console.log('[employeeSlice] updateEmployee.fulfilled payload:', action.payload);
        const index = state.employees.findIndex((e) => e.employeeId === action.payload.employeeId);
        console.log('[employeeSlice] updateEmployee index:', index);
        if (index !== -1) {
          state.employees[index] = action.payload;
        }
        state.successMessage = 'Сотрудник успешно обновлён';
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка при обновлении сотрудника';
        console.error('[employeeSlice] updateEmployee REJECTED:', action.error);
      })
      .addCase(deleteEmployee.pending, (state) => {
        state.deleteStatus = 'loading';
        state.error = null;
      })
      .addCase(deleteEmployee.fulfilled, (state, action: PayloadAction<number>) => {
        state.employees = state.employees.filter((e) => e.employeeId !== action.payload);
        state.deleteStatus = 'succeeded';
        state.successMessage = 'Сотрудник успешно удалён';
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.deleteStatus = 'failed';
        state.error = action.error.message || 'Ошибка при удалении сотрудника';
      });
  },
});

export const { clearSuccessMessage, resetDeleteStatus, clearError } = employeeSlice.actions;
export default employeeSlice.reducer;