import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import studentsData from './data/studentsData';
import styles from './App.module.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('');
  const [selectedJurusan, setSelectedJurusan] = useState('');

  // Filter siswa berdasarkan search dan filter menggunakan useMemo untuk optimasi
  const filteredStudents = useMemo(() => {
    return studentsData.filter((student) => {
      const matchesSearch = student.nama
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      const matchesKelas = selectedKelas === '' || student.kelas === selectedKelas;
      
      const matchesJurusan = selectedJurusan === '' || student.jurusan === selectedJurusan;

      return matchesSearch && matchesKelas && matchesJurusan;
    });
  }, [searchTerm, selectedKelas, selectedJurusan]);

  return (
    <div className={styles.app}>
      <Navbar />
      
      <main className={styles.main}>
        <div className={styles.header}>
          <h2 className={styles.title}>Profil Siswa</h2>
          <p className={styles.subtitle}>
            Temukan teman-teman sekelasmu dan kenangan indah bersama
          </p>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedKelas={selectedKelas}
          onKelasChange={setSelectedKelas}
          selectedJurusan={selectedJurusan}
          onJurusanChange={setSelectedJurusan}
        />

        <StudentList students={filteredStudents} />
      </main>

      <footer className={styles.footer}>
        <p>© 2026 Yearbook App. Made with ❤️ by Students</p>
      </footer>
    </div>
  );
}

export default App;
