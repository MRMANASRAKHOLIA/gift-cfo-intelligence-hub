// ============================================================
// GIFT CFO Intelligence Hub — App Context (Global State)
// ============================================================
import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [globalSearch, setGlobalSearch] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // { type, data, module }
  const [toast, setToast] = useState(null);

  const openModal = useCallback((type, data = null, module = null) => {
    setActiveModal({ type, data, module });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const showToast = useCallback((message, variant = 'success') => {
    setToast({ message, variant });
    setTimeout(() => setToast(null), 3000);
  }, []);

  return (
    <AppContext.Provider value={{
      globalSearch,
      setGlobalSearch,
      searchOpen,
      setSearchOpen,
      sidebarOpen,
      setSidebarOpen,
      quickAddOpen,
      setQuickAddOpen,
      activeModal,
      openModal,
      closeModal,
      toast,
      showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export default AppContext;
