import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchWeldResults,
  createWeldResult,
  updateWeldResult,
  deleteWeldResult,
  clearSuccessMessage,
  resetDeleteStatus,
} from '../../redux/slices/weldResultSlice';
import { fetchConfigurations } from '../../redux/slices/configurationSlice';
import { fetchModels3D } from '../../redux/slices/model3DSlice';
import { fetchEmployees } from '../../redux/slices/employeeSlice';
import { fetchDefects } from '../../redux/slices/defectSlice';
import styles from '../../styles/common.module.scss';

const WeldResultManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { results, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.weldResult
  );
  const { configurations } = useSelector((state: RootState) => state.configuration);
  const { models } = useSelector((state: RootState) => state.model3D);
  const { employees } = useSelector((state: RootState) => state.employee);
  const { defects } = useSelector((state: RootState) => state.defect);

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({
    configurationId: '',
    modelId: '',
    employeeId: '',
    welderId: '',
    defectId: '',
    jointType: '',
    metalThickness: '',
    weldType: 'V',
    filletSize: '',
    welderParamType: 'unary',
    welderCurrent: 'DC',
    weldSpeed: '',
    weldingDate: '',
    comment: '',
    qualityScoreWelder: '',
    qualityScoreOtk: '',
  });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchWeldResults());
    dispatch(fetchConfigurations());
    dispatch(fetchModels3D());
    dispatch(fetchEmployees());
    dispatch(fetchDefects());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    if (item) {
      setSelected(item);
      setFormData({
        configurationId: item.configurationId?.toString() || '',
        modelId: item.modelId?.toString() || '',
        employeeId: item.employeeId?.toString() || '',
        welderId: item.welderId?.toString() || '',
        defectId: item.defectId?.toString() || '',
        jointType: item.jointType || '',
        metalThickness: item.metalThickness || '',
        weldType: item.weldType || 'V',
        filletSize: item.filletSize || '',
        welderParamType: item.welderParamType || 'unary',
        welderCurrent: item.welderCurrent || 'DC',
        weldSpeed: item.weldSpeed || '',
        weldingDate: item.weldingDate || '',
        comment: item.comment || '',
        qualityScoreWelder: item.qualityScoreWelder?.toString() || '',
        qualityScoreOtk: item.qualityScoreOtk?.toString() || '',
      });
    } else {
      setSelected(null);
      setFormData({
        configurationId: '',
        modelId: '',
        employeeId: '',
        welderId: '',
        defectId: '',
        jointType: '',
        metalThickness: '',
        weldType: 'V',
        filletSize: '',
        welderParamType: 'unary',
        welderCurrent: 'DC',
        weldSpeed: '',
        weldingDate: '',
        comment: '',
        qualityScoreWelder: '',
        qualityScoreOtk: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelected(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const payload: any = {
      configurationId: parseInt(formData.configurationId),
      employeeId: parseInt(formData.employeeId),
      jointType: formData.jointType,
      metalThickness: formData.metalThickness,
      weldType: formData.weldType,
      welderParamType: formData.welderParamType,
      welderCurrent: formData.welderCurrent,
      weldingDate: formData.weldingDate,
    };
    if (formData.modelId) payload.modelId = parseInt(formData.modelId);
    if (formData.welderId) payload.welderId = parseInt(formData.welderId);
    if (formData.defectId) payload.defectId = parseInt(formData.defectId);
    if (formData.filletSize) payload.filletSize = formData.filletSize;
    if (formData.weldSpeed) payload.weldSpeed = formData.weldSpeed;
    if (formData.comment) payload.comment = formData.comment;
    if (formData.qualityScoreWelder) payload.qualityScoreWelder = parseInt(formData.qualityScoreWelder);
    if (formData.qualityScoreOtk) payload.qualityScoreOtk = parseInt(formData.qualityScoreOtk);

    if (selected) {
      dispatch(updateWeldResult({ id: selected.resultId, ...payload }));
    } else {
      dispatch(createWeldResult(payload));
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
      dispatch(deleteWeldResult(toDelete));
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
    dispatch(fetchWeldResults());
    dispatch(fetchConfigurations());
    dispatch(fetchModels3D());
    dispatch(fetchEmployees());
    dispatch(fetchDefects());
  };

  if (status === 'loading' && results.length === 0) {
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
        <h1>Результаты сварки</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить результат
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Конфигурация</th>
              <th>Сотрудник</th>
              <th>Тип шва</th>
              <th>Толщина</th>
              <th>Дата</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item) => (
              <tr key={item.resultId}>
                <td>{item.resultId}</td>
                <td>{item.configuration?.configurationName || `#${item.configurationId}`}</td>
                <td>{item.employee?.fullName || `#${item.employeeId}`}</td>
                <td>{item.jointType}</td>
                <td>{item.metalThickness}</td>
                <td>{item.weldingDate}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={styles.btnSecondary}
                    style={{ minWidth: 'auto', padding: '6px 12px', marginRight: '8px' }}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.resultId)}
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
          <div className={styles.modalContent} style={{ maxWidth: '900px' }}>
            <div className={styles.modalHeader}>
              <h2>{selected ? 'Редактировать результат' : 'Добавить результат'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Конфигурация</label>
                <select
                  name="configurationId"
                  value={formData.configurationId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Выберите конфигурацию</option>
                  {configurations.map((c) => (
                    <option key={c.configurationId} value={c.configurationId}>
                      {c.configurationName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>3D-модель (необязательно)</label>
                <select
                  name="modelId"
                  value={formData.modelId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без модели</option>
                  {models.map((m) => (
                    <option key={m.modelId} value={m.modelId}>
                      {m.modelName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Сотрудник</label>
                <select
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Выберите сотрудника</option>
                  {employees.map((e) => (
                    <option key={e.employeeId} value={e.employeeId}>
                      {e.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Сварщик (необязательно)</label>
                <select
                  name="welderId"
                  value={formData.welderId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без сварщика</option>
                  {employees.map((e) => (
                    <option key={e.employeeId} value={e.employeeId}>
                      {e.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Дефект (необязательно)</label>
                <select
                  name="defectId"
                  value={formData.defectId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без дефекта</option>
                  {defects.map((d) => (
                    <option key={d.defectId} value={d.defectId}>
                      {d.defectType}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Тип соединения</label>
                <input
                  type="text"
                  name="jointType"
                  value={formData.jointType}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Например: стыковое"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Толщина металла (мм)</label>
                <input
                  type="number"
                  step="0.01"
                  name="metalThickness"
                  value={formData.metalThickness}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Тип шва</label>
                <select
                  name="weldType"
                  value={formData.weldType}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="V">V</option>
                  <option value="L">L</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Размер катета (необязательно)</label>
                <input
                  type="number"
                  step="0.01"
                  name="filletSize"
                  value={formData.filletSize}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Тип параметров сварщика</label>
                <select
                  name="welderParamType"
                  value={formData.welderParamType}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="unary">unary</option>
                  <option value="separate">separate</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Ток сварщика</label>
                <select
                  name="welderCurrent"
                  value={formData.welderCurrent}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="DC">DC</option>
                  <option value="Pulse">Pulse</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Скорость сварки (необязательно)</label>
                <input
                  type="number"
                  step="0.01"
                  name="weldSpeed"
                  value={formData.weldSpeed}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Дата сварки</label>
                <input
                  type="date"
                  name="weldingDate"
                  value={formData.weldingDate}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Оценка сварщика (1–10)</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  name="qualityScoreWelder"
                  value={formData.qualityScoreWelder}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Оценка ОТК (1–10)</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  name="qualityScoreOtk"
                  value={formData.qualityScoreOtk}
                  onChange={handleInputChange}
                  className={styles.input}
                />
              </div>
              <div className={styles.formGroup}>
                <label>Комментарий</label>
                <textarea
                  name="comment"
                  value={formData.comment}
                  onChange={handleInputChange}
                  className={styles.input}
                  rows={3}
                />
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
              <p>Вы уверены, что хотите удалить результат?</p>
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

export default WeldResultManager;