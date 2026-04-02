import React from 'react';
import styles from './ShimmerLoader.module.css';

const ShimmerLoader = ({ visible }) => {
  if (!visible) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={`${styles.shimmer} ${styles.avatar}`} />
          <div className={styles.headerText}>
            <div className={`${styles.shimmer} ${styles.line} ${styles.lineLong}`} />
            <div className={`${styles.shimmer} ${styles.line} ${styles.lineShort}`} />
          </div>
        </div>
        <div className={styles.body}>
          <div className={`${styles.shimmer} ${styles.block}`} />
          <div className={styles.row}>
            <div className={`${styles.shimmer} ${styles.block} ${styles.blockHalf}`} />
            <div className={`${styles.shimmer} ${styles.block} ${styles.blockHalf}`} />
          </div>
          <div className={`${styles.shimmer} ${styles.block} ${styles.blockThin}`} />
        </div>
        <div className={styles.statusRow}>
          <div className={`${styles.spinner}`} />
          <span className={styles.statusText}>Processing your submission…</span>
        </div>
      </div>
    </div>
  );
};

export default ShimmerLoader;
