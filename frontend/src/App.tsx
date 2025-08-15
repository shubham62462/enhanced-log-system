import React, { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import FilterBar from './components/FilterBar/FilterBar';
import LogList from './components/LogList/LogList';
import AddLogModal from './components/AddLogModal/AddLogModal';
import { useLogs } from './hooks/useLogs';
import { useApi } from './hooks/useApi';
import { Filters, Log } from './types';

export default function App() {
  const { logs, loading, error, filters, setFilters, addLog } = useLogs();
  const { loading: addLoading } = useApi();
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      message: '',
      level: '',
      resourceId: '',
      timestampStart: '',
      timestampEnd: '',
      traceId: '',
      spanId: '',
      commit: ''
    });
  };

  const handleAddLog = async (logData: Omit<Log, 'id'>) => {
    try {
      await addLog(logData);
      setSuccessMessage('Log added successfully!');
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to add log:', error);
    }
  };

  const handleOpenAddModal = () => {
    setShowAddModal(true);
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showAddModal) {
        setShowAddModal(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [showAddModal]);

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        {successMessage && (
          <div className="success-message">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="error-message">
            Error: {error}
          </div>
        )}

        <FilterBar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
          onAddLog={handleOpenAddModal}
        />

        <div className="results-info">
          <span className="results-count">
            Showing {logs.length} logs
          </span>
        </div>

        <LogList logs={logs} loading={loading} error={error} />

        <AddLogModal
          isOpen={showAddModal}
          onClose={handleCloseAddModal}
          onSubmit={handleAddLog}
          isSubmitting={addLoading}
        />
      </main>
    </div>
  );
}
