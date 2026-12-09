// ============================================================
// GIFT CFO — Final Presentation Builder
// ============================================================
import React, { useState } from 'react';
import { Plus, GripVertical, Trash2, ChevronUp, ChevronDown, Printer } from 'lucide-react';
import { Modal } from '../components/common/Components';
import { PRESENTATION_SLIDES } from '../utils/constants';
import { useDashboardStats, useResearch, useCompetitors, useProspects, useProductIdeas, useMVPs, useContent, useLeads } from '../db/hooks';
import db from '../db/database';
import { useApp } from '../contexts/AppContext';

export default function FinalPresentation() {
  const { showToast } = useApp();
  const stats = useDashboardStats();
  const [slides, setSlides] = useState(
    PRESENTATION_SLIDES.map((title, i) => ({
      id: i + 1, title, content: '', order: i + 1, type: 'text',
    }))
  );
  const [editingSlide, setEditingSlide] = useState(null);
  const [showAddSlide, setShowAddSlide] = useState(false);
  const [newSlideTitle, setNewSlideTitle] = useState('');

  const research = useResearch({}) || [];
  const competitors = useCompetitors({}) || [];
  const prospects = useProspects({}) || [];
  const products = useProductIdeas({}) || [];
  const mvps = useMVPs({}) || [];
  const content = useContent({}) || [];
  const leads = useLeads({}) || [];

  const moveSlide = (idx, direction) => {
    const newSlides = [...slides];
    const swap = idx + direction;
    if (swap < 0 || swap >= newSlides.length) return;
    [newSlides[idx], newSlides[swap]] = [newSlides[swap], newSlides[idx]];
    setSlides(newSlides.map((s, i) => ({ ...s, order: i + 1 })));
  };

  const removeSlide = (idx) => {
    setSlides(slides.filter((_, i) => i !== idx).map((s, i) => ({ ...s, order: i + 1 })));
  };

  const addSlide = () => {
    if (!newSlideTitle) return;
    setSlides([...slides, { id: Date.now(), title: newSlideTitle, content: '', order: slides.length + 1, type: 'text' }]);
    setNewSlideTitle('');
    setShowAddSlide(false);
  };

  const updateSlideContent = (idx, content) => {
    const newSlides = [...slides];
    newSlides[idx] = { ...newSlides[idx], content };
    setSlides(newSlides);
  };

  // Auto-populate content suggestions for each slide type
  const getAutoContent = (slideTitle) => {
    switch (slideTitle) {
      case 'Objective': return 'Define the objective of this presentation. What is GIFT CFO trying to achieve?';
      case 'Business Understanding': return `Total research items: ${stats?.research || 0}\nCategories researched: ${[...new Set(research.map(r => r.category))].join(', ') || 'None yet'}`;
      case 'Market / Ecosystem': return research.filter(r => ['GIFT City','IFSC','IFSCA'].includes(r.category)).map(r => `• ${r.title}`).join('\n') || 'No market research recorded.';
      case 'Customer Segments': return prospects.length > 0 ? `Segments identified:\n${[...new Set(prospects.map(p => p.segment))].map(s => `• ${s}`).join('\n')}` : 'No segments identified yet.';
      case 'Key Problems': return products.map(p => `• ${p.name}: ${p.problem || 'No problem defined'}`).join('\n') || 'No problems identified yet.';
      case 'Competitor Insights': return competitors.map(c => `• ${c.name} (${c.country}) — ${c.industry}`).join('\n') || 'No competitors tracked.';
      case 'Global / NRI Opportunities': return prospects.map(p => `• ${p.name || p.company} (${p.country}) — ${p.segment}`).join('\n') || 'No prospects identified.';
      case 'Product Opportunities': return products.map(p => `• ${p.name} [${p.status}]`).join('\n') || 'No product ideas.';
      case 'MVP Built': return mvps.map(m => `• ${m.name} [${m.status}] — ${m.currentVersion}`).join('\n') || 'No MVPs built.';
      case 'Content / Growth Activity': return `Content items: ${content.length}\n${content.map(c => `• ${c.title} [${c.format}] — ${c.status}`).join('\n') || 'No content created.'}`;
      case 'Leads & Business Development': return `Total leads: ${leads.length}\n${leads.map(l => `• ${l.name} (${l.company}) — ${l.status}`).join('\n') || 'No leads.'}`;
      case 'Results': return 'Document actual results and outcomes. Do not fabricate metrics.';
      case 'Learnings': return 'Document key learnings from the process.';
      case 'Next 90 Days': return 'Outline the plan for the next 90 days.';
      default: return '';
    }
  };

  const handlePrint = () => { window.print(); };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left"><h1 className="page-title">Final Presentation</h1><p className="page-subtitle">Build a management presentation from your platform data</p></div>
        <div className="page-header-actions">
          <button className="btn btn-secondary" onClick={() => setShowAddSlide(true)}><Plus size={14} /> Add Slide</button>
          <button className="btn btn-primary" onClick={handlePrint}><Printer size={14} /> Export / Print</button>
        </div>
      </div>

      <div className="expert-review-notice" style={{ background: 'var(--color-blue-bg)', borderColor: 'var(--color-blue)', color: 'var(--color-blue)' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
        Slides are populated from actual platform data. Click "Auto-fill" to import data or add custom text.
      </div>

      <div style={{ maxWidth: '800px' }}>
        {slides.map((slide, idx) => (
          <div key={slide.id} className="slide-card">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingTop: '4px' }}>
                <button className="btn btn-ghost btn-sm" style={{ padding: '2px' }} onClick={() => moveSlide(idx, -1)} disabled={idx === 0}><ChevronUp size={14} /></button>
                <button className="btn btn-ghost btn-sm" style={{ padding: '2px' }} onClick={() => moveSlide(idx, 1)} disabled={idx === slides.length - 1}><ChevronDown size={14} /></button>
              </div>
              <div style={{ flex: 1 }}>
                <div className="slide-card-number">Slide {idx + 1}</div>
                <div className="slide-card-title">{slide.title}</div>
                <textarea className="form-textarea" style={{ marginTop: '12px', minHeight: '80px' }}
                  value={slide.content} onChange={e => updateSlideContent(idx, e.target.value)}
                  placeholder="Add slide content..." />
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => updateSlideContent(idx, getAutoContent(slide.title))}>Auto-fill from data</button>
                  <button className="btn btn-ghost btn-sm" style={{ color: 'var(--color-red)' }} onClick={() => removeSlide(idx)}><Trash2 size={12} /> Remove</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showAddSlide} onClose={() => setShowAddSlide(false)} title="Add Slide"
        footer={<><button className="btn btn-secondary" onClick={() => setShowAddSlide(false)}>Cancel</button><button className="btn btn-primary" onClick={addSlide}>Add</button></>}>
        <div className="form-group">
          <label className="form-label">Slide Title</label>
          <input className="form-input" value={newSlideTitle} onChange={e => setNewSlideTitle(e.target.value)} placeholder="Enter slide title" />
        </div>
        <div className="text-xs text-muted mb-4">Suggested slides:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {PRESENTATION_SLIDES.map(s => (
            <button key={s} className="btn btn-ghost btn-sm" style={{ fontSize: '11px' }} onClick={() => setNewSlideTitle(s)}>{s}</button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
