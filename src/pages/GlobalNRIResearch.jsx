// ============================================================
// GIFT CFO — Global / NRI Research Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge } from '../components/common/Components';
import { useProspects, useProspectItem } from '../db/hooks';
import db from '../db/database';
import { TARGET_REGIONS, TARGET_SEGMENTS, PROSPECT_STATUSES, INDUSTRIES, COUNTRIES } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function GlobalNRIResearch() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const prospects = useProspects({ ...filters, search: searchQ });
  const columns = [
    { key: 'name', label: 'Name', render: v => <span className="cell-link">{v}</span> },
    { key: 'company', label: 'Company' },
    { key: 'country', label: 'Country' },
    { key: 'segment', label: 'Segment' },
    { key: 'status', label: 'Status' },
    { key: 'updatedAt', label: 'Updated', render: v => timeAgo(v) },
  ];
  return (
    <div>
      <div className="page-header">
        <div className="page-header-left"><h1 className="page-title">Global / NRI Research</h1>
          <p className="page-subtitle">Track global opportunities and NRI prospects</p></div>
        <div className="page-header-actions"><button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Add Prospect</button></div>
      </div>
      <FilterBar filters={[
        { key: 'country', label: 'All Countries', options: COUNTRIES },
        { key: 'segment', label: 'All Segments', options: TARGET_SEGMENTS },
        { key: 'industry', label: 'All Industries', options: INDUSTRIES },
        { key: 'status', label: 'All Statuses', options: PROSPECT_STATUSES },
      ]} values={filters} onChange={(k, v) => setFilters(p => ({ ...p, [k]: v }))} onClear={() => setFilters({})}>
        <input type="search" placeholder="Search prospects..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>
      <div className="card"><DataTable columns={columns} data={prospects} onRowClick={r => navigate(`/global/${r.id}`)} emptyTitle="No prospects yet" emptyDescription="Add your first global or NRI prospect." /></div>
      <ProspectFormModal open={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}

export function ProspectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useProspectItem(id);
  const [editing, setEditing] = useState(false);
  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;
  const handleDelete = async () => { if(confirm('Archive?')){ await db.prospects.update(Number(id), { status: 'Archived', updatedAt: new Date().toISOString() }); showToast('Archived'); navigate('/global'); }};
  const fields = [['Company', item.company], ['Country', item.country], ['City', item.city], ['Industry', item.industry], ['Segment', item.segment],
    ['Website', item.website, true], ['LinkedIn', item.linkedin, true], ['Contact Person', item.contactPerson],
    ['Potential Need', item.potentialNeed], ['Why Relevant', item.whyRelevant], ['GIFT City Connection', item.giftCityConnection],
    ['Relevant Service', item.relevantService], ['Source', item.source], ['Notes', item.notes]];
  return (
    <div>
      <div className="page-header"><div className="page-header-left">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/global')}><ArrowLeft size={14} /> Back</button>
        <h1 className="page-title" style={{marginTop:'8px'}}>{item.name || item.company}</h1>
        <div className="flex items-center gap-3 mt-2"><StatusBadge status={item.status}/><span className="text-xs text-muted">{item.segment} · {item.country}</span>{item.isDemo && <span className="demo-badge">DEMO DATA</span>}</div></div>
        <div className="page-header-actions"><button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>Edit</button><button className="btn btn-ghost btn-sm" onClick={handleDelete}>Archive</button></div></div>
      <div className="detail-page"><div className="detail-main">
        {fields.map(([l, v, link]) => <div className="detail-field" key={l}><div className="detail-field-label">{l}</div><div className="detail-field-value">{link && v ? <a href={v} target="_blank" rel="noopener">{v}</a> : (v||'—')}</div></div>)}
      </div><div className="detail-sidebar"><div className="detail-section">
        <div className="detail-field"><div className="detail-field-label">Research Date</div><div className="detail-field-value">{formatDate(item.researchDate)}</div></div>
        <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
      </div></div></div>
      <ProspectFormModal open={editing} onClose={() => setEditing(false)} editItem={item} />
    </div>
  );
}

function ProspectFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || { name:'', company:'', country:'UAE', city:'', industry:'Financial Services', segment:'NRI Entrepreneurs', website:'', linkedin:'', contactPerson:'', potentialNeed:'', whyRelevant:'', giftCityConnection:'', relevantService:'', source:'Research', researchDate:new Date().toISOString().slice(0,10), status:'Identified', notes:'', isDemo:false });
  React.useEffect(() => { if(editItem) setForm(editItem); }, [editItem]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const handleSave = async () => { if(!form.name && !form.company) return; const now=new Date().toISOString();
    if(editItem?.id){ await db.prospects.update(editItem.id, {...form, updatedAt:now}); showToast('Updated'); }
    else { const id=await db.prospects.add({...form, createdAt:now, updatedAt:now}); showToast('Prospect added'); navigate(`/global/${id}`); } onClose(); };
  return (
    <Modal isOpen={open} onClose={onClose} title={editItem?'Edit Prospect':'Add Prospect'} wide footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row"><div className="form-group"><label className="form-label">Name</label><input className="form-input" value={form.name} onChange={e=>set('name',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={form.company||''} onChange={e=>set('company',e.target.value)}/></div></div>
      <div className="form-row-3"><div className="form-group"><label className="form-label">Country</label><select className="form-select" value={form.country} onChange={e=>set('country',e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="form-group"><label className="form-label">City</label><input className="form-input" value={form.city||''} onChange={e=>set('city',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Segment</label><select className="form-select" value={form.segment} onChange={e=>set('segment',e.target.value)}>{TARGET_SEGMENTS.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Industry</label><select className="form-select" value={form.industry} onChange={e=>set('industry',e.target.value)}>{INDUSTRIES.map(i=><option key={i}>{i}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e=>set('status',e.target.value)}>{PROSPECT_STATUSES.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-group"><label className="form-label">Potential Need</label><textarea className="form-textarea" rows={2} value={form.potentialNeed||''} onChange={e=>set('potentialNeed',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Why Relevant</label><textarea className="form-textarea" rows={2} value={form.whyRelevant||''} onChange={e=>set('whyRelevant',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">GIFT City Connection</label><textarea className="form-textarea" rows={2} value={form.giftCityConnection||''} onChange={e=>set('giftCityConnection',e.target.value)}/></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Website</label><input className="form-input" value={form.website||''} onChange={e=>set('website',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">LinkedIn</label><input className="form-input" value={form.linkedin||''} onChange={e=>set('linkedin',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-label">Notes</label><textarea className="form-textarea" rows={2} value={form.notes||''} onChange={e=>set('notes',e.target.value)}/></div>
    </Modal>
  );
}
