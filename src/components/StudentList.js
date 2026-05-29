import React from 'react';
import StudentCard from './StudentCard';
import styles from './StudentList.module.css';

const StudentList = ({ students }) => {
  // Empty state jika tidak ada data
  if (students.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🔍</div>
        <h2 className={styles.emptyTitle}>Tidak Ada Siswa Ditemukan</h2>
        <p className={styles.emptyText}>
          Coba ubah kata kunci pencarian atau filter yang Anda gunakan
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
};

export default StudentList;
