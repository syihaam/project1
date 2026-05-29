import React from 'react';
import styles from './SearchBar.module.css';

const SearchBar = ({ searchTerm, onSearchChange, selectedKelas, onKelasChange, selectedJurusan, onJurusanChange }) => {
  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          placeholder="Cari nama siswa..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.filters}>
        <select
          value={selectedKelas}
          onChange={(e) => onKelasChange(e.target.value)}
          className={styles.filterSelect}
        >
          <option value="">Semua Kelas</option>
          <option value="XI">Kelas XI</option>
          <option value="XII">Kelas XII</option>
        </select>

        <select
          value={selectedJurusan}
          onChange={(e) => onJurusanChange(e.target.value)}
          className={styles.filterSelect}
        >
          <option value="">Semua Jurusan</option>
          <option value="RPL">RPL</option>
          <option value="TKJ">TKJ</option>
          <option value="MM">MM</option>
        </select>
      </div>
    </div>
  );
};

export default SearchBar;
