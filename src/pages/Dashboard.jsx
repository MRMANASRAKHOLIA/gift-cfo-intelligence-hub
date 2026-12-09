// ============================================================
// GIFT CFO Intelligence Hub — Dashboard
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Users, Globe, Lightbulb, Rocket,
  PenTool, UserPlus, BarChart3, CheckSquare, AlertTriangle,
  Clock, ArrowRight
} from 'lucide-react';
import { KPICard, StatusBadge, EmptyState } from '../components/common/Components';
import { useDashboardStats, useResearch, useProductIdeas, useMVPs, useContent, useLeads, useTasks } from '../db/hooks';
import { formatDate, timeAgo, isOverdue, isToday } from '../utils/helpers';

export default function Dashboard() {
  const navigate = useNavigate();
  const stats = useDashboardStats();
  const research = useResearch({});
  const products = useProductIdeas({});
  const mvps = useMVPs({});
  const content = useContent({});
  const leads = useLeads({});
  const tasks = useTasks({});

  const recentResearch = (research || []).slice(0, 5);
  const recentProducts = (products || []).slice(0, 5);
  const recentMVPs = (mvps || []).slice(0, 5);
  const recentContent = (content || []).slice(0, 5);
  const recentLeads = (leads || []).slice(0, 5);
  const todayTasks = (tasks || []).filter(t => t.status !== 'Done' && (isToday(t.dueDate) || isOverdue(t.dueDate)));
  const upcomingTasks = (tasks || []).filter(t => t.status !== 'Done' && !isOverdue(t.dueDate)).slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">GIFT CFO Intelligence Hub — Command Center</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <KPICard icon={Search} value={stats?.research ?? 0} label="Research Items" color="teal" />
        <KPICard icon={Users} value={stats?.competitors ?? 0} label="Competitors" color="blue" />
        <KPICard icon={Globe} value={stats?.prospects ?? 0} label="Global Prospects" color="purple" />
        <KPICard icon={Lightbulb} value={stats?.products ?? 0} label="Product Ideas" color="amber" />
        <KPICard icon={Rocket} value={stats?.mvps ?? 0} label="Active MVPs" color="orange" />
        <KPICard icon={PenTool} value={stats?.content ?? 0} label="Content Pipeline" color="indigo" />
        <KPICard icon={UserPlus} value={stats?.leads ?? 0} label="Qualified Leads" color="green" />
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Tasks */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Today's Tasks & Overdue</h3>
            <span className="text-xs text-muted">{todayTasks.length} items</span>
          </div>
          <div className="card-body">
            {todayTasks.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '20px' }}>No tasks due today</div>
            ) : (
              <div className="task-list">
                {todayTasks.slice(0, 6).map(task => (
                  <div key={task.id} className="task-item">
                    <CheckSquare size={14} style={{ color: isOverdue(task.dueDate) ? 'var(--color-red)' : 'var(--color-text-tertiary)' }} />
                    <span className="task-item-title">{task.title}</span>
                    <span className={`task-item-due ${isOverdue(task.dueDate) ? 'overdue' : ''}`}>
                      {isOverdue(task.dueDate) ? 'Overdue' : 'Today'}
                    </span>
                    <StatusBadge status={task.priority} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Research */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Research</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/research')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentResearch.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '32px' }}>No research items yet</div>
            ) : (
              recentResearch.map(item => (
                <div key={item.id} className="related-item" style={{ padding: '10px 20px' }}
                  onClick={() => navigate(`/research/${item.id}`)}>
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-xs text-muted">{item.category} · {timeAgo(item.updatedAt)}</div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Product Ideas Pipeline */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Product Ideas Pipeline</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/products')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentProducts.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '32px' }}>No product ideas yet</div>
            ) : (
              recentProducts.map(item => (
                <div key={item.id} className="related-item" style={{ padding: '10px 20px' }}
                  onClick={() => navigate(`/products/${item.id}`)}>
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-muted">{item.owner} · {timeAgo(item.updatedAt)}</div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* MVP Progress */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">MVP Progress</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/mvps')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentMVPs.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '32px' }}>No MVPs yet</div>
            ) : (
              recentMVPs.map(item => (
                <div key={item.id} className="related-item" style={{ padding: '10px 20px' }}
                  onClick={() => navigate(`/mvps/${item.id}`)}>
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-muted">v{item.currentVersion} · {item.owner}</div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Content Pipeline */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Content Pipeline</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/content')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentContent.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '32px' }}>No content yet</div>
            ) : (
              recentContent.map(item => (
                <div key={item.id} className="related-item" style={{ padding: '10px 20px' }}
                  onClick={() => navigate(`/content/${item.id}`)}>
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-xs text-muted">{item.pillar} · {item.format}</div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Leads */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Leads</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/leads')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {recentLeads.length === 0 ? (
              <div className="text-sm text-muted text-center" style={{ padding: '32px' }}>No leads yet</div>
            ) : (
              recentLeads.map(item => (
                <div key={item.id} className="related-item" style={{ padding: '10px 20px' }}
                  onClick={() => navigate(`/leads/${item.id}`)}>
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{item.name}</div>
                    <div className="text-xs text-muted">{item.company} · {item.country}</div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
