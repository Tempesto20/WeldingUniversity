import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchModels3D,
  createModel3D,
  updateModel3D,
  deleteModel3D,
  clearSuccessMessage,
  resetDeleteStatus,
  clearError,
} from '../../redux/slices/model3DSlice';
import styles from '../../styles/common.module.scss';

const Model3DManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { models, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.model3D
  );

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({
    modelName: '',
    dimensions: '',
    screenshotPath: '',
    filePath: '',
  });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchModels3D());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    console.log('[Model3DManager] handleOpenDialog item:', item);
    if (item) {
      setSelected(item);
      setFormData({
        modelName: item.modelName || '',
        dimensions: item.dimensions || '',
        screenshotPath: item.screenshotPath || '',
        filePath: item.filePath || '',
      });
    } else {
      setSelected(null);
      setFormData({
        modelName: '',
        dimensions: '',
        screenshotPath: '',
        filePath: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelected(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    console.log('[Model3DManager] input change:', name, value);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('[Model3DManager] handleSubmit formData:', formData, 'selected:', selected);
    if (selected) {
      console.log('[Model3DManager] dispatching updateModel3D:', {
        id: selected.modelId,
        ...formData,
      });
      dispatch(updateModel3D({ id: selected.modelId, ...formData }));
    } else {
      console.log('[Model3DManager] dispatching createModel3D:', formData);
      dispatch(createModel3D(formData));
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
      dispatch(deleteModel3D(toDelete));
      handleCloseDeleteDialog();
    }
  };

  const handleCloseSnackbar = () => {
    dispatch(clearSuccessMessage());
    dispatch(clearError());
    if (deleteStatus === 'succeeded') {
      dispatch(resetDeleteStatus());
    }
  };

  const handleRefresh = () => {
    dispatch(fetchModels3D());
  };

  if (status === 'loading' && models.length === 0) {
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
        <h1>3D-модели / заготовки</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить 3D-модель
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Название</th>
              <th>Размеры</th>
              <th>Скриншот</th>
              <th>Файл</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {models.map((item) => (
              <tr key={item.modelId}>
                <td>{item.modelId}</td>
                <td>{item.modelName}</td>
                <td>{item.dimensions || '—'}</td>
                <td>{item.screenshotPath || '—'}</td>
                <td>{item.filePath || '—'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={`${styles.btnSecondary} ${styles.btnTableEdit}`}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.modelId)}
                    className={`${styles.deleteButton} ${styles.btnTableDelete}`}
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
              <h2>{selected ? 'Редактировать 3D-модель' : 'Добавить 3D-модель'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название модели</label>
                <input
                  type="text"
                  name="modelName"
                  value={formData.modelName}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите название"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Размеры</label>
                <input
                  type="text"
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Например: 100x200x50"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Путь к скриншоту</label>
                <input
                  type="text"
                  name="screenshotPath"
                  value={formData.screenshotPath}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="/uploads/screenshots/..."
                />
              </div>
              <div className={styles.formGroup}>
                <label>Путь к файлу</label>
                <input
                  type="text"
                  name="filePath"
                  value={formData.filePath}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="/uploads/models/..."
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
              <p>Вы уверены, что хотите удалить 3D-модель?</p>
              <div className={styles.formActions}>
                <button onClick={handleCloseDeleteDialog} className={styles.cancelButton}>Отмена</button>
                <button onClick={handleDelete} className={styles.deleteButton} disabled={deleteStatus === 'loading'}>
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
      {error && (
        <div className={`${styles.notification} ${styles.error}`}>
          <p>{error}</p>
          <button onClick={handleCloseSnackbar} className={styles.notificationClose}>×</button>
        </div>
      )}
    </div>
  );
};

export default Model3DManager;