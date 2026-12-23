import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchWeldingGases,
  createWeldingGase,
  updateWeldingGase,
  deleteWeldingGase,
  clearSuccessMessage,
  resetDeleteStatus,
  clearError,
} from '../../redux/slices/weldingGaseSlice';
import styles from '../../styles/common.module.scss';

const WeldingGaseManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { gases, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.weldingGase
  );

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({ gasName: '', characteristic: '' });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchWeldingGases());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    console.log('[WeldingGaseManager] handleOpenDialog item:', item);
    if (item) {
      setSelected(item);
      setFormData({
        gasName: item.gasName || '',
        characteristic: item.characteristic || '',
      });
    } else {
      setSelected(null);
      setFormData({ gasName: '', characteristic: '' });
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
    console.log('[WeldingGaseManager] input change:', name, value);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    console.log('[WeldingGaseManager] handleSubmit formData:', formData, 'selected:', selected);
    if (selected) {
      console.log('[WeldingGaseManager] dispatching updateWeldingGase:', {
        id: selected.gasId,
        ...formData,
      });
      dispatch(updateWeldingGase({ id: selected.gasId, ...formData }));
    } else {
      console.log('[WeldingGaseManager] dispatching createWeldingGase:', formData);
      dispatch(createWeldingGase(formData));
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
      dispatch(deleteWeldingGase(toDelete));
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
    dispatch(fetchWeldingGases());
  };

  if (status === 'loading' && gases.length === 0) {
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
        <h1>Газы для сварки</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить газ
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Название</th>
              <th>Характеристика</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {gases.map((item) => (
              <tr key={item.gasId}>
                <td>{item.gasId}</td>
                <td>{item.gasName}</td>
                <td>{item.characteristic || '—'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={`${styles.btnSecondary} ${styles.btnTableEdit}`}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.gasId)}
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
              <h2>{selected ? 'Редактировать газ' : 'Добавить газ'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название газа</label>
                <input
                  type="text"
                  name="gasName"
                  value={formData.gasName}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите название"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Характеристика</label>
                <textarea
                  name="characteristic"
                  value={formData.characteristic}
                  onChange={handleInputChange}
                  className={styles.input}
                  rows={4}
                  placeholder="Описание характеристик"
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
              <p>Вы уверены, что хотите удалить газ?</p>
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

export default WeldingGaseManager;