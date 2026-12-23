import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchPositions,
  createPosition,
  updatePosition,
  deletePosition,
  clearSuccessMessage,
  resetDeleteStatus,
  clearError,
} from '../../redux/slices/positionSlice';
import styles from '../../styles/common.module.scss';

const PositionManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { positions, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.position
  );

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState<any>(null);
  const [formData, setFormData] = useState({ positionName: '' });
  const [positionToDelete, setPositionToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchPositions());
  }, [dispatch]);

  const handleOpenDialog = (position?: any) => {
    console.log('[PositionManager] handleOpenDialog position:', position);
    if (position) {
      setSelectedPosition(position);
      setFormData({ positionName: position.positionName || '' });
    } else {
      setSelectedPosition(null);
      setFormData({ positionName: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedPosition(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log('[PositionManager] input change:', name, value);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('[PositionManager] handleSubmit formData:', formData, 'selected:', selectedPosition);
    if (selectedPosition) {
      console.log('[PositionManager] dispatching updatePosition:', {
        id: selectedPosition.positionId,
        ...formData,
      });
      dispatch(updatePosition({ id: selectedPosition.positionId, ...formData }));
    } else {
      console.log('[PositionManager] dispatching createPosition:', formData);
      dispatch(createPosition(formData));
    }
    handleCloseDialog();
  };

  const handleOpenDeleteDialog = (id: number) => {
    setPositionToDelete(id);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setPositionToDelete(null);
  };

  const handleDelete = () => {
    if (positionToDelete) {
      dispatch(deletePosition(positionToDelete));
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
    dispatch(fetchPositions());
  };

  if (status === 'loading' && positions.length === 0) {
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
        <h1>Управление должностями</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить должность
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Название должности</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position) => (
              <tr key={position.positionId}>
                <td>{position.positionId}</td>
                <td>{position.positionName}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(position)}
                    className={`${styles.btnSecondary} ${styles.btnTableEdit}`}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(position.positionId)}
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
              <h2>{selectedPosition ? 'Редактировать должность' : 'Добавить должность'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название должности</label>
                <input
                  type="text"
                  name="positionName"
                  value={formData.positionName}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите название"
                />
              </div>
              <div className={styles.formActions}>
                <button onClick={handleCloseDialog} className={styles.cancelButton}>Отмена</button>
                <button onClick={handleSubmit} className={styles.submitButton}>
                  {selectedPosition ? 'Сохранить' : 'Добавить'}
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
              <p>Вы уверены, что хотите удалить должность?</p>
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

export default PositionManager;