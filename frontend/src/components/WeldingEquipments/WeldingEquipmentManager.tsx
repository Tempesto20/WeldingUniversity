import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchWeldingEquipments,
  createWeldingEquipment,
  updateWeldingEquipment,
  deleteWeldingEquipment,
  clearSuccessMessage,
  resetDeleteStatus,
} from '../../redux/slices/weldingEquipmentSlice';
import styles from '../../styles/common.module.scss';

const WeldingEquipmentManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { equipments, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.weldingEquipment
  );

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({ equipmentName: '', characteristic: '' });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchWeldingEquipments());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    if (item) {
      setSelected(item);
      setFormData({
        equipmentName: item.equipmentName || '',
        characteristic: item.characteristic || '',
      });
    } else {
      setSelected(null);
      setFormData({ equipmentName: '', characteristic: '' });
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
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selected) {
      dispatch(updateWeldingEquipment({ id: selected.equipmentId, ...formData }));
    } else {
      dispatch(createWeldingEquipment(formData));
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
      dispatch(deleteWeldingEquipment(toDelete));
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
    dispatch(fetchWeldingEquipments());
  };

  if (status === 'loading' && equipments.length === 0) {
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
        <h1>Сварочное оборудование</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>↻ Обновить</button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить оборудование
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
            {equipments.map((item) => (
              <tr key={item.equipmentId}>
                <td>{item.equipmentId}</td>
                <td>{item.equipmentName}</td>
                <td>{item.characteristic || '—'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={styles.btnSecondary}
                    style={{ minWidth: 'auto', padding: '6px 12px', marginRight: '8px' }}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.equipmentId)}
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
              <h2>{selected ? 'Редактировать оборудование' : 'Добавить оборудование'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название оборудования</label>
                <input
                  type="text"
                  name="equipmentName"
                  value={formData.equipmentName}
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
              <p>Вы уверены, что хотите удалить оборудование?</p>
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

export default WeldingEquipmentManager;