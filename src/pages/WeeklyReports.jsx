// ============================================================
// GIFT CFO — Weekly Reports Module
// ============================================================
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Calendar, Download, Printer } from 'lucide-react';
import { StatusBadge, EmptyState, Modal } from '../components/common/Components';
import { useResearch, useCompetitors, useProspects, useProductIdeas, useMVPs, useContent, useLeads, useTasks } from '../db/hooks';
import db from '../db/database';
import { formatDate, getCurrentWeekRange, getPreviousWeekRange, getMonthToDateRange, filterByDateRange } from '../utils/helpers';
import { useApp } from '../contexts/AppContext';

export default function WeeklyReports() {
  const { showToast } = useApp();
  const [dateRange, setDateRange] = useState('this-week');

  const ranges = {
    'this-week': getCurrentWeekRange(),
    'prev-week': getPreviousWeekRange(),
    'mtd': getMonthToDateRange(),
  };
  const range = ranges[dateRange];

  const allResearch = useResearch({}) || [];
  const allCompetitors = useCompetitors({}) || [];
  const allProspects = useProspects({}) || [];
  const allProducts = useProductIdeas({}) || [];
  const allMVPs = useMVPs({}) || [];
  const allContent = useContent({}) || [];
  const allLeads = useLeads({}) || [];
  const allTasks = useTasks({}) || [];

  const rangeResearch = filterByDateRange(allResearch, 'updatedAt', range.start, range.end);
  const rangeCompetitors = filterByDateRange(allCompetitors, 'updatedAt', range.start, range.end);
  const rangeProspects = filterByDateRange(allProspects, 'updatedAt', range.start, range.end);
  const rangeProducts = filterByDateRange(allProducts, 'updatedAt', range.start, range.end);
  const rangeMVPs = filterByDateRange(allMVPs, 'updatedAt', range.start, range.end);
  const rangeContent = filterByDateRange(allContent, 'updatedAt', range.start, range.end);
  const rangeLeads = filterByDateRange(allLeads, 'updatedAt', range.start, range.end);
  const completedTasks = filterByDateRange(allTasks.filter(t => t.status === 'Done'), 'updatedAt', range.start, range.end);

  const handlePrint = () => { window.print(); };

  const sections = [
    { title: '1. Executive Summary', content: `Period: ${formatDate(range.start)} — ${formatDate(range.end)}\n\nResearch items updated: ${rangeResearch.length}\nCompetitors tracked: ${rangeCompetitors.length}\nProspects identified: ${rangeProspects.length}\nProduct ideas progressed: ${rangeProducts.length}\nMVPs in progress: ${rangeMVPs.length}\nContent items: ${rangeContent.length}\nLeads: ${rangeLeads.length}\nTasks completed: ${completedTasks.length}` },
    { title: '2. Research Completed', items: rangeResearch, nameField: 'title', render: i => `${i.title} [${i.category}] — ${i.status}` },
    { title: '3. Market/Regulatory Updates', content: rangeResearch.filter(r => ['IFSCA','Compliance','GIFT City'].includes(r.category)).map(r => `• ${r.title}`).join('\n') || 'No data recorded.' },
    { title: '4. Competitor Findings', items: rangeCompetitors, render: i => `${i.name} [${i.country}] — ${i.status}` },
    { title: '5. Global/NRI Opportunities', items: rangeProspects, render: i => `${i.name || i.company} [${i.country}] — ${i.segment}` },
    { title: '6. Product Ideas', items: rangeProducts, render: i => `${i.name} — ${i.status}` },
    { title: '7. MVP Progress', items: rangeMVPs, render: i => `${i.name} [${i.currentVersion}] — ${i.status}` },
    { title: '8. Content Created', items: rangeContent, render: i => `${i.title} [${i.format}] — ${i.status}` },
    { title: '9. Content Performance', content: 'No data recorded.' },
    { title: '10. Leads Generated', items: rangeLeads, render: i => `${i.name} [${i.company}] — ${i.status}` },
    { title: '11. Meetings', content: 'No data recorded.' },
    { title: '12. Problems/Blockers', content: allTasks.filter(t => t.status === 'Blocked').map(t => `• ${t.title}`).join('\n') || 'No blockers recorded.' },
    { title: '13. Key Learnings', content: 'No data recorded.' },
    { title: '14. Next Week Priorities', content: allTasks.filter(t => t.status === 'Todo').slice(0, 5).map(t => `• ${t.title}`).join('\n') || 'No priorities set.' },
  ];

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left"><h1 className="page-title">Weekly Reports</h1><p className="page-subtitle">Auto-generated business intelligence report</p></div>
        <div className="page-header-actions">
          <select className="form-select" value={dateRange} onChange={e => setDateRange(e.target.value)} style={{ width: 'auto' }}>
            <option value="this-week">This Week</option>
            <option value="prev-week">Previous Week</option>
            <option value="mtd">Month to Date</option>
          </select>
          <button className="btn btn-secondary" onClick={handlePrint}><Printer size={14} /> Print / PDF</button>
        </div>
      </div>

      <div className="card" style={{ padding: '40px', maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>GIFT CFO — Weekly Intelligence Report</h2>
          <p className="text-sm text-muted">{formatDate(range.start)} — {formatDate(range.end)}</p>
          <div className="demo-badge" style={{ marginTop: '8px' }}>Report generated from actual database activity</div>
        </div>

        {sections.map((section, idx) => (
          <div key={idx} className="report-section">
            <div className="report-section-title">{section.title}</div>
            {section.content && (
              <div style={{ whiteSpace: 'pre-wrap', fontSize: '0.875rem', lineHeight: 1.6 }}>
                {section.content}
              </div>
            )}
            {section.items && (
              section.items.length === 0
                ? <div className="report-empty">No data recorded.</div>
                : <ul style={{ paddingLeft: '20px', fontSize: '0.875rem', lineHeight: 1.8 }}>
                    {section.items.map((item, i) => <li key={i}>{section.render(item)}</li>)}
                  </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
