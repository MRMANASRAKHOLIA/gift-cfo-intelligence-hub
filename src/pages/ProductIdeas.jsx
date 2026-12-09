// ============================================================
// GIFT CFO — Product Ideas Module (Kanban + Table)
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft, LayoutGrid, List, Rocket } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge, KanbanBoard } from '../components/common/Components';
import { useProductIdeas, useProductIdeaItem } from '../db/hooks';
import db from '../db/database';
import { PRODUCT_PIPELINE, PRODUCT_COMPLEXITY, PRIORITIES } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function ProductIdeas() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [view, setView] = useState('kanban');
  const products = useProductIdeas({ ...filters, search: searchQ });

  const columns = [
    { key: 'name', label: 'Product', render: v => <span className="cell-link">{v}</span> },
    { key: 'status', label: 'Stage' },
    { key: 'complexity', label: 'Complexity' },
    { key: 'owner', label: 'Owner' },
    { key: 'updatedAt', label: 'Updated', render: v => timeAgo(v) },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left"><h1 className="page-title">Product Ideas</h1><p className="page-subtitle">Discover, validate, and prioritize product opportunities</p></div>
        <div className="page-header-actions">
          <div className="view-toggle">
            <button className={view === 'kanban' ? 'active' : ''} onClick={() => setView('kanban')}><LayoutGrid size={14} /> Board</button>
            <button className={view === 'table' ? 'active' : ''} onClick={() => setView('table')}><List size={14} /> Table</button>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Add Idea</button>
        </div>
      </div>
      <FilterBar filters={[{ key: 'status', label: 'All Stages', options: PRODUCT_PIPELINE }]}
        values={filters} onChange={(k,v) => setFilters(p => ({...p,[k]:v}))} onClear={() => setFilters({})}>
        <input type="search" placeholder="Search ideas..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>

      {view === 'kanban' ? (
        <KanbanBoard columns={PRODUCT_PIPELINE} items={products} onCardClick={item => navigate(`/products/${item.id}`)}
          renderCard={item => (<><div className="kanban-card-title">{item.name}</div><div className="kanban-card-meta">{item.owner && <span>{item.owner}</span>}{item.complexity && <span className="kanban-card-tag">{item.complexity}</span>}</div></>)} />
      ) : (
        <div className="card"><DataTable columns={columns} data={products} onRowClick={r => navigate(`/products/${r.id}`)} emptyTitle="No product ideas" /></div>
      )}
      <ProductFormModal open={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useProductIdeaItem(id);
  const [editing, setEditing] = useState(false);
  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;

  const handleCreateMVP = async () => {
    const now = new Date().toISOString();
    const mvpId = await db.mvps.add({
      name: `MVP: ${item.name}`, problem: item.problem||'', targetUser: item.targetUser||'',
      productIdeaId: Number(id), objective: item.solution||'', userFlow:'', features: item.mvpScope||'',
      mvpFeatures:'', futureFeatures:'', technology: item.technology||'', aiComponents: item.aiOpportunity||'',
      dataSources:'', currentVersion:'v0.1', status:'Planning', owner: item.owner||'',
      startDate: now, targetDate:'', testingStatus:'Not started', userFeedback:'',
      knownIssues:'', nextImprovements:'', createdAt: now, updatedAt: now, isDemo: false,
    });
    await db.links.add({ fromType:'productIdea', fromId:Number(id), toType:'mvp', toId:mvpId, createdAt:now });
    showToast('MVP created');
    navigate(`/mvps/${mvpId}`);
  };

  const handleDelete = async () => { if(confirm('Archive?')){ await db.productIdeas.update(Number(id),{status:'Archived',updatedAt:new Date().toISOString()}); showToast('Archived'); navigate('/products'); }};

  const fields = [['Problem',item.problem],['Target User',item.targetUser],['Pain Point',item.painPoint],['Proposed Solution',item.solution],
    ['Why it Matters',item.whyMatters],['Business Model',item.businessModel],['Related Service',item.relatedService],
    ['Required Data',item.requiredData],['Technology',item.technology],['AI Opportunity',item.aiOpportunity],['MVP Scope',item.mvpScope]];

  return (
    <div>
      <div className="page-header"><div className="page-header-left">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate('/products')}><ArrowLeft size={14}/> Back</button>
        <h1 className="page-title" style={{marginTop:'8px'}}>{item.name}</h1>
        <div className="flex items-center gap-3 mt-2"><StatusBadge status={item.status}/>{item.complexity && <StatusBadge status={item.complexity}/>}{item.isDemo && <span className="demo-badge">DEMO DATA</span>}</div></div>
        <div className="page-header-actions">
          <button className="btn btn-primary btn-sm" onClick={handleCreateMVP}><Rocket size={14}/> Create MVP</button>
          <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn btn-ghost btn-sm" onClick={handleDelete}>Archive</button></div></div>
      <div className="detail-page"><div className="detail-main">
        {fields.map(([l,v]) => <div className="detail-field" key={l}><div className="detail-field-label">{l}</div><div className="detail-field-value" style={{whiteSpace:'pre-wrap'}}>{v||'—'}</div></div>)}
      </div><div className="detail-sidebar"><div className="detail-section">
        <div className="detail-field"><div className="detail-field-label">Owner</div><div className="detail-field-value">{item.owner||'—'}</div></div>
        <div className="detail-field"><div className="detail-field-label">Complexity</div><div className="detail-field-value">{item.complexity||'—'}</div></div>
        <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
        <div className="detail-field"><div className="detail-field-label">Updated</div><div className="detail-field-value">{formatDate(item.updatedAt)}</div></div>
      </div></div></div>
      <ProductFormModal open={editing} onClose={() => setEditing(false)} editItem={item} />
    </div>
  );
}

function ProductFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || { name:'', problem:'', targetUser:'', painPoint:'', solution:'', whyMatters:'', businessModel:'', relatedService:'', requiredData:'', technology:'', aiOpportunity:'', mvpScope:'', complexity:'Medium', status:'Idea', owner:'', notes:'', isDemo:false });
  React.useEffect(() => { if(editItem) setForm(editItem); }, [editItem]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const handleSave = async () => { if(!form.name) return; const now=new Date().toISOString();
    if(editItem?.id){ await db.productIdeas.update(editItem.id, {...form, updatedAt:now}); showToast('Updated'); }
    else { const id=await db.productIdeas.add({...form, createdAt:now, updatedAt:now}); showToast('Product idea added'); navigate(`/products/${id}`); } onClose(); };
  return (
    <Modal isOpen={open} onClose={onClose} title={editItem?'Edit Product Idea':'Add Product Idea'} wide footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row"><div className="form-group"><label className="form-label">Product Name *</label><input className="form-input" value={form.name} onChange={e=>set('name',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Target User</label><input className="form-input" value={form.targetUser||''} onChange={e=>set('targetUser',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-label">Problem</label><textarea className="form-textarea" rows={2} value={form.problem||''} onChange={e=>set('problem',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Pain Point</label><textarea className="form-textarea" rows={2} value={form.painPoint||''} onChange={e=>set('painPoint',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Proposed Solution</label><textarea className="form-textarea" rows={2} value={form.solution||''} onChange={e=>set('solution',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Why it Matters</label><textarea className="form-textarea" rows={2} value={form.whyMatters||''} onChange={e=>set('whyMatters',e.target.value)}/></div>
      <div className="form-row-3"><div className="form-group"><label className="form-label">Stage</label><select className="form-select" value={form.status} onChange={e=>set('status',e.target.value)}>{PRODUCT_PIPELINE.map(s=><option key={s}>{s}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Complexity</label><select className="form-select" value={form.complexity} onChange={e=>set('complexity',e.target.value)}>{PRODUCT_COMPLEXITY.map(c=><option key={c}>{c}</option>)}</select></div>
        <div className="form-group"><label className="form-label">Owner</label><input className="form-input" value={form.owner||''} onChange={e=>set('owner',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-label">Technology Required</label><input className="form-input" value={form.technology||''} onChange={e=>set('technology',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">AI Opportunity</label><textarea className="form-textarea" rows={2} value={form.aiOpportunity||''} onChange={e=>set('aiOpportunity',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">MVP Scope</label><textarea className="form-textarea" rows={2} value={form.mvpScope||''} onChange={e=>set('mvpScope',e.target.value)}/></div>
    </Modal>
  );
}
