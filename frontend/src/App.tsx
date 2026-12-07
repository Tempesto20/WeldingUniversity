import React from 'react';
import { Provider } from 'react-redux';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { store } from './redux/store';
import Layout from './components/Layout/Layout';
import HomePage from './components/Home/HomePage';
import RobotManager from './components/Robots/RobotManager';
import PositionManager from './components/Positions/PositionManager';
import WeldingEquipmentManager from './components/WeldingEquipments/WeldingEquipmentManager';
import WeldingGaseManager from './components/WeldingGases/WeldingGaseManager';
import WeldingWireManager from './components/WeldingWires/WeldingWireManager';
import DefectManager from './components/Defects/DefectManager';
import Model3DManager from './components/Models3D/Model3DManager';
import EmployeeManager from './components/Employees/EmployeeManager';
import ConfigurationManager from './components/Configurations/ConfigurationManager';
import WeldResultManager from './components/WeldResults/WeldResultManager';
import AppUserManager from './components/AppUsers/AppUserManager';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/robots" element={<RobotManager />} />
            <Route path="/positions" element={<PositionManager />} />
            <Route path="/welding-equipments" element={<WeldingEquipmentManager />} />
            <Route path="/welding-gases" element={<WeldingGaseManager />} />
            <Route path="/welding-wires" element={<WeldingWireManager />} />
            <Route path="/defects" element={<DefectManager />} />
            <Route path="/models-3d" element={<Model3DManager />} />
            <Route path="/employees" element={<EmployeeManager />} />
            <Route path="/configurations" element={<ConfigurationManager />} />
            <Route path="/weld-results" element={<WeldResultManager />} />
            <Route path="/app-users" element={<AppUserManager />} />
          </Routes>
        </Layout>
      </Router>
    </Provider>
  );
}

export default App;