// ============================================================
// GIFT CFO — AI Copilot Interface
// ============================================================
import React, { useState } from 'react';
import { Send, Sparkles, AlertTriangle, Database } from 'lucide-react';
import { AI_PROMPTS } from '../utils/constants';
import { useResearch, useCompetitors, useProspects, useProductIdeas, useMVPs, useContent, useLeads } from '../db/hooks';
import { truncate } from '../utils/helpers';

export default function AICopilot() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to GIFT CFO Copilot. I can help you summarize research, extract findings, generate ideas, and draft reports — all based on your stored data.\n\nSelect a prompt below or type your question.' }
  ]);
  const [input, setInput] = useState('');

  const research = useResearch({}) || [];
  const competitors = useCompetitors({}) || [];
  const prospects = useProspects({}) || [];
  const products = useProductIdeas({}) || [];
  const mvps = useMVPs({}) || [];
  const content = useContent({}) || [];
  const leads = useLeads({}) || [];

  const generateResponse = (promptId) => {
    switch (promptId) {
      case 'summarize':
        if (research.length === 0) return 'No research items in the database. Add research first to get summaries.';
        return `Research Summary (${research.length} items):\n\n${research.slice(0, 5).map(r =>
          `• ${r.title}\n  Category: ${r.category} | Status: ${r.status} | Priority: ${r.priority}\n  ${r.keyFindings ? 'Findings: ' + truncate(r.keyFindings, 150) : 'No findings recorded.'}`
        ).join('\n\n')}\n\n${research.length > 5 ? `... and ${research.length - 5} more items.` : ''}`;

      case 'findings':
        const withFindings = research.filter(r => r.keyFindings);
        if (withFindings.length === 0) return 'No research items have key findings recorded. Update your research items with findings first.';
        return `Key Findings Extracted:\n\n${withFindings.map(r => `📌 ${r.title}:\n${r.keyFindings}`).join('\n\n')}`;

      case 'questions':
        return `Suggested Research Questions based on current data:\n\n1. What are the latest IFSCA regulatory updates affecting financial services firms?\n2. How does GIFT City compare to other IFSCs globally (DIFC, AIFC, Singapore)?\n3. What are the tax implications for NRI investors in GIFT City?\n4. Which FinTech segments are underserved in the IFSC ecosystem?\n5. What compliance requirements exist for fund management in GIFT City?\n\n⚠️ These are template suggestions. Customize based on your specific research needs.`;

      case 'product-ideas':
        if (research.length === 0) return 'No research data available. Add research items to get product suggestions.';
        const opportunities = research.filter(r => r.opportunity);
        return `Product Ideas from Research:\n\n${opportunities.length > 0 ?
          opportunities.map(r => `💡 Based on "${r.title}":\n   Opportunity: ${truncate(r.opportunity, 200)}\n   Service Area: ${r.relatedService || 'Not specified'}`).join('\n\n')
          : 'No research items have business opportunities identified. Add opportunity notes to your research.'}\n\nExisting product ideas: ${products.length}`;

      case 'content-ideas':
        return `Content Ideas from Research:\n\n${research.slice(0, 5).map(r =>
          `📝 "${r.title}" → ${r.category}\n   LinkedIn Post: "Key insights about ${r.category.toLowerCase()}"\n   Article: "Understanding ${r.title.replace('DEMO — ', '')}"\n   Infographic: "${r.category} at a glance"`
        ).join('\n\n') || 'No research data to generate content ideas from.'}`;

      case 'competitor-summary':
        if (competitors.length === 0) return 'No competitors tracked. Add competitors to get summaries.';
        return `Competitor Summary (${competitors.length} tracked):\n\n${competitors.map(c =>
          `🏢 ${c.name}\n   Industry: ${c.industry} | Country: ${c.country}\n   Services: ${truncate(c.services, 100) || 'Not recorded'}\n   Strengths: ${truncate(c.strengths, 100) || 'Not recorded'}\n   Gaps: ${truncate(c.gaps, 100) || 'Not recorded'}`
        ).join('\n\n')}`;

      case 'classify':
        if (prospects.length === 0) return 'No prospects in database. Add prospects to classify them.';
        const bySegment = {};
        prospects.forEach(p => { const s = p.segment || 'Unclassified'; bySegment[s] = (bySegment[s] || 0) + 1; });
        return `Prospect Classification (${prospects.length} total):\n\n${Object.entries(bySegment).map(([seg, count]) => `${seg}: ${count}`).join('\n')}\n\nBy Country:\n${[...new Set(prospects.map(p => p.country))].map(c => `• ${c}: ${prospects.filter(p => p.country === c).length}`).join('\n')}`;

      case 'weekly-report':
        return `Weekly Report Draft:\n\n📊 Database Activity Summary:\n• Research items: ${research.length}\n• Competitors tracked: ${competitors.length}\n• Global prospects: ${prospects.length}\n• Product ideas: ${products.length}\n• MVPs: ${mvps.length}\n• Content items: ${content.length}\n• Leads: ${leads.length}\n\nFor a full formatted report, go to Weekly Reports module.`;

      case 'presentation':
        return `Presentation Outline:\n\n1. Objective — Define GIFT CFO's mission\n2. Market Overview — ${research.length} research items analyzed\n3. Customer Segments — ${[...new Set(prospects.map(p => p.segment))].length} segments identified\n4. Competitor Landscape — ${competitors.length} competitors tracked\n5. Product Opportunities — ${products.length} ideas in pipeline\n6. MVP Progress — ${mvps.length} prototypes\n7. Growth Activity — ${content.length} content items, ${leads.length} leads\n8. Next Steps\n\nFor full presentation builder, go to Final Presentation module.`;

      default:
        return 'I can help with research summaries, finding extraction, product ideas, content suggestions, competitor analysis, prospect classification, weekly reports, and presentation outlines. Select a prompt or ask a specific question.';
    }
  };

  const handlePrompt = (prompt) => {
    setMessages(prev => [...prev,
      { role: 'user', content: prompt.label },
      { role: 'assistant', content: generateResponse(prompt.id), isAI: true }
    ]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');

    // Simple keyword matching to route to appropriate generator
    const lower = userMsg.toLowerCase();
    let responseId = 'default';
    if (lower.includes('summar')) responseId = 'summarize';
    else if (lower.includes('finding')) responseId = 'findings';
    else if (lower.includes('question')) responseId = 'questions';
    else if (lower.includes('product') && lower.includes('idea')) responseId = 'product-ideas';
    else if (lower.includes('content')) responseId = 'content-ideas';
    else if (lower.includes('competitor')) responseId = 'competitor-summary';
    else if (lower.includes('prospect') || lower.includes('classif')) responseId = 'classify';
    else if (lower.includes('report') || lower.includes('weekly')) responseId = 'weekly-report';
    else if (lower.includes('presentation') || lower.includes('slide')) responseId = 'presentation';

    setMessages(prev => [...prev,
      { role: 'user', content: userMsg },
      { role: 'assistant', content: generateResponse(responseId), isAI: true }
    ]);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-header-left">
          <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={22} style={{ color: 'var(--color-accent)' }} /> GIFT CFO Copilot
          </h1>
          <p className="page-subtitle">AI-assisted analysis powered by your stored data</p>
        </div>
        <div className="page-header-actions">
          <div className="flex items-center gap-2 text-xs text-muted">
            <Database size={12} /> Using local database ({research.length + competitors.length + prospects.length + products.length + mvps.length + content.length + leads.length} items)
          </div>
        </div>
      </div>

      <div className="copilot-container" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px' }}>
        <div className="copilot-messages" style={{ minHeight: '400px', maxHeight: '500px' }}>
          {messages.map((msg, idx) => (
            <div key={idx} className={`copilot-message ${msg.role}`}>
              <div className="copilot-message-avatar">
                {msg.role === 'assistant' ? '🤖' : '👤'}
              </div>
              <div>
                <div className="copilot-message-content" style={{ whiteSpace: 'pre-wrap' }}>
                  {msg.content}
                </div>
                {msg.isAI && (
                  <div className="copilot-ai-notice">
                    <AlertTriangle size={12} /> AI-generated draft — verify before use. Requires expert review for financial/regulatory information.
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="copilot-prompts">
          {AI_PROMPTS.map(prompt => (
            <button key={prompt.id} className="copilot-prompt-btn" onClick={() => handlePrompt(prompt)}>
              {prompt.label}
            </button>
          ))}
        </div>

        <div className="copilot-input-area">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder="Ask about your research, competitors, products, or data..."
            rows={1}
          />
          <button className="btn btn-primary" onClick={handleSend}><Send size={16} /></button>
        </div>
      </div>
    </div>
  );
}
