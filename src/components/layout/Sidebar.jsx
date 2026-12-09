// ============================================================
// GIFT CFO Intelligence Hub — Sidebar Component
// ============================================================
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Search, Users, Globe, Lightbulb,
  Rocket, PenTool, UserPlus, BarChart3, Presentation,
  Sparkles, ChevronLeft,
} from 'lucide-react';
import { NAV_ITEMS } from '../../utils/constants';
import { useApp } from '../../contexts/AppContext';

const iconMap = {
  LayoutDashboard, Search, Users, Globe, Lightbulb,
  Rocket, PenTool, UserPlus, BarChart3, Presentation,
};

export default function Sidebar() {
  const navigate = useNavigate();
  const { sidebarOpen } = useApp();

  return (
    <nav className={`sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">GC</div>
          <div className="sidebar-logo-text">
            <span className="sidebar-logo-title">GIFT CFO</span>
            <span className="sidebar-logo-subtitle">Intelligence Hub</span>
          </div>
        </div>
      </div>

      <div className="sidebar-nav">
        <div className="sidebar-section-label">Main</div>
        {NAV_ITEMS.slice(0, 1).map(item => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              end
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {Icon && <Icon />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="sidebar-section-label">Research</div>
        {NAV_ITEMS.slice(1, 4).map(item => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {Icon && <Icon />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="sidebar-section-label">Build</div>
        {NAV_ITEMS.slice(4, 6).map(item => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {Icon && <Icon />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="sidebar-section-label">Growth</div>
        {NAV_ITEMS.slice(6, 8).map(item => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {Icon && <Icon />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <div className="sidebar-section-label">Reports</div>
        {NAV_ITEMS.slice(8).map(item => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
            >
              {Icon && <Icon />}
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-copilot-btn" onClick={() => navigate('/copilot')}>
          <Sparkles size={16} />
          <span>GIFT CFO Copilot</span>
        </button>
      </div>
    </nav>
  );
}
