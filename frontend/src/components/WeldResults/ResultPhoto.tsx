import React, { useState } from 'react';
import styles from '../../styles/common.module.scss';

interface ResultPhotoProps {
  src?: string | null;
  alt: string;
  size: 'small' | 'large';
}

const ResultPhoto: React.FC<ResultPhotoProps> = ({ src, alt, size }) => {
  const [failed, setFailed] = useState(false);

  const wrapperClass =
    size === 'large' ? styles.resultCardPhotoLarge : styles.resultCardPhoto;
  const imgClass =
    size === 'large' ? styles.resultCardPhotoLargeImg : styles.resultCardPhotoImg;
  const placeholderClass =
    size === 'large'
      ? styles.resultCardPhotoPlaceholderLarge
      : styles.resultCardPhotoPlaceholder;

  // Нет пути или файл не загрузился → заглушка
  if (!src || failed) {
    return (
      <div className={wrapperClass}>
        <span className={placeholderClass}>📷</span>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <img
        src={src}
        alt={alt}
        className={imgClass}
        onError={() => setFailed(true)}
      />
    </div>
  );
};

export default ResultPhoto;