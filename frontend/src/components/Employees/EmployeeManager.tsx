import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  clearSuccessMessage,
  resetDeleteStatus,
  clearError,
} from '../../redux/slices/employeeSlice';
import { fetchPositions } from '../../redux/slices/positionSlice';
import styles from '../../styles/common.module.scss';

const EmployeeManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { employees, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.employee
  );
  const { positions } = useSelector((state: RootState) => state.position);

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({ fullName: '', positionId: '' });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchPositions());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    console.log('[EmployeeManager] handleOpenDialog item:', item);
    if (item) {
      setSelected(item);
      setFormData({
        fullName: item.fullName || '',
        positionId: item.positionId?.toString() || '',
      });
    } else {
      setSelected(null);
      setFormData({ fullName: '', positionId: '' });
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
    console.log('[EmployeeManager] input change:', name, value);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      fullName: formData.fullName,
      positionId: parseInt(formData.positionId),
    };
    console.log('[EmployeeManager] handleSubmit payload:', payload, 'selected:', selected);
    if (selected) {
      console.log('[EmployeeManager] dispatching updateEmployee:', { id: selected.employeeId, ...payload });
      dispatch(updateEmployee({ id: selected.employeeId, ...payload }));
    } else {
      console.log('[EmployeeManager] dispatching createEmployee:', payload);
      dispatch(createEmployee(payload));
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
      dispatch(deleteEmployee(toDelete));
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
    dispatch(fetchEmployees());
    dispatch(fetchPositions());
  };

  if (status === 'loading' && employees.length === 0) {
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
        <h1>Сотрудники</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить сотрудника
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>ФИО</th>
              <th>Должность</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((item) => (
              <tr key={item.employeeId}>
                <td>{item.employeeId}</td>
                <td>{item.fullName}</td>
                <td>{item.position?.positionName || '—'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={`${styles.btnSecondary} ${styles.btnTableEdit}`}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.employeeId)}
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
              <h2>{selected ? 'Редактировать сотрудника' : 'Добавить сотрудника'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>ФИО</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Иванов Иван Иванович"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Должность</label>
                <select
                  name="positionId"
                  value={formData.positionId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Выберите должность</option>
                  {positions.map((pos) => (
                    <option key={pos.positionId} value={pos.positionId}>
                      {pos.positionName}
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
              <p>Вы уверены, что хотите удалить сотрудника?</p>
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

export default EmployeeManager;