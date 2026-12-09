// ============================================================
// GIFT CFO — Competitor Research Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft, ExternalLink } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge, Tabs } from '../components/common/Components';
import { useCompetitors, useCompetitorItem } from '../db/hooks';
import db from '../db/database';
import { COMPETITOR_STATUSES, COMPANY_TYPES, COUNTRIES, INDUSTRIES } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function CompetitorResearch() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const competitors = useCompetitors({ ...filters, search: searchQ });

  const columns = [
    { key: 'name', label: 'Company', render: (v) => <span className="cell-link">{v}</span> },
    { key: 'industry', label: 'Industry' },
    { key: 'country', label: 'Country' },
    { key: 'companyType', label: 'Type' },
    { key: 'status', label: 'Status' },
    { key: 'updatedAt', label: 'Updated', render: (v) => timeAgo(v) },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Competitor Research</h1>
          <p className="page-subtitle">Track and analyze competitors in the GIFT City ecosystem</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={16} /> Add Competitor
          </button>
        </div>
      </div>
      <FilterBar filters={[
        { key: 'country', label: 'All Countries', options: COUNTRIES },
        { key: 'industry', label: 'All Industries', options: INDUSTRIES },
        { key: 'status', label: 'All Statuses', options: COMPETITOR_STATUSES },
      ]} values={filters} onChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))} onClear={() => setFilters({})}>
        <input type="search" placeholder="Search competitors..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>
      <div className="card">
        <DataTable columns={columns} data={competitors} onRowClick={(r) => navigate(`/competitors/${r.id}`)}
          emptyTitle="No competitors tracked" emptyDescription="Add your first competitor to start intelligence gathering." />
      </div>
      <CompetitorFormModal open={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}

export function CompetitorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useCompetitorItem(id);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;

  const handleDelete = async () => {
    if (confirm('Archive this competitor?')) {
      await db.competitors.update(Number(id), { status: 'Archived', updatedAt: new Date().toISOString() });
      showToast('Competitor archived');
      navigate('/competitors');
    }
  };

  const fields = [
    ['Website', item.website, true], ['Country', item.country], ['City', item.city],
    ['Industry', item.industry], ['Company Type', item.companyType], ['Services', item.services],
    ['Target Audience', item.targetAudience], ['Positioning', item.positioning], ['Products', item.products],
    ['Digital Presence', item.digitalPresence], ['LinkedIn', item.linkedin, true],
    ['Content Strategy', item.contentStrategy], ['SEO Observations', item.seoObservations],
    ['Lead Generation', item.leadGenApproach], ['Technology', item.technology],
    ['Strengths', item.strengths], ['Gaps/Opportunities', item.gaps],
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/competitors')}><ArrowLeft size={14} /> Back</button>
          <h1 className="page-title" style={{ marginTop: '8px' }}>{item.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <StatusBadge status={item.status} />
            <span className="text-xs text-muted">{item.industry} · {item.country}</span>
            {item.isDemo && <span className="demo-badge">DEMO DATA</span>}
          </div>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn btn-ghost btn-sm" onClick={handleDelete}>Archive</button>
        </div>
      </div>

      <div className="detail-page">
        <div className="detail-main">
          {fields.map(([label, value, isLink]) => (
            <div className="detail-field" key={label}>
              <div className="detail-field-label">{label}</div>
              <div className="detail-field-value">
                {isLink && value ? <a href={value} target="_blank" rel="noopener noreferrer">{value} <ExternalLink size={10} /></a> : (value || '—')}
              </div>
            </div>
          ))}
          {/* Opportunity Notes */}
          <div className="detail-section" style={{ marginTop: '16px' }}>
            <div className="detail-section-title">Opportunity Notes</div>
            <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{item.opportunityNotes || 'No opportunity notes recorded. What appears underserved or unclear in the market?'}</p>
          </div>
        </div>
        <div className="detail-sidebar">
          <div className="detail-section">
            <div className="detail-field"><div className="detail-field-label">Owner</div><div className="detail-field-value">{item.owner || '—'}</div></div>
            <div className="detail-field"><div className="detail-field-label">Last Researched</div><div className="detail-field-value">{formatDate(item.lastResearched)}</div></div>
            <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
          </div>
        </div>
      </div>
      <CompetitorFormModal open={editing} onClose={() => setEditing(false)} editItem={item} />
    </div>
  );
}

function CompetitorFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || {
    name: '', website: '', country: 'India', city: '', industry: 'Financial Services',
    companyType: 'Consulting', services: '', targetAudience: '', positioning: '', products: '',
    digitalPresence: '', linkedin: '', contentStrategy: '', seoObservations: '',
    leadGenApproach: '', technology: '', strengths: '', gaps: '', opportunityNotes: '',
    lastResearched: new Date().toISOString(), owner: '', status: 'Identified', isDemo: false,
  });
  React.useEffect(() => { if (editItem) setForm(editItem); }, [editItem]);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSave = async () => {
    if (!form.name) return;
    const now = new Date().toISOString();
    if (editItem?.id) {
      await db.competitors.update(editItem.id, { ...form, updatedAt: now });
      showToast('Competitor updated');
    } else {
      const newId = await db.competitors.add({ ...form, createdAt: now, updatedAt: now });
      showToast('Competitor added');
      navigate(`/competitors/${newId}`);
    }
    onClose();
  };

  return (
    <Modal isOpen={open} onClose={onClose} title={editItem ? 'Edit Competitor' : 'Add Competitor'} wide
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row"><div className="form-group"><label className="form-label">Company Name *</label><input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Website</label><input className="form-input" value={form.website||''} onChange={e => set('website', e.target.value)} /></div></div>
      <div className="form-row-3"><div className="form-group"><label className="form-label">Country</label><select className="form-select" value={form.country} onChange={e => set('country', e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="form-group"><label className="form-label">City</label><input className="form-input" value={form.city||''} onChange={e => set('city', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Industry</label><select className="form-select" value={form.industry} onChange={e => set('industry', e.target.value)}>{INDUSTRIES.map(i=><option key={i}>{i}</option>)}</select></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Company Type</label><select className="form-select" value={form.companyType} onChange={e => set('companyType', e.target.value)}>{COMPANY_TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e => set('status', e.target.value)}>{COMPETITOR_STATUSES.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-group"><label className="form-label">Services</label><textarea className="form-textarea" rows={2} value={form.services||''} onChange={e => set('services', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Target Audience</label><textarea className="form-textarea" rows={2} value={form.targetAudience||''} onChange={e => set('targetAudience', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Positioning</label><textarea className="form-textarea" rows={2} value={form.positioning||''} onChange={e => set('positioning', e.target.value)} /></div>
      <div className="form-row"><div className="form-group"><label className="form-label">LinkedIn</label><input className="form-input" value={form.linkedin||''} onChange={e => set('linkedin', e.target.value)} /></div>
        <div className="form-group"><label className="form-label">Owner</label><input className="form-input" value={form.owner||''} onChange={e => set('owner', e.target.value)} /></div></div>
      <div className="form-group"><label className="form-label">Strengths Observed</label><textarea className="form-textarea" rows={2} value={form.strengths||''} onChange={e => set('strengths', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Gaps / Opportunities Observed</label><textarea className="form-textarea" rows={2} value={form.gaps||''} onChange={e => set('gaps', e.target.value)} /></div>
      <div className="form-group"><label className="form-label">Opportunity Notes</label><textarea className="form-textarea" rows={2} value={form.opportunityNotes||''} onChange={e => set('opportunityNotes', e.target.value)} placeholder="What appears underserved or unclear in the market?" /></div>
    </Modal>
  );
}
