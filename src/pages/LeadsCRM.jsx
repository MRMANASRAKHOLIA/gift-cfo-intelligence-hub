// ============================================================
// GIFT CFO — Leads / CRM Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge, KanbanBoard } from '../components/common/Components';
import { useLeads, useLeadItem } from '../db/hooks';
import db from '../db/database';
import { LEAD_PIPELINE, LEAD_SOURCES, COUNTRIES, TARGET_SEGMENTS, INDUSTRIES } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function LeadsCRM() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [view, setView] = useState('kanban');
  const leads = useLeads({ ...filters, search: searchQ });
  const columns = [
    { key: 'name', label: 'Name', render: v => <span className="cell-link">{v}</span> },
    { key: 'company', label: 'Company' }, { key: 'country', label: 'Country' },
    { key: 'segment', label: 'Segment' }, { key: 'status', label: 'Status' },
    { key: 'source', label: 'Source' }, { key: 'owner', label: 'Owner' },
  ];
  return (
    <div>
      <div className="page-header"><div className="page-header-left"><h1 className="page-title">Leads / CRM</h1><p className="page-subtitle">Track and manage business development leads</p></div>
        <div className="page-header-actions">
          <div className="view-toggle"><button className={view==='kanban'?'active':''} onClick={()=>setView('kanban')}>Pipeline</button><button className={view==='table'?'active':''} onClick={()=>setView('table')}>Table</button></div>
          <button className="btn btn-primary" onClick={()=>setShowForm(true)}><Plus size={16}/> Add Lead</button></div></div>
      <FilterBar filters={[
        { key: 'country', label: 'All Countries', options: COUNTRIES },
        { key: 'segment', label: 'All Segments', options: TARGET_SEGMENTS },
        { key: 'status', label: 'All Statuses', options: LEAD_PIPELINE },
        { key: 'source', label: 'All Sources', options: LEAD_SOURCES },
      ]} values={filters} onChange={(k,v) => setFilters(p => ({...p,[k]:v}))} onClear={() => setFilters({})}>
        <input type="search" placeholder="Search leads..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>
      {view==='kanban'?(
        <KanbanBoard columns={LEAD_PIPELINE} items={leads} onCardClick={item => navigate(`/leads/${item.id}`)}
          renderCard={item => (<><div className="kanban-card-title">{item.name}</div><div className="kanban-card-meta"><span>{item.company}</span><span>{item.country}</span></div></>)} />
      ):(<div className="card"><DataTable columns={columns} data={leads} onRowClick={r => navigate(`/leads/${r.id}`)} emptyTitle="No leads yet"/></div>)}
      <LeadFormModal open={showForm} onClose={()=>setShowForm(false)}/>
    </div>
  );
}

export function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useLeadItem(id);
  const [editing, setEditing] = useState(false);
  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;
  const handleDelete = async () => { if(confirm('Archive?')){ await db.leads.update(Number(id),{status:'Not Relevant',updatedAt:new Date().toISOString()}); showToast('Archived'); navigate('/leads'); }};
  const fields = [['Company',item.company],['Country',item.country],['Industry',item.industry],['Segment',item.segment],
    ['Email',item.email],['Phone',item.phone],['LinkedIn',item.linkedin,true],['Website',item.website,true],
    ['Lead Source',item.source],['Potential Need',item.potentialNeed],['Relevant Service',item.relevantService],
    ['Last Contact',formatDate(item.lastContact)],['Next Action',item.nextAction],['Notes',item.notes]];
  return (
    <div>
      <div className="page-header"><div className="page-header-left">
        <button className="btn btn-ghost btn-sm" onClick={()=>navigate('/leads')}><ArrowLeft size={14}/> Back</button>
        <h1 className="page-title" style={{marginTop:'8px'}}>{item.name}</h1>
        <div className="flex items-center gap-3 mt-2"><StatusBadge status={item.status}/><span className="text-xs text-muted">{item.company} · {item.country}</span>{item.isDemo&&<span className="demo-badge">DEMO DATA</span>}</div></div>
        <div className="page-header-actions"><button className="btn btn-secondary btn-sm" onClick={()=>setEditing(true)}>Edit</button><button className="btn btn-ghost btn-sm" onClick={handleDelete}>Archive</button></div></div>
      <div className="expert-review-notice" style={{background:'var(--color-blue-bg)',borderColor:'var(--color-blue)',color:'var(--color-blue)'}}><AlertTriangleSub/> Do not send outreach without manual review and approval.</div>
      <div className="detail-page"><div className="detail-main">
        {fields.map(([l,v,link])=><div className="detail-field" key={l}><div className="detail-field-label">{l}</div><div className="detail-field-value" style={{whiteSpace:'pre-wrap'}}>{link && v ? <a href={v} target="_blank" rel="noopener">{v}</a> : (v||'—')}</div></div>)}
      </div><div className="detail-sidebar"><div className="detail-section">
        <div className="detail-field"><div className="detail-field-label">Owner</div><div className="detail-field-value">{item.owner||'—'}</div></div>
        <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
        <div className="detail-field"><div className="detail-field-label">Updated</div><div className="detail-field-value">{formatDate(item.updatedAt)}</div></div>
      </div></div></div>
      <LeadFormModal open={editing} onClose={()=>setEditing(false)} editItem={item}/>
    </div>
  );
}

function AlertTriangleSub() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>; }

function LeadFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || { name:'', company:'', country:'India', industry:'Financial Services', segment:'NRI Entrepreneurs', email:'', phone:'', linkedin:'', website:'', source:'Research', potentialNeed:'', relevantService:'', status:'Research', owner:'', lastContact:'', nextAction:'', notes:'', isDemo:false });
  React.useEffect(() => { if(editItem) setForm(editItem); }, [editItem]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const handleSave = async () => { if(!form.name) return; const now=new Date().toISOString();
    if(editItem?.id){ await db.leads.update(editItem.id,{...form,updatedAt:now}); showToast('Updated'); }
    else{ const id=await db.leads.add({...form,createdAt:now,updatedAt:now}); showToast('Lead added'); navigate(`/leads/${id}`); } onClose(); };
  return (
    <Modal isOpen={open} onClose={onClose} title={editItem?'Edit Lead':'Add Lead'} wide footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row"><div className="form-group"><label className="form-label">Name *</label><input className="form-input" value={form.name} onChange={e=>set('name',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Company</label><input className="form-input" value={form.company||''} onChange={e=>set('company',e.target.value)}/></div></div>
      <div className="form-row-3"><div className="form-group"><label className="form-label">Country</label><select className="form-select" value={form.country} onChange={e=>set('country',e.target.value)}>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Industry</label><select className="form-select" value={form.industry} onChange={e=>set('industry',e.target.value)}>{INDUSTRIES.map(i=><option key={i}>{i}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Segment</label><select className="form-select" value={form.segment} onChange={e=>set('segment',e.target.value)}>{TARGET_SEGMENTS.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email||''} onChange={e=>set('email',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone||''} onChange={e=>set('phone',e.target.value)}/></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">LinkedIn</label><input className="form-input" value={form.linkedin||''} onChange={e=>set('linkedin',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Website</label><input className="form-input" value={form.website||''} onChange={e=>set('website',e.target.value)}/></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Lead Source</label><select className="form-select" value={form.source} onChange={e=>set('source',e.target.value)}>{LEAD_SOURCES.map(s=><option key={s}>{s}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e=>set('status',e.target.value)}>{LEAD_PIPELINE.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-group"><label className="form-label">Potential Need</label><textarea className="form-textarea" rows={2} value={form.potentialNeed||''} onChange={e=>set('potentialNeed',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Next Action</label><input className="form-input" value={form.nextAction||''} onChange={e=>set('nextAction',e.target.value)}/></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Owner</label><input className="form-input" value={form.owner||''} onChange={e=>set('owner',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Relevant Service</label><input className="form-input" value={form.relevantService||''} onChange={e=>set('relevantService',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-label">Notes</label><textarea className="form-textarea" rows={2} value={form.notes||''} onChange={e=>set('notes',e.target.value)}/></div>
    </Modal>
  );
}
