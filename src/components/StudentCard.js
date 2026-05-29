import React from 'react';
import styles from './StudentCard.module.css';

const StudentCard = ({ student }) => {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={student.foto} 
          alt={student.nama}
          className={styles.image}
        />
        <div className={styles.overlay}>
          <span className={styles.badge}>{student.kelas} - {student.jurusan}</span>
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.name}>{student.nama}</h3>
        <div className={styles.info}>
          <span className={styles.infoItem}>
            <span className={styles.icon}>📚</span>
            Kelas {student.kelas}
          </span>
          <span className={styles.infoItem}>
            <span className={styles.icon}>🎯</span>
            {student.jurusan}
          </span>
        </div>
        <div className={styles.quoteContainer}>
          <span className={styles.quoteIcon}>"</span>
          <p className={styles.quote}>{student.quote}</p>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
