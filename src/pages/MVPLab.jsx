// ============================================================
// GIFT CFO — MVP Lab Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus, ArrowLeft, CheckSquare, MessageSquare, Bug, GitBranch } from 'lucide-react';
import { DataTable, Modal, StatusBadge, KanbanBoard, Tabs } from '../components/common/Components';
import { useMVPs, useMVPItem, useMVPFeatures, useMVPFeedback } from '../db/hooks';
import db from '../db/database';
import { MVP_STATUSES, MVP_FEATURE_STATUSES, PRIORITIES } from '../utils/constants';
import { timeAgo, formatDate } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function MVPLab() {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [view, setView] = useState('kanban');
  const mvps = useMVPs({ search: searchQ });
  const columns = [
    { key: 'name', label: 'MVP', render: v => <span className="cell-link">{v}</span> },
    { key: 'status', label: 'Status' },
    { key: 'currentVersion', label: 'Version' },
    { key: 'owner', label: 'Owner' },
    { key: 'updatedAt', label: 'Updated', render: v => timeAgo(v) },
  ];
  return (
    <div>
      <div className="page-header"><div className="page-header-left"><h1 className="page-title">MVP Lab</h1><p className="page-subtitle">Track digital tools and prototypes being built</p></div>
        <div className="page-header-actions">
          <div className="view-toggle"><button className={view==='kanban'?'active':''} onClick={()=>setView('kanban')}>Board</button><button className={view==='table'?'active':''} onClick={()=>setView('table')}>Table</button></div>
          <button className="btn btn-primary" onClick={()=>setShowForm(true)}><Plus size={16}/> New MVP</button></div></div>
      <div style={{marginBottom:'16px'}}><input type="search" className="form-input" style={{maxWidth:'320px'}} placeholder="Search MVPs..." value={searchQ} onChange={e=>setSearchQ(e.target.value)}/></div>
      {view==='kanban'?(
        <KanbanBoard columns={MVP_STATUSES} items={mvps} onCardClick={item=>navigate(`/mvps/${item.id}`)}
          renderCard={item=>(<><div className="kanban-card-title">{item.name}</div><div className="kanban-card-meta"><span>{item.currentVersion}</span><span>{item.owner}</span></div></>)}/>
      ):(<div className="card"><DataTable columns={columns} data={mvps} onRowClick={r=>navigate(`/mvps/${r.id}`)} emptyTitle="No MVPs yet"/></div>)}
      <MVPFormModal open={showForm} onClose={()=>setShowForm(false)}/>
    </div>
  );
}

export function MVPDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useMVPItem(id);
  const features = useMVPFeatures(id);
  const feedback = useMVPFeedback(id);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [newFeature, setNewFeature] = useState('');
  const [newFeedback, setNewFeedback] = useState('');
  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;

  const addFeature = async () => { if(!newFeature) return;
    await db.mvpFeatures.add({ mvpId:Number(id), name:newFeature, status:'Planned', priority:'Medium', notes:'' });
    setNewFeature(''); showToast('Feature added'); };
  const toggleFeature = async (fId, currentStatus) => {
    const next = currentStatus === 'Done' ? 'Planned' : 'Done';
    await db.mvpFeatures.update(fId, { status: next }); };
  const addFeedback = async () => { if(!newFeedback) return;
    await db.mvpFeedback.add({ mvpId:Number(id), user:'User', feedback:newFeedback, rating:0, createdAt:new Date().toISOString() });
    setNewFeedback(''); showToast('Feedback added'); };

  const tabs = [
    { id:'overview', label:'Overview' }, { id:'features', label:`Features (${(features||[]).length})` },
    { id:'feedback', label:`Feedback (${(feedback||[]).length})` }, { id:'issues', label:'Issues' },
  ];

  const fields = [['Problem',item.problem],['Target User',item.targetUser],['Objective',item.objective],
    ['User Flow',item.userFlow],['Features',item.features],['MVP Features',item.mvpFeatures],
    ['Future Features',item.futureFeatures],['Technology',item.technology],['AI Components',item.aiComponents],
    ['Data Sources',item.dataSources],['Testing Status',item.testingStatus],['User Feedback',item.userFeedback],
    ['Known Issues',item.knownIssues],['Next Improvements',item.nextImprovements]];

  return (
    <div>
      <div className="page-header"><div className="page-header-left">
        <button className="btn btn-ghost btn-sm" onClick={()=>navigate('/mvps')}><ArrowLeft size={14}/> Back</button>
        <h1 className="page-title" style={{marginTop:'8px'}}>{item.name}</h1>
        <div className="flex items-center gap-3 mt-2"><StatusBadge status={item.status}/><span className="text-xs text-muted">{item.currentVersion} · {item.owner}</span>{item.isDemo&&<span className="demo-badge">DEMO DATA</span>}</div></div>
        <div className="page-header-actions"><button className="btn btn-secondary btn-sm" onClick={()=>setEditing(true)}>Edit</button></div></div>

      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab}/>

      <div style={{marginTop:'24px'}}>
        {activeTab==='overview' && (
          <div className="detail-page"><div className="detail-main">
            {fields.map(([l,v])=><div className="detail-field" key={l}><div className="detail-field-label">{l}</div><div className="detail-field-value" style={{whiteSpace:'pre-wrap'}}>{v||'—'}</div></div>)}
          </div><div className="detail-sidebar"><div className="detail-section">
            <div className="detail-field"><div className="detail-field-label">Start Date</div><div className="detail-field-value">{formatDate(item.startDate)}</div></div>
            <div className="detail-field"><div className="detail-field-label">Target Date</div><div className="detail-field-value">{formatDate(item.targetDate)}</div></div>
            <div className="detail-field"><div className="detail-field-label">Created</div><div className="detail-field-value">{formatDate(item.createdAt)}</div></div>
          </div></div></div>
        )}
        {activeTab==='features' && (
          <div className="card" style={{padding:'24px'}}>
            <div style={{display:'flex',gap:'8px',marginBottom:'16px'}}>
              <input className="form-input" placeholder="Add feature..." value={newFeature} onChange={e=>setNewFeature(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addFeature()}/>
              <button className="btn btn-primary" onClick={addFeature}>Add</button>
            </div>
            <div className="task-list">
              {(features||[]).map(f=>(
                <div key={f.id} className="task-item">
                  <input type="checkbox" className="task-item-checkbox" checked={f.status==='Done'} onChange={()=>toggleFeature(f.id,f.status)}/>
                  <span className={`task-item-title ${f.status==='Done'?'done':''}`}>{f.name}</span>
                  <StatusBadge status={f.priority}/>
                </div>
              ))}
              {(!features||features.length===0)&&<div className="text-sm text-muted">No features added yet.</div>}
            </div>
          </div>
        )}
        {activeTab==='feedback' && (
          <div className="card" style={{padding:'24px'}}>
            <div style={{display:'flex',gap:'8px',marginBottom:'16px'}}>
              <input className="form-input" placeholder="Add feedback..." value={newFeedback} onChange={e=>setNewFeedback(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addFeedback()}/>
              <button className="btn btn-primary" onClick={addFeedback}>Add</button>
            </div>
            {(feedback||[]).map(f=>(
              <div key={f.id} className="source-card"><div><div className="text-sm">{f.feedback}</div><div className="text-xs text-muted mt-2">{f.user} · {formatDate(f.createdAt)}</div></div></div>
            ))}
            {(!feedback||feedback.length===0)&&<div className="text-sm text-muted">No feedback yet.</div>}
          </div>
        )}
        {activeTab==='issues' && (
          <div className="card" style={{padding:'24px'}}><div className="text-sm" style={{whiteSpace:'pre-wrap'}}>{item.knownIssues||'No known issues recorded.'}</div></div>
        )}
      </div>
      <MVPFormModal open={editing} onClose={()=>setEditing(false)} editItem={item}/>
    </div>
  );
}

function MVPFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || { name:'', problem:'', targetUser:'', productIdeaId:null, objective:'', userFlow:'', features:'', mvpFeatures:'', futureFeatures:'', technology:'', aiComponents:'', dataSources:'', currentVersion:'v0.1', status:'Planning', owner:'', startDate:new Date().toISOString().slice(0,10), targetDate:'', testingStatus:'Not started', userFeedback:'', knownIssues:'', nextImprovements:'', isDemo:false });
  React.useEffect(() => { if(editItem) setForm(editItem); }, [editItem]);
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const handleSave = async () => { if(!form.name) return; const now=new Date().toISOString();
    if(editItem?.id){ await db.mvps.update(editItem.id,{...form,updatedAt:now}); showToast('Updated'); }
    else{ const id=await db.mvps.add({...form,createdAt:now,updatedAt:now}); showToast('MVP created'); navigate(`/mvps/${id}`); } onClose(); };
  return (
    <Modal isOpen={open} onClose={onClose} title={editItem?'Edit MVP':'New MVP'} wide footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row"><div className="form-group"><label className="form-label">MVP Name *</label><input className="form-input" value={form.name} onChange={e=>set('name',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Status</label><select className="form-select" value={form.status} onChange={e=>set('status',e.target.value)}>{MVP_STATUSES.map(s=><option key={s}>{s}</option>)}</select></div></div>
      <div className="form-group"><label className="form-label">Problem</label><textarea className="form-textarea" rows={2} value={form.problem||''} onChange={e=>set('problem',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Objective</label><textarea className="form-textarea" rows={2} value={form.objective||''} onChange={e=>set('objective',e.target.value)}/></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Target User</label><input className="form-input" value={form.targetUser||''} onChange={e=>set('targetUser',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Technology</label><input className="form-input" value={form.technology||''} onChange={e=>set('technology',e.target.value)}/></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Owner</label><input className="form-input" value={form.owner||''} onChange={e=>set('owner',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Version</label><input className="form-input" value={form.currentVersion||''} onChange={e=>set('currentVersion',e.target.value)}/></div></div>
      <div className="form-row"><div className="form-group"><label className="form-label">Start Date</label><input className="form-input" type="date" value={(form.startDate||'').slice(0,10)} onChange={e=>set('startDate',e.target.value)}/></div>
        <div className="form-group"><label className="form-label">Target Date</label><input className="form-input" type="date" value={(form.targetDate||'').slice(0,10)} onChange={e=>set('targetDate',e.target.value)}/></div></div>
      <div className="form-group"><label className="form-label">MVP Features</label><textarea className="form-textarea" rows={2} value={form.mvpFeatures||''} onChange={e=>set('mvpFeatures',e.target.value)}/></div>
      <div className="form-group"><label className="form-label">Future Features</label><textarea className="form-textarea" rows={2} value={form.futureFeatures||''} onChange={e=>set('futureFeatures',e.target.value)}/></div>
    </Modal>
  );
}
