// ============================================================
// GIFT CFO — Reusable Components (all in one file for speed)
// StatusBadge, KPICard, EmptyState, DataTable, Modal, FilterBar
// ============================================================
import React, { useState, useMemo } from 'react';
import { X, ChevronUp, ChevronDown, Inbox } from 'lucide-react';
import { STATUS_COLORS } from '../../utils/constants';
import { paginate, formatDate, truncate } from '../../utils/helpers';

// ---- STATUS BADGE ----
export function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || 'neutral';
  return <span className={`status-badge ${color}`}>{status}</span>;
}

// ---- KPI CARD ----
export function KPICard({ icon: Icon, value, label, color = 'teal' }) {
  return (
    <div className="kpi-card">
      <div className="kpi-card-header">
        <div className={`kpi-card-icon ${color}`}>
          {Icon && <Icon size={18} />}
        </div>
      </div>
      <div className="kpi-card-value">{value ?? 0}</div>
      <div className="kpi-card-label">{label}</div>
    </div>
  );
}

// ---- EMPTY STATE ----
export function EmptyState({ icon: Icon = Inbox, title, description, action }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={28} />
      </div>
      <div className="empty-state-title">{title || 'No data yet'}</div>
      <div className="empty-state-description">{description || 'Get started by adding your first item.'}</div>
      {action}
    </div>
  );
}

// ---- MODAL (Slide-over) ----
export function Modal({ isOpen, onClose, title, children, footer, wide }) {
  if (!isOpen) return null;
  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className={`modal-container ${wide ? 'modal-wide' : ''}`}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </>
  );
}

// ---- DATA TABLE ----
export function DataTable({ columns, data, onRowClick, emptyTitle, emptyDescription, pageSize = 15 }) {
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!data) return [];
    if (!sortField) return data;
    return [...data].sort((a, b) => {
      const av = a[sortField] ?? '';
      const bv = b[sortField] ?? '';
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortField, sortDir]);

  const paginated = paginate(sorted, page, pageSize);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  if (!data || data.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div>
      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(col => (
                <th
                  key={col.key}
                  className={sortField === col.key ? 'sorted' : ''}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                  style={col.width ? { width: col.width } : {}}
                >
                  {col.label}
                  {col.sortable !== false && (
                    <span className="sort-indicator">
                      {sortField === col.key ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.data.map((row, i) => (
              <tr key={row.id || i} onClick={() => onRowClick?.(row)} style={onRowClick ? { cursor: 'pointer' } : {}}>
                {columns.map(col => (
                  <td key={col.key} className={col.className || ''}>
                    {col.render ? col.render(row[col.key], row) : (
                      col.key === 'status' || col.key === 'priority'
                        ? <StatusBadge status={row[col.key] || '—'} />
                        : truncate(String(row[col.key] ?? '—'), 50)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {paginated.totalPages > 1 && (
        <div className="table-pagination">
          <span>{paginated.total} items</span>
          <div className="table-pagination-buttons">
            <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</button>
            {Array.from({ length: Math.min(paginated.totalPages, 5) }, (_, i) => i + 1).map(p => (
              <button key={p} className={p === page ? 'active' : ''} onClick={() => setPage(p)}>{p}</button>
            ))}
            <button disabled={page >= paginated.totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---- FILTER BAR ----
export function FilterBar({ filters, values, onChange, onClear, children }) {
  return (
    <div className="filter-bar">
      {filters.map(f => (
        <select
          key={f.key}
          value={values[f.key] || ''}
          onChange={e => onChange(f.key, e.target.value)}
        >
          <option value="">{f.label}</option>
          {f.options.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ))}
      {children}
      {Object.values(values).some(v => v) && (
        <button className="filter-clear" onClick={onClear}>Clear filters</button>
      )}
    </div>
  );
}

// ---- KANBAN BOARD ----
export function KanbanBoard({ columns, items, statusField = 'status', onCardClick, renderCard }) {
  return (
    <div className="kanban-board">
      {columns.map(col => {
        const colItems = (items || []).filter(item => item[statusField] === col);
        return (
          <div className="kanban-column" key={col}>
            <div className="kanban-column-header">
              <div className="kanban-column-title">
                {col}
                <span className="kanban-column-count">{colItems.length}</span>
              </div>
            </div>
            <div className="kanban-cards">
              {colItems.length === 0 && (
                <div className="text-xs text-muted text-center" style={{ padding: '24px 8px' }}>No items</div>
              )}
              {colItems.map(item => (
                <div key={item.id} className="kanban-card" onClick={() => onCardClick?.(item)}>
                  {renderCard ? renderCard(item) : (
                    <>
                      <div className="kanban-card-title">{item.title || item.name}</div>
                      <div className="kanban-card-meta">
                        {item.owner && <span>{item.owner}</span>}
                        {item.priority && <StatusBadge status={item.priority} />}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- TABS ----
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(t => (
        <button key={t.id} className={`tab ${active === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
