// ============================================================
// GIFT CFO — Company Research Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Search, Plus, ArrowLeft, ExternalLink, CheckCircle, XCircle, Link2, AlertTriangle } from 'lucide-react';
import { DataTable, FilterBar, Modal, StatusBadge, EmptyState, Tabs } from '../components/common/Components';
import { useResearch, useResearchItem, useSources, useTasks } from '../db/hooks';
import db from '../db/database';
import { RESEARCH_CATEGORIES, RESEARCH_STATUSES, PRIORITIES, SOURCE_TYPES } from '../utils/constants';
import { formatDate, generateId, timeAgo } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

// ---- Research List ----
export default function CompanyResearch() {
  const navigate = useNavigate();
  const { openModal, showToast } = useApp();
  const [filters, setFilters] = useState({});
  const [searchQ, setSearchQ] = useState('');
  const [showForm, setShowForm] = useState(false);
  const research = useResearch({ ...filters, search: searchQ });

  const columns = [
    { key: 'title', label: 'Title', render: (v) => <span className="cell-link">{v}</span> },
    { key: 'category', label: 'Category' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    { key: 'owner', label: 'Owner' },
    { key: 'updatedAt', label: 'Updated', render: (v) => timeAgo(v) },
  ];

  const filterDefs = [
    { key: 'category', label: 'All Categories', options: RESEARCH_CATEGORIES },
    { key: 'status', label: 'All Statuses', options: RESEARCH_STATUSES },
    { key: 'priority', label: 'All Priorities', options: PRIORITIES },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title">Company Research</h1>
          <p className="page-subtitle">Research GIFT City, IFSC, IFSCA, FinTech, and market opportunities</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            <Plus size={16} /> Add Research
          </button>
        </div>
      </div>

      <FilterBar filters={filterDefs} values={filters}
        onChange={(k, v) => setFilters(prev => ({ ...prev, [k]: v }))}
        onClear={() => setFilters({})}>
        <input type="search" placeholder="Search research..." value={searchQ}
          onChange={e => setSearchQ(e.target.value)} />
      </FilterBar>

      <div className="card">
        <DataTable columns={columns} data={research}
          onRowClick={(row) => navigate(`/research/${row.id}`)}
          emptyTitle="No research items yet"
          emptyDescription="Start by adding your first research item about GIFT City, IFSC, or related topics." />
      </div>

      <ResearchFormModal open={showForm} onClose={() => setShowForm(false)} />
    </div>
  );
}

// ---- Research Detail ----
export function ResearchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const item = useResearchItem(id);
  const sources = useSources(id);
  const tasks = useTasks({ relatedType: 'research', relatedId: id });
  const [editing, setEditing] = useState(false);
  const [showSourceForm, setShowSourceForm] = useState(false);

  if (!item) return <div className="empty-state"><div className="empty-state-title">Loading...</div></div>;

  const handleDelete = async () => {
    if (confirm('Archive this research item?')) {
      await db.research.update(Number(id), { status: 'Archived', updatedAt: new Date().toISOString() });
      showToast('Research archived');
      navigate('/research');
    }
  };

  const handleConvert = async (type) => {
    const now = new Date().toISOString();
    if (type === 'productIdea') {
      const newId = await db.productIdeas.add({
        name: `From: ${item.title}`, problem: item.question || '', targetUser: '',
        painPoint: '', solution: item.opportunity || '', whyMatters: item.relevance || '',
        businessModel: '', relatedService: item.relatedService || '', requiredData: '',
        technology: '', aiOpportunity: '', mvpScope: '', complexity: 'Medium',
        status: 'Idea', owner: item.owner, relatedResearchId: Number(id),
        notes: `Converted from research: ${item.title}`, createdAt: now, updatedAt: now, isDemo: false,
      });
      await db.links.add({ fromType: 'research', fromId: Number(id), toType: 'productIdea', toId: newId, createdAt: now });
      showToast('Product idea created');
      navigate(`/products/${newId}`);
    } else if (type === 'content') {
      const newId = await db.content.add({
        title: `Content: ${item.title}`, hook: '', audience: '', pillar: item.category || 'GIFT City Explained',
        format: 'Long-form Article', researchSource: item.title, draft: item.keyFindings || '',
        cta: '', relatedService: item.relatedService || '', author: item.owner, reviewer: '',
        publishDate: '', status: 'Idea', publishedUrl: '', metrics: '', notes: '',
        expertReviewRequired: true, createdAt: now, updatedAt: now, isDemo: false,
      });
      await db.links.add({ fromType: 'research', fromId: Number(id), toType: 'content', toId: newId, createdAt: now });
      showToast('Content idea created');
      navigate(`/content/${newId}`);
    } else if (type === 'lead') {
      const newId = await db.leads.add({
        name: '', company: '', country: '', industry: item.category || '',
        segment: '', email: '', phone: '', linkedin: '', website: '',
        source: 'Research', potentialNeed: item.opportunity || '', relevantService: item.relatedService || '',
        status: 'Research', owner: item.owner, lastContact: '', nextAction: '',
        notes: `From research: ${item.title}`, createdAt: now, updatedAt: now, isDemo: false,
      });
      await db.links.add({ fromType: 'research', fromId: Number(id), toType: 'lead', toId: newId, createdAt: now });
      showToast('Lead created');
      navigate(`/leads/${newId}`);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/research')}>
            <ArrowLeft size={14} /> Back to Research
          </button>
          <h1 className="page-title" style={{ marginTop: '8px' }}>{item.title}</h1>
          <div className="flex items-center gap-3 mt-2">
            <StatusBadge status={item.status} />
            <StatusBadge status={item.priority} />
            <span className="text-xs text-muted">{item.category}</span>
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
          {/* Research Question */}
          {item.question && (
            <div className="detail-section">
              <div className="detail-section-title">Research Question</div>
              <p className="text-sm">{item.question}</p>
            </div>
          )}

          {/* Description */}
          <div className="detail-section">
            <div className="detail-section-title">Description</div>
            <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{item.description || 'No description added.'}</p>
          </div>

          {/* Key Findings */}
          <div className="detail-section">
            <div className="detail-section-title">Key Findings</div>
            <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{item.keyFindings || 'No findings recorded yet.'}</p>
          </div>

          {/* Sources */}
          <div className="detail-section">
            <div className="detail-section-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Sources</span>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowSourceForm(true)}>
                <Plus size={14} /> Add Source
              </button>
            </div>
            {(!sources || sources.length === 0) ? (
              <div className="text-sm text-muted">No sources added yet.</div>
            ) : (
              sources.map(src => (
                <div key={src.id} className="source-card">
                  <div style={{ flex: 1 }}>
                    <div className="text-sm font-medium">{src.name}</div>
                    {src.url && (
                      <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-xs" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {src.url} <ExternalLink size={10} />
                      </a>
                    )}
                    <div className="text-xs text-muted mt-2">
                      Type: {src.type} · Published: {formatDate(src.publicationDate)}
                    </div>
                  </div>
                  <span className={`source-verified ${src.verified ? 'yes' : 'no'}`}>
                    {src.verified ? <><CheckCircle size={12} /> Verified</> : <><XCircle size={12} /> Unverified</>}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Opportunity */}
          {item.opportunity && (
            <div className="detail-section">
              <div className="detail-section-title">Business Opportunity</div>
              <p className="text-sm">{item.opportunity}</p>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="detail-sidebar">
          {/* Convert buttons */}
          <div className="detail-section">
            <div className="detail-section-title">Convert</div>
            <div className="detail-actions" style={{ flexDirection: 'column' }}>
              <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}
                onClick={() => handleConvert('productIdea')}>→ Product Idea</button>
              <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}
                onClick={() => handleConvert('content')}>→ Content Idea</button>
              <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}
                onClick={() => handleConvert('lead')}>→ Create Lead</button>
            </div>
          </div>

          {/* Meta */}
          <div className="detail-section">
            <div className="detail-field">
              <div className="detail-field-label">Owner</div>
              <div className="detail-field-value">{item.owner || '—'}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Related Service</div>
              <div className="detail-field-value">{item.relatedService || '—'}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Relevance</div>
              <div className="detail-field-value">{item.relevance || '—'}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Key Statistics</div>
              <div className="detail-field-value">{item.keyStats || '—'}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Important Entities</div>
              <div className="detail-field-value">{item.importantEntities || '—'}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Created</div>
              <div className="detail-field-value">{formatDate(item.createdAt)}</div>
            </div>
            <div className="detail-field">
              <div className="detail-field-label">Last Updated</div>
              <div className="detail-field-value">{formatDate(item.updatedAt)}</div>
            </div>
          </div>
        </div>
      </div>

      <ResearchFormModal open={editing} onClose={() => setEditing(false)} editItem={item} />
      <SourceFormModal open={showSourceForm} onClose={() => setShowSourceForm(false)} researchId={Number(id)} />
    </div>
  );
}

// ---- Research Form Modal ----
function ResearchFormModal({ open, onClose, editItem }) {
  const { showToast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState(editItem || {
    title: '', question: '', category: 'GIFT City', description: '', keyFindings: '',
    relevance: '', opportunity: '', relatedService: '', status: 'Draft', priority: 'Medium',
    owner: '', keyStats: '', importantEntities: '', isDemo: false,
  });

  React.useEffect(() => {
    if (editItem) setForm(editItem);
  }, [editItem]);

  const handleSave = async () => {
    if (!form.title) return;
    const now = new Date().toISOString();
    if (editItem?.id) {
      await db.research.update(editItem.id, { ...form, updatedAt: now });
      showToast('Research updated');
    } else {
      const id = await db.research.add({ ...form, createdAt: now, updatedAt: now });
      showToast('Research created');
      navigate(`/research/${id}`);
    }
    onClose();
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <Modal isOpen={open} onClose={onClose} title={editItem ? 'Edit Research' : 'Add Research'} wide
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSave}>Save</button></>}>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Research Title <span className="required">*</span></label>
          <input className="form-input" value={form.title} onChange={e => set('title', e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Category</label>
          <select className="form-select" value={form.category} onChange={e => set('category', e.target.value)}>
            {RESEARCH_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Research Question</label>
        <input className="form-input" value={form.question || ''} onChange={e => set('question', e.target.value)}
          placeholder="What are you trying to find out?" />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" rows={3} value={form.description || ''} onChange={e => set('description', e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Key Findings</label>
        <textarea className="form-textarea" rows={3} value={form.keyFindings || ''} onChange={e => set('keyFindings', e.target.value)} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Relevance to GIFT CFO</label>
          <textarea className="form-textarea" rows={2} value={form.relevance || ''} onChange={e => set('relevance', e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Business Opportunity</label>
          <textarea className="form-textarea" rows={2} value={form.opportunity || ''} onChange={e => set('opportunity', e.target.value)} />
        </div>
      </div>
      <div className="form-row-3">
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={e => set('status', e.target.value)}>
            {RESEARCH_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Priority</label>
          <select className="form-select" value={form.priority} onChange={e => set('priority', e.target.value)}>
            {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Owner</label>
          <input className="form-input" value={form.owner || ''} onChange={e => set('owner', e.target.value)} />
        </div>
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Related Service</label>
          <input className="form-input" value={form.relatedService || ''} onChange={e => set('relatedService', e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Key Statistics</label>
          <input className="form-input" value={form.keyStats || ''} onChange={e => set('keyStats', e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Important Entities</label>
        <input className="form-input" value={form.importantEntities || ''} onChange={e => set('importantEntities', e.target.value)}
          placeholder="e.g., IFSCA, RBI, SEBI" />
      </div>
    </Modal>
  );
}

// ---- Source Form Modal ----
function SourceFormModal({ open, onClose, researchId }) {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: '', url: '', type: 'Other', verified: false, publicationDate: '', researchDate: new Date().toISOString().slice(0, 10), notes: '',
  });

  const handleSave = async () => {
    if (!form.name) return;
    await db.sources.add({ ...form, researchId, verified: form.verified ? 1 : 0 });
    showToast('Source added');
    setForm({ name: '', url: '', type: 'Other', verified: false, publicationDate: '', researchDate: new Date().toISOString().slice(0, 10), notes: '' });
    onClose();
  };

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <Modal isOpen={open} onClose={onClose} title="Add Source"
      footer={<><button className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSave}>Save Source</button></>}>
      <div className="expert-review-notice">
        <AlertTriangle size={16} />
        Regulatory/financial claims require a verified source before they can be marked as verified.
      </div>
      <div className="form-group">
        <label className="form-label">Source Name <span className="required">*</span></label>
        <input className="form-input" value={form.name} onChange={e => set('name', e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-label">Source URL</label>
        <input className="form-input" type="url" value={form.url} onChange={e => set('url', e.target.value)} />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Source Type</label>
          <select className="form-select" value={form.type} onChange={e => set('type', e.target.value)}>
            {SOURCE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Publication Date</label>
          <input className="form-input" type="date" value={form.publicationDate} onChange={e => set('publicationDate', e.target.value)} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Notes</label>
        <textarea className="form-textarea" rows={2} value={form.notes} onChange={e => set('notes', e.target.value)} />
      </div>
      <div className="form-group">
        <label className="form-checkbox-group">
          <input type="checkbox" checked={form.verified} onChange={e => set('verified', e.target.checked)} />
          <span className="text-sm">Source Verified</span>
        </label>
        <div className="form-hint">Only check if the source has been independently verified.</div>
      </div>
    </Modal>
  );
}
