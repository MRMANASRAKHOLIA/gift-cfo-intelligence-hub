// ============================================================
// GIFT CFO Intelligence Hub — Topbar Component
// ============================================================
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Bell, Plus, User, Menu,
  FileText, Users, Globe, Lightbulb, PenTool, UserPlus, BarChart3
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../db/hooks';
import { searchAllModules } from '../../db/hooks';
import { QUICK_ADD_OPTIONS } from '../../utils/constants';
import { getInitials, debounce, truncate } from '../../utils/helpers';

const quickAddIcons = { Search: FileText, Users, Globe, Lightbulb, PenTool, UserPlus, BarChart3 };

export default function Topbar() {
  const navigate = useNavigate();
  const { globalSearch, setGlobalSearch, setSidebarOpen, sidebarOpen, openModal } = useApp();
  const { user, logout } = useAuth();
  const notifications = useNotifications();
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef(null);
  const quickAddRef = useRef(null);
  const userMenuRef = useRef(null);

  const unreadCount = (notifications || []).filter(n => !n.read).length;

  // Search handler
  const doSearch = debounce(async (query) => {
    if (!query || query.length < 2) {
      setSearchResults(null);
      return;
    }
    const results = await searchAllModules(query);
    setSearchResults(results);
  }, 300);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setGlobalSearch(val);
    doSearch(val);
  };

  const handleSearchResultClick = (type, id) => {
    setSearchResults(null);
    setGlobalSearch('');
    const routes = {
      research: '/research',
      competitors: '/competitors',
      prospects: '/global',
      products: '/products',
      mvps: '/mvps',
      content: '/content',
      leads: '/leads',
    };
    navigate(`${routes[type]}/${id}`);
  };

  const handleQuickAdd = (option) => {
    setQuickAddOpen(false);
    openModal('create', null, option.module);
  };

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (quickAddRef.current && !quickAddRef.current.contains(e.target)) setQuickAddOpen(false);
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchResults(null);
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = searchRef.current?.querySelector('input');
        if (input) input.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const totalResults = searchResults
    ? Object.values(searchResults).reduce((sum, arr) => sum + arr.length, 0)
    : 0;

  const moduleLabels = {
    research: 'Research', competitors: 'Competitors', prospects: 'Prospects',
    products: 'Product Ideas', mvps: 'MVPs', content: 'Content', leads: 'Leads',
  };

  return (
    <header className="topbar">
      <button
        className="topbar-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        style={{ display: 'none' }}
      >
        <Menu />
      </button>

      {/* Search */}
      <div className="topbar-search" ref={searchRef}>
        <Search className="topbar-search-icon" />
        <input
          type="text"
          placeholder="Search across all modules..."
          value={globalSearch}
          onChange={handleSearchChange}
          onFocus={() => setSearchFocused(true)}
        />
        <span className="topbar-search-shortcut">⌘K</span>

        {searchResults && searchFocused && totalResults > 0 && (
          <div className="search-results">
            {Object.entries(searchResults).map(([mod, items]) =>
              items.length > 0 ? (
                <div key={mod} className="search-results-group">
                  <div className="search-results-group-title">
                    {moduleLabels[mod]} ({items.length})
                  </div>
                  {items.slice(0, 5).map(item => (
                    <div
                      key={item.id}
                      className="search-result-item"
                      onClick={() => handleSearchResultClick(mod, item.id)}
                    >
                      <div>
                        <div className="search-result-item-title">
                          {truncate(item.title || item.name, 60)}
                        </div>
                        <div className="search-result-item-meta">
                          {item.category || item.industry || item.pillar || item.segment || ''}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null
            )}
          </div>
        )}

        {searchResults && searchFocused && totalResults === 0 && globalSearch.length >= 2 && (
          <div className="search-results">
            <div className="search-results-group" style={{ padding: '24px', textAlign: 'center' }}>
              <div className="text-muted text-sm">No results found for "{globalSearch}"</div>
            </div>
          </div>
        )}
      </div>

      <div className="topbar-actions">
        {/* Demo badge */}
        <span className="demo-badge">Demo Workspace</span>

        {/* Workspace */}
        <div className="topbar-workspace">
          <span>GIFT CFO</span>
        </div>

        {/* Notifications */}
        <button className="topbar-btn">
          <Bell />
          {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
        </button>

        {/* Quick Add */}
        <div style={{ position: 'relative' }} ref={quickAddRef}>
          <button className="topbar-add-btn" onClick={() => setQuickAddOpen(!quickAddOpen)}>
            <Plus /> Add New
          </button>
          {quickAddOpen && (
            <div className="quick-add-dropdown">
              {QUICK_ADD_OPTIONS.map(option => {
                const Icon = quickAddIcons[option.icon] || FileText;
                return (
                  <button
                    key={option.id}
                    className="quick-add-item"
                    onClick={() => handleQuickAdd(option)}
                  >
                    <Icon size={16} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* User */}
        <div style={{ position: 'relative' }} ref={userMenuRef}>
          <div className="topbar-avatar" onClick={() => setUserMenuOpen(!userMenuOpen)}>
            {getInitials(user?.name || 'U')}
          </div>
          {userMenuOpen && (
            <div className="quick-add-dropdown" style={{ right: 0, minWidth: '180px' }}>
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--color-border-light)' }}>
                <div className="font-medium text-sm">{user?.name}</div>
                <div className="text-xs text-muted">{user?.role}</div>
              </div>
              <button className="quick-add-item" onClick={logout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
