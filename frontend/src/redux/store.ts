import { configureStore } from '@reduxjs/toolkit';
import robotReducer from './slices/robotSlice';
import positionReducer from './slices/positionSlice';
import weldingEquipmentReducer from './slices/weldingEquipmentSlice';
import weldingGaseReducer from './slices/weldingGaseSlice';
import weldingWireReducer from './slices/weldingWireSlice';
import defectReducer from './slices/defectSlice';
import model3DReducer from './slices/model3DSlice';
import employeeReducer from './slices/employeeSlice';
import configurationReducer from './slices/configurationSlice';
import weldResultReducer from './slices/weldResultSlice';
import appUserReducer from './slices/appUserSlice';

export const store = configureStore({
  reducer: {
    robot: robotReducer,
    position: positionReducer,
    weldingEquipment: weldingEquipmentReducer,
    weldingGase: weldingGaseReducer,
    weldingWire: weldingWireReducer,
    defect: defectReducer,
    model3D: model3DReducer,
    employee: employeeReducer,
    configuration: configurationReducer,
    weldResult: weldResultReducer,
    appUser: appUserReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;