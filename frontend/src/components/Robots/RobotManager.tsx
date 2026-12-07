import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  fetchRobots,
  createRobot,
  updateRobot,
  deleteRobot,
  clearSuccessMessage,
  resetDeleteStatus,
} from '../../redux/slices/robotSlice';
import styles from '../../styles/common.module.scss';

const RobotManager: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { robots, status, error, successMessage, deleteStatus } = useSelector(
    (state: RootState) => state.robot
  );

  // Состояния для модальных окон
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedRobot, setSelectedRobot] = useState<any>(null);
  const [formData, setFormData] = useState({
    robotName: '',
    characteristic: '',
  });
  const [robotToDelete, setRobotToDelete] = useState<number | null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  useEffect(() => {
    dispatch(fetchRobots());
  }, [dispatch]);

  const handleOpenDialog = (robot?: any) => {
    if (robot) {
      setSelectedRobot(robot);
      setFormData({
        robotName: robot.robotName || '',
        characteristic: robot.characteristic || '',
      });
    } else {
      setSelectedRobot(null);
      setFormData({ robotName: '', characteristic: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedRobot(null);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (selectedRobot) {
      dispatch(updateRobot({ id: selectedRobot.robotId, ...formData }));
    } else {
      dispatch(createRobot(formData));
    }
    handleCloseDialog();
  };

  const handleOpenDeleteDialog = (id: number) => {
    setRobotToDelete(id);
    setOpenDeleteDialog(true);
  };

  const handleCloseDeleteDialog = () => {
    setOpenDeleteDialog(false);
    setRobotToDelete(null);
  };

  const handleDelete = () => {
    if (robotToDelete) {
      dispatch(deleteRobot(robotToDelete));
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
    dispatch(fetchRobots());
  };

  if (status === 'loading' && robots.length === 0) {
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
        <h1>Управление роботами</h1>
        <div className={styles.headerActions}>
          <button onClick={handleRefresh} className={styles.btnSecondary}>
            ↻ Обновить
          </button>
          <button onClick={() => handleOpenDialog()} className={styles.btnPrimary}>
            + Добавить робота
          </button>
        </div>
      </div>

      {/* Таблица */}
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
            {robots.map((robot) => (
              <tr key={robot.robotId}>
                <td>{robot.robotId}</td>
                <td>{robot.robotName}</td>
                <td>{robot.characteristic || '—'}</td>
                <td>
                  <button onClick={() => handleOpenDialog(robot)} className={styles.btnSecondary} style={{ minWidth: 'auto', padding: '6px 12px', marginRight: '8px' }}>
                    Ред.
                  </button>
                  <button onClick={() => handleOpenDeleteDialog(robot.robotId)} className={styles.cancelButton} style={{ minWidth: 'auto', padding: '6px 12px' }}>
                    Удал.
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Модальное окно добавления/редактирования */}
      {openDialog && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>{selectedRobot ? 'Редактировать робота' : 'Добавить робота'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Название робота</label>
                <input
                  type="text"
                  name="robotName"
                  value={formData.robotName}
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
                <button onClick={handleCloseDialog} className={styles.cancelButton}>
                  Отмена
                </button>
                <button onClick={handleSubmit} className={styles.submitButton}>
                  {selectedRobot ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно удаления */}
      {openDeleteDialog && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <h2>Подтверждение удаления</h2>
              <button onClick={handleCloseDeleteDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <p>Вы уверены, что хотите удалить робота?</p>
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

      {/* Уведомления */}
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

export default RobotManager;