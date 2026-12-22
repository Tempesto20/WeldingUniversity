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

// Базовый URL backend (порт — тот, на котором запущен NestJS)
const API_URL = 'http://localhost:5000';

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
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);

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
    maxRotation: '',
    lowPassFilter: '',
    enableTouchBasedSearch: false,
    startArcTime: '',
    startArcCurrentAmperage: '',
    startArcVoltage: '',
    startGasTime: '',
    startRampUpTime: '',
    workArcTime: '',
    workArcCurrentAmperage: '',
    workArcVoltage: '',
    workGasTime: '',
    workRampUpTime: '',
    endArcTime: '',
    endArcCurrentAmperage: '',
    endArcVoltage: '',
    endGasTime: '',
    endRampUpTime: '',
    weaving: true,
    weavingMethod: '',
    swingLAmplitude: '',
    swingRAmplitude: '',
    weaveFreq: '',
    leftDwell: '',
    rightDwell: '',
    enableArcTracking: false,
    noLateralCorrection: false,
    noVerticalCorrection: false,
    maxVerticalCorrAngle: '',
    maxLateralCorrAngle: '',
    verticalOffsetLimit: '',
    lateralOffsetLimit: '',
    leftAndRightCurrentComp: '',
    resultPhotoPath: '',
    comment: '',
    qualityScoreWelder: '',
    qualityScoreOtk: '',
    isMetalCleaned: false,
    weldingDate: '',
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
        maxRotation: item.maxRotation || '',
        lowPassFilter: item.lowPassFilter || '',
        enableTouchBasedSearch: item.enableTouchBasedSearch ?? false,
        startArcTime: item.startArcTime || '',
        startArcCurrentAmperage: item.startArcCurrentAmperage || '',
        startArcVoltage: item.startArcVoltage || '',
        startGasTime: item.startGasTime || '',
        startRampUpTime: item.startRampUpTime || '',
        workArcTime: item.workArcTime || '',
        workArcCurrentAmperage: item.workArcCurrentAmperage || '',
        workArcVoltage: item.workArcVoltage || '',
        workGasTime: item.workGasTime || '',
        workRampUpTime: item.workRampUpTime || '',
        endArcTime: item.endArcTime || '',
        endArcCurrentAmperage: item.endArcCurrentAmperage || '',
        endArcVoltage: item.endArcVoltage || '',
        endGasTime: item.endGasTime || '',
        endRampUpTime: item.endRampUpTime || '',
        weaving: item.weaving ?? true,
        weavingMethod: item.weavingMethod || '',
        swingLAmplitude: item.swingLAmplitude || '',
        swingRAmplitude: item.swingRAmplitude || '',
        weaveFreq: item.weaveFreq || '',
        leftDwell: item.leftDwell || '',
        rightDwell: item.rightDwell || '',
        enableArcTracking: item.enableArcTracking ?? false,
        noLateralCorrection: item.noLateralCorrection ?? false,
        noVerticalCorrection: item.noVerticalCorrection ?? false,
        maxVerticalCorrAngle: item.maxVerticalCorrAngle || '',
        maxLateralCorrAngle: item.maxLateralCorrAngle || '',
        verticalOffsetLimit: item.verticalOffsetLimit || '',
        lateralOffsetLimit: item.lateralOffsetLimit || '',
        leftAndRightCurrentComp: item.leftAndRightCurrentComp || '',
        resultPhotoPath: item.resultPhotoPath || '',
        comment: item.comment || '',
        qualityScoreWelder: item.qualityScoreWelder?.toString() || '',
        qualityScoreOtk: item.qualityScoreOtk?.toString() || '',
        isMetalCleaned: item.isMetalCleaned ?? false,
        weldingDate: item.weldingDate || '',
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
        maxRotation: '',
        lowPassFilter: '',
        enableTouchBasedSearch: false,
        startArcTime: '',
        startArcCurrentAmperage: '',
        startArcVoltage: '',
        startGasTime: '',
        startRampUpTime: '',
        workArcTime: '',
        workArcCurrentAmperage: '',
        workArcVoltage: '',
        workGasTime: '',
        workRampUpTime: '',
        endArcTime: '',
        endArcCurrentAmperage: '',
        endArcVoltage: '',
        endGasTime: '',
        endRampUpTime: '',
        weaving: true,
        weavingMethod: '',
        swingLAmplitude: '',
        swingRAmplitude: '',
        weaveFreq: '',
        leftDwell: '',
        rightDwell: '',
        enableArcTracking: false,
        noLateralCorrection: false,
        noVerticalCorrection: false,
        maxVerticalCorrAngle: '',
        maxLateralCorrAngle: '',
        verticalOffsetLimit: '',
        lateralOffsetLimit: '',
        leftAndRightCurrentComp: '',
        resultPhotoPath: '',
        comment: '',
        qualityScoreWelder: '',
        qualityScoreOtk: '',
        isMetalCleaned: false,
        weldingDate: '',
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
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checkbox = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: checkbox.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // ===== Загрузка фото =====
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);

      const res = await fetch(`${API_URL}/weld-result/upload-photo`, {
        method: 'POST',
        body: fd,
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'Ошибка загрузки');
      }

      const data = await res.json();
      setFormData((prev) => ({ ...prev, resultPhotoPath: data.path }));
    } catch (err: any) {
      console.error(err);
      alert(`Не удалось загрузить фото: ${err.message || err}`);
    } finally {
      setUploading(false);
    }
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
      enableTouchBasedSearch: formData.enableTouchBasedSearch,
      weaving: formData.weaving,
      enableArcTracking: formData.enableArcTracking,
      noLateralCorrection: formData.noLateralCorrection,
      noVerticalCorrection: formData.noVerticalCorrection,
      isMetalCleaned: formData.isMetalCleaned,
      weldingDate: formData.weldingDate,
    };
    const optional: [keyof typeof formData, any][] = [
      ['modelId', formData.modelId ? parseInt(formData.modelId) : null],
      ['welderId', formData.welderId ? parseInt(formData.welderId) : null],
      ['defectId', formData.defectId ? parseInt(formData.defectId) : null],
      ['filletSize', formData.filletSize || null],
      ['weldSpeed', formData.weldSpeed || null],
      ['maxRotation', formData.maxRotation || null],
      ['lowPassFilter', formData.lowPassFilter || null],
      ['startArcTime', formData.startArcTime || null],
      ['startArcCurrentAmperage', formData.startArcCurrentAmperage || null],
      ['startArcVoltage', formData.startArcVoltage || null],
      ['startGasTime', formData.startGasTime || null],
      ['startRampUpTime', formData.startRampUpTime || null],
      ['workArcTime', formData.workArcTime || null],
      ['workArcCurrentAmperage', formData.workArcCurrentAmperage || null],
      ['workArcVoltage', formData.workArcVoltage || null],
      ['workGasTime', formData.workGasTime || null],
      ['workRampUpTime', formData.workRampUpTime || null],
      ['endArcTime', formData.endArcTime || null],
      ['endArcCurrentAmperage', formData.endArcCurrentAmperage || null],
      ['endArcVoltage', formData.endArcVoltage || null],
      ['endGasTime', formData.endGasTime || null],
      ['endRampUpTime', formData.endRampUpTime || null],
      ['weavingMethod', formData.weavingMethod || null],
      ['swingLAmplitude', formData.swingLAmplitude || null],
      ['swingRAmplitude', formData.swingRAmplitude || null],
      ['weaveFreq', formData.weaveFreq || null],
      ['leftDwell', formData.leftDwell || null],
      ['rightDwell', formData.rightDwell || null],
      ['maxVerticalCorrAngle', formData.maxVerticalCorrAngle || null],
      ['maxLateralCorrAngle', formData.maxLateralCorrAngle || null],
      ['verticalOffsetLimit', formData.verticalOffsetLimit || null],
      ['lateralOffsetLimit', formData.lateralOffsetLimit || null],
      ['leftAndRightCurrentComp', formData.leftAndRightCurrentComp || null],
      ['resultPhotoPath', formData.resultPhotoPath || null],
      ['comment', formData.comment || null],
      ['qualityScoreWelder', formData.qualityScoreWelder ? parseInt(formData.qualityScoreWelder) : null],
      ['qualityScoreOtk', formData.qualityScoreOtk ? parseInt(formData.qualityScoreOtk) : null],
    ];
    optional.forEach(([key, value]) => {
      if (value !== null && value !== '') payload[key] = value;
    });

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

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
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

      {/* Список карточек */}
      <div className={styles.cardsList}>
        {results.map((item) => {
          const isExpanded = expandedId === item.resultId;
          return (
            <div key={item.resultId} className={styles.resultCard}>
              <div
                className={styles.resultCardHeader}
                onClick={() => toggleExpand(item.resultId)}
              >
                <div className={styles.resultCardPhoto}>
                  {item.resultPhotoPath ? (
                    <img
                      src={item.resultPhotoPath}
                      alt={`Результат #${item.resultId}`}
                      className={styles.resultCardPhotoImg}
                    />
                  ) : (
                    <span className={styles.resultCardPhotoPlaceholder}>📷</span>
                  )}
                </div>

                <div className={styles.resultCardSummary}>
                  <span className={styles.resultCardId}>#{item.resultId}</span>
                  <span className={styles.resultCardField}>
                    <b>Конфигурация:</b>{' '}
                    {item.configuration?.configurationName || `#${item.configurationId}`}
                  </span>
                  <span className={styles.resultCardField}>
                    <b>Тип соединения:</b> {item.jointType}
                  </span>
                  <span className={styles.resultCardField}>
                    <b>Толщина:</b> {item.metalThickness}
                  </span>
                  <span className={styles.resultCardField}>
                    <b>Оценка сварщика:</b> {item.qualityScoreWelder ?? '—'}
                  </span>
                  <span className={styles.resultCardField}>
                    <b>Оценка ОТК:</b> {item.qualityScoreOtk ?? '—'}
                  </span>
                </div>

                <div className={styles.resultCardActions}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDialog(item);
                    }}
                    className={`${styles.btnSecondary} ${styles.btnTableEdit}`}
                  >
                    Ред.
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDeleteDialog(item.resultId);
                    }}
                    className={`${styles.deleteButton} ${styles.btnTableDelete}`}
                  >
                    Удал.
                  </button>
                  <span className={styles.resultCardToggle}>
                    {isExpanded ? '▲' : '▼'}
                  </span>
                </div>
              </div>

              {isExpanded && (
                <div className={styles.resultCardBody}>
                  <div className={styles.resultCardPhotoLarge}>
                    {item.resultPhotoPath ? (
                      <img
                        src={item.resultPhotoPath}
                        alt={`Результат #${item.resultId}`}
                        className={styles.resultCardPhotoLargeImg}
                      />
                    ) : (
                      <span className={styles.resultCardPhotoPlaceholderLarge}>📷</span>
                    )}
                  </div>

                  <div className={styles.resultCardGrid}>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конфигурация</span>
                      <span>{item.configuration?.configurationName || `#${item.configurationId}`}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>3D-модель</span>
                      <span>{item.model?.modelName || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Сотрудник</span>
                      <span>{item.employee?.fullName || `#${item.employeeId}`}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Сварщик</span>
                      <span>{item.welder?.fullName || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Дефект</span>
                      <span>{item.defect?.defectType || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Тип соединения</span>
                      <span>{item.jointType}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Толщина металла</span>
                      <span>{item.metalThickness}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Тип шва</span>
                      <span>{item.weldType}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Размер катета</span>
                      <span>{item.filletSize || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Тип параметров сварщика</span>
                      <span>{item.welderParamType}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Ток сварщика</span>
                      <span>{item.welderCurrent}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Скорость сварки</span>
                      <span>{item.weldSpeed || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Макс. вращение</span>
                      <span>{item.maxRotation || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Фильтр низких частот</span>
                      <span>{item.lowPassFilter || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Поиск касанием</span>
                      <span>{item.enableTouchBasedSearch ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Старт дуги: время</span>
                      <span>{item.startArcTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Старт дуги: ток</span>
                      <span>{item.startArcCurrentAmperage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Старт дуги: напряжение</span>
                      <span>{item.startArcVoltage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Старт: газ</span>
                      <span>{item.startGasTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Старт: рампа</span>
                      <span>{item.startRampUpTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Рабочая дуга: время</span>
                      <span>{item.workArcTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Рабочая дуга: ток</span>
                      <span>{item.workArcCurrentAmperage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Рабочая дуга: напряжение</span>
                      <span>{item.workArcVoltage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Рабочая: газ</span>
                      <span>{item.workGasTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Рабочая: рампа</span>
                      <span>{item.workRampUpTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конец дуги: время</span>
                      <span>{item.endArcTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конец дуги: ток</span>
                      <span>{item.endArcCurrentAmperage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конец дуги: напряжение</span>
                      <span>{item.endArcVoltage || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конец: газ</span>
                      <span>{item.endGasTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Конец: рампа</span>
                      <span>{item.endRampUpTime || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Колебания</span>
                      <span>{item.weaving ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Метод колебаний</span>
                      <span>{item.weavingMethod || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Амплитуда L</span>
                      <span>{item.swingLAmplitude || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Амплитуда R</span>
                      <span>{item.swingRAmplitude || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Частота колебаний</span>
                      <span>{item.weaveFreq || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Задержка слева</span>
                      <span>{item.leftDwell || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Задержка справа</span>
                      <span>{item.rightDwell || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Отслеживание дуги</span>
                      <span>{item.enableArcTracking ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Без боковой коррекции</span>
                      <span>{item.noLateralCorrection ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Без вертикальной коррекции</span>
                      <span>{item.noVerticalCorrection ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Макс. верт. угол коррекции</span>
                      <span>{item.maxVerticalCorrAngle || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Макс. бок. угол коррекции</span>
                      <span>{item.maxLateralCorrAngle || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Верт. лимит смещения</span>
                      <span>{item.verticalOffsetLimit || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Бок. лимит смещения</span>
                      <span>{item.lateralOffsetLimit || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Компенсация тока L/R</span>
                      <span>{item.leftAndRightCurrentComp || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Комментарий</span>
                      <span>{item.comment || '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Оценка сварщика</span>
                      <span>{item.qualityScoreWelder ?? '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Оценка ОТК</span>
                      <span>{item.qualityScoreOtk ?? '—'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Металл очищен</span>
                      <span>{item.isMetalCleaned ? 'Да' : 'Нет'}</span>
                    </div>
                    <div className={styles.resultCardRow}>
                      <span className={styles.resultCardLabel}>Дата сварки</span>
                      <span>{item.weldingDate}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Модалка добавления/редактирования */}
      {openDialog && (
        <div className={styles.modalOverlay}>
          <div className={`${styles.modalContent} ${styles.modalContentWide}`}>
            <div className={styles.modalHeader}>
              <h2>{selected ? 'Редактировать результат' : 'Добавить результат'}</h2>
              <button onClick={handleCloseDialog} className={styles.closeButton}>×</button>
            </div>
            <div className={styles.form}>
              <div className={styles.formGroup}>
                <label>Конфигурация</label>
                <select name="configurationId" value={formData.configurationId} onChange={handleInputChange} className={styles.select}>
                  <option value="">Выберите конфигурацию</option>
                  {configurations.map((c) => (
                    <option key={c.configurationId} value={c.configurationId}>{c.configurationName}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>3D-модель (необязательно)</label>
                <select name="modelId" value={formData.modelId} onChange={handleInputChange} className={styles.select}>
                  <option value="">Без модели</option>
                  {models.map((m) => (
                    <option key={m.modelId} value={m.modelId}>{m.modelName}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Сотрудник</label>
                <select name="employeeId" value={formData.employeeId} onChange={handleInputChange} className={styles.select}>
                  <option value="">Выберите сотрудника</option>
                  {employees.map((e) => (
                    <option key={e.employeeId} value={e.employeeId}>{e.fullName}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Сварщик (необязательно)</label>
                <select name="welderId" value={formData.welderId} onChange={handleInputChange} className={styles.select}>
                  <option value="">Без сварщика</option>
                  {employees.map((e) => (
                    <option key={e.employeeId} value={e.employeeId}>{e.fullName}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Дефект (необязательно)</label>
                <select name="defectId" value={formData.defectId} onChange={handleInputChange} className={styles.select}>
                  <option value="">Без дефекта</option>
                  {defects.map((d) => (
                    <option key={d.defectId} value={d.defectId}>{d.defectType}</option>
                  ))}
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Тип соединения</label>
                <input type="text" name="jointType" value={formData.jointType} onChange={handleInputChange} className={styles.input} placeholder="Например: стыковое" />
              </div>
              <div className={styles.formGroup}>
                <label>Толщина металла (мм)</label>
                <input type="number" step="0.01" name="metalThickness" value={formData.metalThickness} onChange={handleInputChange} className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Тип шва</label>
                <select name="weldType" value={formData.weldType} onChange={handleInputChange} className={styles.select}>
                  <option value="V">V</option>
                  <option value="L">L</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Размер катета (необязательно)</label>
                <input type="number" step="0.01" name="filletSize" value={formData.filletSize} onChange={handleInputChange} className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Тип параметров сварщика</label>
                <select name="welderParamType" value={formData.welderParamType} onChange={handleInputChange} className={styles.select}>
                  <option value="unary">unary</option>
                  <option value="separate">separate</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Ток сварщика</label>
                <select name="welderCurrent" value={formData.welderCurrent} onChange={handleInputChange} className={styles.select}>
                  <option value="DC">DC</option>
                  <option value="Pulse">Pulse</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Скорость сварки</label>
                <input type="number" step="0.01" name="weldSpeed" value={formData.weldSpeed} onChange={handleInputChange} className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Макс. вращение</label>
                <input type="number" step="0.01" name="maxRotation" value={formData.maxRotation} onChange={handleInputChange} className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>Фильтр низких частот</label>
                <input type="number" step="0.01" name="lowPassFilter" value={formData.lowPassFilter} onChange={handleInputChange} className={styles.input} />
              </div>
              <div className={styles.formGroup}>
                <label>
                  <input type="checkbox" name="enableTouchBasedSearch" checked={formData.enableTouchBasedSearch} onChange={handleInputChange} /> Поиск касанием
                </label>
              </div>

              {/* Старт дуги */}
              <div className={styles.formGroup}><label>Старт дуги: время</label><input type="number" step="0.00001" name="startArcTime" value={formData.startArcTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Старт дуги: ток</label><input type="number" step="0.00001" name="startArcCurrentAmperage" value={formData.startArcCurrentAmperage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Старт дуги: напряжение</label><input type="number" step="0.01" name="startArcVoltage" value={formData.startArcVoltage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Старт: газ</label><input type="number" step="0.00001" name="startGasTime" value={formData.startGasTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Старт: рампа</label><input type="number" step="0.00001" name="startRampUpTime" value={formData.startRampUpTime} onChange={handleInputChange} className={styles.input} /></div>

              {/* Рабочая дуга */}
              <div className={styles.formGroup}><label>Рабочая дуга: время</label><input type="number" step="0.00001" name="workArcTime" value={formData.workArcTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Рабочая дуга: ток</label><input type="number" step="0.00001" name="workArcCurrentAmperage" value={formData.workArcCurrentAmperage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Рабочая дуга: напряжение</label><input type="number" step="0.01" name="workArcVoltage" value={formData.workArcVoltage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Рабочая: газ</label><input type="number" step="0.00001" name="workGasTime" value={formData.workGasTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Рабочая: рампа</label><input type="number" step="0.00001" name="workRampUpTime" value={formData.workRampUpTime} onChange={handleInputChange} className={styles.input} /></div>

              {/* Конец дуги */}
              <div className={styles.formGroup}><label>Конец дуги: время</label><input type="number" step="0.00001" name="endArcTime" value={formData.endArcTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Конец дуги: ток</label><input type="number" step="0.00001" name="endArcCurrentAmperage" value={formData.endArcCurrentAmperage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Конец дуги: напряжение</label><input type="number" step="0.01" name="endArcVoltage" value={formData.endArcVoltage} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Конец: газ</label><input type="number" step="0.00001" name="endGasTime" value={formData.endGasTime} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Конец: рампа</label><input type="number" step="0.00001" name="endRampUpTime" value={formData.endRampUpTime} onChange={handleInputChange} className={styles.input} /></div>

              {/* Колебания */}
              <div className={styles.formGroup}><label><input type="checkbox" name="weaving" checked={formData.weaving} onChange={handleInputChange} /> Колебания</label></div>
              <div className={styles.formGroup}><label>Метод колебаний</label><input type="text" name="weavingMethod" value={formData.weavingMethod} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Амплитуда L</label><input type="number" step="0.01" name="swingLAmplitude" value={formData.swingLAmplitude} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Амплитуда R</label><input type="number" step="0.01" name="swingRAmplitude" value={formData.swingRAmplitude} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Частота колебаний</label><input type="number" step="0.01" name="weaveFreq" value={formData.weaveFreq} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Задержка слева</label><input type="number" step="0.00001" name="leftDwell" value={formData.leftDwell} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Задержка справа</label><input type="number" step="0.00001" name="rightDwell" value={formData.rightDwell} onChange={handleInputChange} className={styles.input} /></div>

              {/* Коррекция */}
              <div className={styles.formGroup}><label><input type="checkbox" name="enableArcTracking" checked={formData.enableArcTracking} onChange={handleInputChange} /> Отслеживание дуги</label></div>
              <div className={styles.formGroup}><label><input type="checkbox" name="noLateralCorrection" checked={formData.noLateralCorrection} onChange={handleInputChange} /> Без боковой коррекции</label></div>
              <div className={styles.formGroup}><label><input type="checkbox" name="noVerticalCorrection" checked={formData.noVerticalCorrection} onChange={handleInputChange} /> Без вертикальной коррекции</label></div>
              <div className={styles.formGroup}><label>Макс. верт. угол коррекции</label><input type="number" step="0.01" name="maxVerticalCorrAngle" value={formData.maxVerticalCorrAngle} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Макс. бок. угол коррекции</label><input type="number" step="0.01" name="maxLateralCorrAngle" value={formData.maxLateralCorrAngle} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Верт. лимит смещения</label><input type="number" step="0.01" name="verticalOffsetLimit" value={formData.verticalOffsetLimit} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Бок. лимит смещения</label><input type="number" step="0.01" name="lateralOffsetLimit" value={formData.lateralOffsetLimit} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Компенсация тока L/R</label><input type="number" step="0.01" name="leftAndRightCurrentComp" value={formData.leftAndRightCurrentComp} onChange={handleInputChange} className={styles.input} /></div>

              {/* ===== Фото: загрузка файла ===== */}
              <div className={styles.formGroup}>
                <label>Фото результата</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className={styles.input}
                  disabled={uploading}
                />
                {uploading && <p>Загрузка фото...</p>}
                {formData.resultPhotoPath && (
                  <div style={{ marginTop: 8 }}>
                    <img
                      src={formData.resultPhotoPath}
                      alt="Предпросмотр"
                      style={{
                        width: 120,
                        height: 120,
                        objectFit: 'cover',
                        borderRadius: 8,
                        border: '1px solid #e0e3ec',
                      }}
                    />
                    <p style={{ fontSize: 12, color: '#888', marginTop: 4 }}>
                      {formData.resultPhotoPath}
                    </p>
                  </div>
                )}
              </div>

              <div className={styles.formGroup}><label>Комментарий</label><textarea name="comment" value={formData.comment} onChange={handleInputChange} className={styles.input} rows={3} /></div>
              <div className={styles.formGroup}><label>Оценка сварщика (1–10)</label><input type="number" min="1" max="10" name="qualityScoreWelder" value={formData.qualityScoreWelder} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label>Оценка ОТК (1–10)</label><input type="number" min="1" max="10" name="qualityScoreOtk" value={formData.qualityScoreOtk} onChange={handleInputChange} className={styles.input} /></div>
              <div className={styles.formGroup}><label><input type="checkbox" name="isMetalCleaned" checked={formData.isMetalCleaned} onChange={handleInputChange} /> Металл очищен</label></div>
              <div className={styles.formGroup}><label>Дата сварки</label><input type="date" name="weldingDate" value={formData.weldingDate} onChange={handleInputChange} className={styles.input} /></div>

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