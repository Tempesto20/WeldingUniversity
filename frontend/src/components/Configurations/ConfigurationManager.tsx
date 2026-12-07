import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchConfigurations,
  createConfiguration,
  updateConfiguration,
  deleteConfiguration,
  clearSuccessMessage,
  resetDeleteStatus,
} from '../../redux/slices/configurationSlice';
import { fetchRobots } from '../../redux/slices/robotSlice';
import { fetchWeldingEquipments } from '../../redux/slices/weldingEquipmentSlice';
import { fetchWeldingGases } from '../../redux/slices/weldingGaseSlice';
import { fetchWeldingWires } from '../../redux/slices/weldingWireSlice';
import styles from '../../styles/common.module.scss';

const ConfigurationManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { configurations, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.configuration
  );
  const { robots } = useSelector((state: RootState) => state.robot);
  const { equipments } = useSelector((state: RootState) => state.weldingEquipment);
  const { gases } = useSelector((state: RootState) => state.weldingGase);
  const { wires } = useSelector((state: RootState) => state.weldingWire);

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({
    robotId: '',
    equipmentId: '',
    gasId: '',
    wireId: '',
    configurationName: '',
  });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchConfigurations());
    dispatch(fetchRobots());
    dispatch(fetchWeldingEquipments());
    dispatch(fetchWeldingGases());
    dispatch(fetchWeldingWires());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    if (item) {
      setSelected(item);
      setFormData({
        robotId: item.robotId?.toString() || '',
        equipmentId: item.equipmentId?.toString() || '',
        gasId: item.gasId?.toString() || '',
        wireId: item.wireId?.toString() || '',
        configurationName: item.configurationName || '',
      });
    } else {
      setSelected(null);
      setFormData({
        robotId: '',
        equipmentId: '',
        gasId: '',
        wireId: '',
        configurationName: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelected(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      robotId: parseInt(formData.robotId),
      equipmentId: parseInt(formData.equipmentId),
      gasId: formData.gasId ? parseInt(formData.gasId) : null,
      wireId: formData.wireId ? parseInt(formData.wireId) : null,
      configurationName: formData.configurationName,
    };
    if (selected) {
      dispatch(updateConfiguration({ id: selected.configurationId, ...payload }));
    } else {
      dispatch(createConfiguration(payload));
    }
    handleCloseDialog();
  };

  const handleOpenDeleteDialog = (id: number) => {
    setToDelete(id);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setToDelete(null);
  };

  const handleDelete = () => {
    if (toDelete) {
      dispatch(deleteConfiguration(toDelete));
      handleCloseDeleteDialog();
    }
  };

  const handleCloseSnackbar = () => {
    dispatch(clearSuccessMessage());
    if (deleteStatus === 'succeeded') {
      dispatch(resetDeleteStatus());
    }
  };

  const handleRefresh = () => {
    dispatch(fetchConfigurations());
    dispatch(fetchRobots());
    dispatch(fetchWeldingEquipments());
    dispatch(fetchWeldingGases());
    dispatch(fetchWeldingWires());
  };

  if (status === 'loading' && configurations.length === 0) {
    return (
      <div className={styles.pageContainer}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Загрузка данных...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <div className={styles.pageHeader}>
        <h1>Конфигурации интеллектуальной сварки</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить конфигурацию
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Название</th>
              <th>Робот</th>
              <th>Оборудование</th>
              <th>Газ</th>
              <th>Проволока</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {configurations.map((item) => (
              <tr key={item.configurationId}>
                <td>{item.configurationId}</td>
                <td>{item.configurationName}</td>
                <td>{item.robot?.robotName || `#${item.robotId}`}</td>
                <td>{item.equipment?.equipmentName || `#${item.equipmentId}`}</td>
                <td>{item.gas?.gasName || '—'}</td>
                <td>{item.wire?.wireName || '—'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={styles.btnSecondary}
                    style={{ minWidth: 'auto', padding: '6px 12px', marginRight: '8px' }}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.configurationId)}
                    className={styles.cancelButton}
                    style={{ minWidth: 'auto', padding: '6px 12px' }}
                  >
                    Удал.
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {openDialog && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>{selected ? 'Редактировать конфигурацию' : 'Добавить конфигурацию'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название конфигурации</label>
                <input
                  type="text"
                  name="configurationName"
                  value={formData.configurationName}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите название"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Робот</label>
                <select
                  name="robotId"
                  value={formData.robotId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Выберите робота</option>
                  {robots.map((r) => (
                    <option key={r.robotId} value={r.robotId}>
                      {r.robotName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Оборудование</label>
                <select
                  name="equipmentId"
                  value={formData.equipmentId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Выберите оборудование</option>
                  {equipments.map((e) => (
                    <option key={e.equipmentId} value={e.equipmentId}>
                      {e.equipmentName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Газ (необязательно)</label>
                <select
                  name="gasId"
                  value={formData.gasId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без газа</option>
                  {gases.map((g) => (
                    <option key={g.gasId} value={g.gasId}>
                      {g.gasName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Проволока (необязательно)</label>
                <select
                  name="wireId"
                  value={formData.wireId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без проволоки</option>
                  {wires.map((w) => (
                    <option key={w.wireId} value={w.wireId}>
                      {w.wireName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formActions}>
                <button onClick={handleCloseDialog} className={styles.cancelButton}>Отмена</button>
                <button onClick={handleSubmit} className={styles.submitButton}>
                  {selected ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openDeleteDialog && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>Подтверждение удаления</h2>
              <button onClick={handleCloseDeleteDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <p>Вы уверены, что хотите удалить конфигурацию?</p>
              <div className={styles.formActions}>
                <button onClick={handleCloseDeleteDialog} className={styles.cancelButton}>Отмена</button>
                <button onClick={handleDelete} className={styles.submitButton} disabled={deleteStatus === 'loading'}>
                  {deleteStatus === 'loading' ? 'Удаление...' : 'Удалить'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {successMessage && (
        <div className={`${styles.notification} ${styles.success}`}>
          <p>{successMessage}</p>
          <button onClick={handleCloseSnackbar} className={styles.notificationClose}>×</button>
        </div>
      )}
      {deleteStatus === 'failed' && (
        <div className={`${styles.notification} ${styles.error}`}>
          <p>{error || 'Ошибка при удалении'}</p>
          <button onClick={handleCloseSnackbar} className={styles.notificationClose}>×</button>
        </div>
      )}
    </div>
  );
};

export default ConfigurationManager;