import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchAppUsers,
  createAppUser,
  updateAppUser,
  deleteAppUser,
  clearSuccessMessage,
  resetDeleteStatus,
  UserRole,
} from '../../redux/slices/appUserSlice';
import { fetchEmployees } from '../../redux/slices/employeeSlice';
import styles from '../../styles/common.module.scss';

const AppUserManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.appUser
  );
  const { employees } = useSelector((state: RootState) => state.employee);

  const [openDialog, setOpenDialog] = useState(false);
  const [selected, setSelected] = useState<any>(null);
  const [formData, setFormData] = useState({
    login: '',
    password: '',
    fullName: '',
    role: 'operator' as UserRole,
    employeeId: '',
    isActive: true,
  });
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchAppUsers());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const handleOpenDialog = (item?: any) => {
    if (item) {
      setSelected(item);
      setFormData({
        login: item.login || '',
        password: '',
        fullName: item.fullName || '',
        role: item.role || 'operator',
        employeeId: item.employeeId?.toString() || '',
        isActive: item.isActive ?? true,
      });
    } else {
      setSelected(null);
      setFormData({
        login: '',
        password: '',
        fullName: '',
        role: 'operator',
        employeeId: '',
        isActive: true,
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
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checkbox.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = () => {
    const payload: any = {
      login: formData.login,
      fullName: formData.fullName,
      role: formData.role,
      isActive: formData.isActive,
    };
    if (formData.password) payload.password = formData.password;
    if (formData.employeeId) payload.employeeId = parseInt(formData.employeeId);

    if (selected) {
      dispatch(updateAppUser({ id: selected.userId, ...payload }));
    } else {
      dispatch(createAppUser(payload));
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
      dispatch(deleteAppUser(toDelete));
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
    dispatch(fetchAppUsers());
    dispatch(fetchEmployees());
  };

  if (status === 'loading' && users.length === 0) {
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
        <h1>Пользователи системы</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить пользователя
          </button>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Логин</th>
              <th>ФИО</th>
              <th>Роль</th>
              <th>Сотрудник</th>
              <th>Активен</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {users.map((item) => (
              <tr key={item.userId}>
                <td>{item.userId}</td>
                <td>{item.login}</td>
                <td>{item.fullName}</td>
                <td>{item.role}</td>
                <td>{item.employee?.fullName || '—'}</td>
                <td>{item.isActive ? 'Да' : 'Нет'}</td>
                <td>
                  <button
                    onClick={() => handleOpenDialog(item)}
                    className={styles.btnSecondary}
                    style={{ minWidth: 'auto', padding: '6px 12px', marginRight: '8px' }}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={() => handleOpenDeleteDialog(item.userId)}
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
              <h2>{selected ? 'Редактировать пользователя' : 'Добавить пользователя'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Логин</label>
                <input
                  type="text"
                  name="login"
                  value={formData.login}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите логин"
                />
              </div>
              <div className={styles.formGroup}>
                <label>Пароль {selected && '(оставьте пустым, чтобы не менять)'}</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Введите пароль"
                />
              </div>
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
                <label>Роль</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="admin">admin</option>
                  <option value="operator">operator</option>
                  <option value="welder">welder</option>
                  <option value="otk">otk</option>
                  <option value="director">director</option>
                  <option value="manager">manager</option>
                  <option value="technic">technic</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Сотрудник (необязательно)</label>
                <select
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="">Без сотрудника</option>
                  {employees.map((e) => (
                    <option key={e.employeeId} value={e.employeeId}>
                      {e.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                  />{' '}
                  Активен
                </label>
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
              <p>Вы уверены, что хотите удалить пользователя?</p>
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

export default AppUserManager;