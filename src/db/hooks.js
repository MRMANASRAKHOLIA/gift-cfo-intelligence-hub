// ============================================================
// GIFT CFO Intelligence Hub — Database Hooks
// Custom React hooks for querying IndexedDB via Dexie
// ============================================================
import { useLiveQuery } from 'dexie-react-hooks';
import db from './database';

// --- Research ---
export function useResearch(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.research.toArray();
    if (filters.category) items = items.filter(i => i.category === filters.category);
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.priority) items = items.filter(i => i.priority === filters.priority);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.title || '').toLowerCase().includes(s) ||
        (i.description || '').toLowerCase().includes(s) ||
        (i.category || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.category, filters.status, filters.priority, filters.search]);
}

export function useResearchItem(id) {
  return useLiveQuery(() => id ? db.research.get(Number(id)) : null, [id]);
}

// --- Sources ---
export function useSources(researchId) {
  return useLiveQuery(
    () => researchId ? db.sources.where('researchId').equals(Number(researchId)).toArray() : db.sources.toArray(),
    [researchId]
  );
}

// --- Competitors ---
export function useCompetitors(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.competitors.toArray();
    if (filters.country) items = items.filter(i => i.country === filters.country);
    if (filters.industry) items = items.filter(i => i.industry === filters.industry);
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.name || '').toLowerCase().includes(s) ||
        (i.services || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.country, filters.industry, filters.status, filters.search]);
}

export function useCompetitorItem(id) {
  return useLiveQuery(() => id ? db.competitors.get(Number(id)) : null, [id]);
}

// --- Prospects ---
export function useProspects(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.prospects.toArray();
    if (filters.country) items = items.filter(i => i.country === filters.country);
    if (filters.segment) items = items.filter(i => i.segment === filters.segment);
    if (filters.industry) items = items.filter(i => i.industry === filters.industry);
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.name || '').toLowerCase().includes(s) ||
        (i.company || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.country, filters.segment, filters.industry, filters.status, filters.search]);
}

export function useProspectItem(id) {
  return useLiveQuery(() => id ? db.prospects.get(Number(id)) : null, [id]);
}

// --- Product Ideas ---
export function useProductIdeas(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.productIdeas.toArray();
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.name || '').toLowerCase().includes(s) ||
        (i.problem || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.status, filters.search]);
}

export function useProductIdeaItem(id) {
  return useLiveQuery(() => id ? db.productIdeas.get(Number(id)) : null, [id]);
}

// --- MVPs ---
export function useMVPs(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.mvps.toArray();
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.name || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.status, filters.search]);
}

export function useMVPItem(id) {
  return useLiveQuery(() => id ? db.mvps.get(Number(id)) : null, [id]);
}

export function useMVPFeatures(mvpId) {
  return useLiveQuery(
    () => mvpId ? db.mvpFeatures.where('mvpId').equals(Number(mvpId)).toArray() : [],
    [mvpId]
  );
}

export function useMVPFeedback(mvpId) {
  return useLiveQuery(
    () => mvpId ? db.mvpFeedback.where('mvpId').equals(Number(mvpId)).toArray() : [],
    [mvpId]
  );
}

// --- Content ---
export function useContent(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.content.toArray();
    if (filters.pillar) items = items.filter(i => i.pillar === filters.pillar);
    if (filters.format) items = items.filter(i => i.format === filters.format);
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.title || '').toLowerCase().includes(s) ||
        (i.hook || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.pillar, filters.format, filters.status, filters.search]);
}

export function useContentItem(id) {
  return useLiveQuery(() => id ? db.content.get(Number(id)) : null, [id]);
}

// --- Leads ---
export function useLeads(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.leads.toArray();
    if (filters.country) items = items.filter(i => i.country === filters.country);
    if (filters.segment) items = items.filter(i => i.segment === filters.segment);
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.source) items = items.filter(i => i.source === filters.source);
    if (filters.search) {
      const s = filters.search.toLowerCase();
      items = items.filter(i =>
        (i.name || '').toLowerCase().includes(s) ||
        (i.company || '').toLowerCase().includes(s)
      );
    }
    return items.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }, [filters.country, filters.segment, filters.status, filters.source, filters.search]);
}

export function useLeadItem(id) {
  return useLiveQuery(() => id ? db.leads.get(Number(id)) : null, [id]);
}

// --- Tasks ---
export function useTasks(filters = {}) {
  return useLiveQuery(async () => {
    let items = await db.tasks.toArray();
    if (filters.status) items = items.filter(i => i.status === filters.status);
    if (filters.relatedType) items = items.filter(i => i.relatedType === filters.relatedType);
    if (filters.relatedId) items = items.filter(i => i.relatedId === Number(filters.relatedId));
    if (filters.owner) items = items.filter(i => i.owner === filters.owner);
    return items.sort((a, b) => new Date(a.dueDate || '9999') - new Date(b.dueDate || '9999'));
  }, [filters.status, filters.relatedType, filters.relatedId, filters.owner]);
}

// --- Links (cross-module) ---
export function useLinks(type, id) {
  return useLiveQuery(async () => {
    if (!type || !id) return [];
    const numId = Number(id);
    const fromLinks = await db.links.where({ fromType: type, fromId: numId }).toArray();
    const toLinks = await db.links.where({ toType: type, toId: numId }).toArray();
    return [...fromLinks, ...toLinks];
  }, [type, id]);
}

// --- Weekly Reports ---
export function useWeeklyReports() {
  return useLiveQuery(() => db.weeklyReports.toArray());
}

export function useWeeklyReportItem(id) {
  return useLiveQuery(() => id ? db.weeklyReports.get(Number(id)) : null, [id]);
}

// --- Presentations ---
export function usePresentations() {
  return useLiveQuery(() => db.presentations.toArray());
}

export function usePresentationItem(id) {
  return useLiveQuery(() => id ? db.presentations.get(Number(id)) : null, [id]);
}

export function usePresentationSlides(presentationId) {
  return useLiveQuery(
    () => presentationId
      ? db.presentationSlides.where('presentationId').equals(Number(presentationId)).sortBy('order')
      : [],
    [presentationId]
  );
}

// --- Notifications ---
export function useNotifications() {
  return useLiveQuery(() => db.notifications.orderBy('createdAt').reverse().toArray());
}

// --- Dashboard Stats ---
export function useDashboardStats() {
  return useLiveQuery(async () => {
    const [research, competitors, prospects, products, mvps, content, leads, tasks] = await Promise.all([
      db.research.count(),
      db.competitors.count(),
      db.prospects.count(),
      db.productIdeas.count(),
      db.mvps.count(),
      db.content.count(),
      db.leads.count(),
      db.tasks.toArray(),
    ]);

    const activeTasks = tasks.filter(t => t.status !== 'Done').length;
    const overdueTasks = tasks.filter(t => {
      if (!t.dueDate || t.status === 'Done') return false;
      return new Date(t.dueDate) < new Date();
    }).length;

    return {
      research,
      competitors,
      prospects,
      products,
      mvps,
      content,
      leads,
      activeTasks,
      overdueTasks,
    };
  });
}

// --- Global search helper ---
export async function searchAllModules(query) {
  if (!query || query.length < 2) return {};
  const q = query.toLowerCase();
  const searchField = (item, fields) =>
    fields.some(f => (item[f] || '').toLowerCase().includes(q));

  const [research, competitors, prospects, products, mvps, content, leads] = await Promise.all([
    db.research.toArray(),
    db.competitors.toArray(),
    db.prospects.toArray(),
    db.productIdeas.toArray(),
    db.mvps.toArray(),
    db.content.toArray(),
    db.leads.toArray(),
  ]);

  return {
    research: research.filter(i => searchField(i, ['title', 'description', 'category', 'keyFindings'])),
    competitors: competitors.filter(i => searchField(i, ['name', 'services', 'industry', 'country'])),
    prospects: prospects.filter(i => searchField(i, ['name', 'company', 'country', 'segment'])),
    products: products.filter(i => searchField(i, ['name', 'problem', 'targetUser'])),
    mvps: mvps.filter(i => searchField(i, ['name', 'problem', 'technology'])),
    content: content.filter(i => searchField(i, ['title', 'hook', 'pillar', 'format'])),
    leads: leads.filter(i => searchField(i, ['name', 'company', 'country', 'segment'])),
  };
}
