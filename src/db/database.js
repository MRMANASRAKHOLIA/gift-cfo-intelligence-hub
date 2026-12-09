// ============================================================
// GIFT CFO Intelligence Hub — Dexie Database Schema
// ============================================================
import Dexie from 'dexie';

export const db = new Dexie('GiftCFOHub');

db.version(1).stores({
  users: '++id, email, role, name',

  research: '++id, title, category, status, priority, owner, createdAt, updatedAt, isDemo',

  sources: '++id, researchId, name, url, type, verified, publicationDate',

  competitors: '++id, name, country, industry, status, createdAt, updatedAt, isDemo',

  prospects: '++id, name, company, country, segment, industry, status, createdAt, updatedAt, isDemo',

  productIdeas: '++id, name, status, owner, relatedResearchId, createdAt, updatedAt, isDemo',

  mvps: '++id, name, status, productIdeaId, owner, startDate, targetDate, createdAt, updatedAt, isDemo',

  mvpFeatures: '++id, mvpId, name, status, priority',

  mvpFeedback: '++id, mvpId, user, rating, createdAt',

  content: '++id, title, pillar, format, status, author, publishDate, createdAt, updatedAt, isDemo',

  leads: '++id, name, company, country, segment, status, source, owner, createdAt, updatedAt, isDemo',

  tasks: '++id, title, status, priority, dueDate, owner, relatedType, relatedId, createdAt, updatedAt',

  weeklyReports: '++id, title, startDate, endDate, createdAt, updatedAt',

  presentations: '++id, title, createdAt, updatedAt',

  presentationSlides: '++id, presentationId, order, title, type, createdAt',

  links: '++id, fromType, fromId, toType, toId, createdAt',

  tags: '++id, name, &name',

  notifications: '++id, message, type, read, createdAt',
});

export default db;
