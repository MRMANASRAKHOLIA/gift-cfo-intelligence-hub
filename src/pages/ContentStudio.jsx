// ============================================================
// GIFT CFO — Content Studio Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft, AlertTriangle } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge, KanbanBoard } from '../components/common/Components';
import { useContent, useContentItem } from '../db/hooks';
import db from '../db/database';
import { CONTENT_PILLARS, CONTENT_TYPES, CONTENT_PIPELINE } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function ContentStudio() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [view, setView] = useState('kanban');
  const content = useContent({ ...filters, search: searchQ });
  const columns = [
    { key: 'title', label: 'Title', render: v => <span className="cell-link">{v}</span> },
    { key: 'pillar', label: 'Pillar' }, { key: 'format', label: 'Format' },
    { key: 'status', label: 'Status' }, { key: 'author', label: 'Author' },
    { key: 'updatedAt', label: 'Updated', render: v => timeAgo(v) },
  ];
  return (
    <div>
      <div className="page-header"><div className="page-header-left"><h1 className="page-title">Content Studio</h1><p className="page-subtitle">Create, manage, and publish content for GIFT CFO</p></div>
        <div className="page-header-actions">
          <div className="view-toggle"><button className={view==='kanban'?'active':''} onClick={()=>setView('kanban')}>Pipeline</button><button className={view==='table'?'active':''} onClick={()=>setView('table')}>Table</button></div>
          <button className="btn btn-primary" onClick={()=>setShowForm(true)}><Plus size={16}/> New Content</button></div></div>
      <FilterBar filters={[
        { key: 'pillar', label: 'All Pillars', options: CONTENT_PILLARS },
        { key: 'format', label: 'All Formats', options: CONTENT_TYPES },
        { key: 'status', label: 'All Statuses', options: CONTENT_PIPELINE },
      ]} values={filters} onChange={(k,v) => setFilters(p => ({...p,[k]:v}))} onClear={() => setFilters({})}>
        <input type="search" placeholder="Search content..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>
      {view==='kanban'?(
        <KanbanBoard columns={CONTENT_PIPELINE} items={content} onCardClick={item => navigate(`/content/${item.id}`)}
          renderCard={item => (<><div className="kanban-card-title">{item.title}</div><div className="kanban-card-meta"><span className="kanban-card-tag">{item.format}</span><span>{item.author}</span>{item.expertReviewRequired&&<span style={{color:'var(--color-amber)'}}>⚠ Review</span>}</div></>)} />
      ):(<div className="card"><DataTable columns={columns} data={content} onRowClick={r => navigate(`/content/${r.id}`)} emptyTitle="No content yet"/></div>)}
      <ContentFormModal open={showForm} onClose={()=>setShowForm(false)}/>
    </div>
  );
}

export function ContentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useContentItem(id);
  const [editing, setEditing] = useState(false);
  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;

  return (
    <div>
      <div className="page-header"><div className="page-header-left">
        <button className="btn btn-ghost btn-sm" onClick={()=>navigate('/content')}><ArrowLeft size={14}/> Back</button>
        <h1 className="page-title" style={{marginTop:'8px'}}>{item.title}</h1>
        <div className="flex items-center gap-3 mt-2"><StatusBadge status={item.status}/><span className="text-xs text-muted">{item.pillar} · {item.format}</span>{item.isDemo&&<span className="demo-badge">DEMO DATA</span>}</div></div>
        <div className="page-header-actions"><button className="btn btn-secondary btn-sm" onClick={()=>setEditing(true)}>Edit</button></div></div>

      {item.expertReviewRequired && (
        <div className="expert-review-notice"><AlertTriangle size={16}/> Expert Review Required — Sensitive financial/regulatory content must be reviewed before publication.</div>
      )}

      <div className="detail-page"><div className="detail-main">
        {[['Hook',item.hook],['Audience',item.audience],['Research Source',item.researchSource],['CTA',item.cta],['Related Service',item.relatedService]].map(([l,v])=>(
          <div className="detail-field" key={l}><div className="detail-field-label">{l}</div><div className="detail-field-value">{v||'—'}</div></div>
        ))}
        <div className="detail-section"><div className="detail-section-title">Draft</div>
          <div className="text-sm" style={{whiteSpace:'pre-wrap',minHeight:'100px',padding:'16px',background:'var(--color-bg)',borderRadius:'8px'}}>{item.draft||'No draft written yet.'}</div>
        </div>
        {item.publishedUrl && <div className="detail-field"><div className="detail-field-label">Published URL</div><div className="detail-field-value"><a href={item.publishedUrl} target="_blank" rel="noopener">{item.publishedUrl}</a></div></div>}
      </div><div className="detail-sidebar"><div className="detail-section">
        <div className="detail-field"><div className="detail-field-label">Author</div><div className="detail-field-value">{item.author||'—'}</div></div>
        <div className="detail-field"><div className="detail-field-label">Reviewer</div><div className="detail-field-value">{item.reviewer||'—'}</div></div>
        <div className="detail-field"><div className="detail-field-label">Publish Date</div><div className="detail-field-value">{formatDate(item.publishDate)}</div></div>
        <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
      </div></div></div>
      <ContentFormModal open={editing} onClose={()=>setEditing(false)} editItem={item}/>
    </div>
  );
}

function ContentFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || { title:'', hook:'', audience:'', pillar:'GIFT City Explained', format:'LinkedIn Post', researchSource:'', draft:'', cta:'', relatedService:'', author:'', reviewer:'', publishDate:'', status:'Idea', publishedUrl:'', metrics:'', notes:'', expertReviewRequired:false, isDemo:false });
  React.useEffect(() => { if(editItem) setForm(editItem); }, [editItem]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const handleSave = async () => { if(!form.title) return; const now=new Date().toISOString();
    if(editItem?.id){ await db.content.update(editItem.id,{...form,updatedAt:now}); showToast('Updated'); }
    else{ const id=await db.content.add({...form,createdAt:now,updatedAt:now}); showToast('Content added'); navigate(`/content/${id}`); } onClose(); };
  return (
    <Modal isOpen={open} onClose={onClose} title={editItem?'Edit Content':'New Content'} wide footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-group"><label className="form-label">Title *</label><input className="form-input" value={form.title} onChange={e=>set('title',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Hook</label><input className="form-input" value={form.hook||''} onChange={e=>set('hook',e.target.value)} placeholder="What grabs attention?"/></div>
      <div className="form-row-3"><div className="form-group"><label className="form-label">Pillar</label><select className="form-select" value={form.pillar} onChange={e=>set('pillar',e.target.value)}>{CONTENT_PILLARS.map(p=><option key={p}>{p}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Format</label><select className="form-select" value={form.format} onChange={e=>set('format',e.target.value)}>{CONTENT_TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e=>set('status',e.target.value)}>{CONTENT_PIPELINE.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-group"><label className="form-label">Audience</label><input className="form-input" value={form.audience||''} onChange={e=>set('audience',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Draft</label><textarea className="form-textarea" rows={6} value={form.draft||''} onChange={e=>set('draft',e.target.value)}/></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Author</label><input className="form-input" value={form.author||''} onChange={e=>set('author',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Reviewer</label><input className="form-input" value={form.reviewer||''} onChange={e=>set('reviewer',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-checkbox-group"><input type="checkbox" checked={form.expertReviewRequired||false} onChange={e=>set('expertReviewRequired',e.target.checked)}/><span className="text-sm">Expert Review Required (financial/regulatory content)</span></label></div>
    </Modal>
  );
}
