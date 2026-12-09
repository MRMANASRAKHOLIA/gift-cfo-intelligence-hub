// ============================================================
// GIFT CFO Intelligence Hub — Demo Seed Data
// All items clearly labelled as DEMO DATA
// ============================================================
import db from './database';

const now = new Date().toISOString();
const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString();
const twoWeeksAgo = new Date(Date.now() - 14 * 86400000).toISOString();

export async function seedDemoData() {
  const count = await db.research.count();
  if (count > 0) return; // Already seeded

  // --- Users ---
  await db.users.bulkAdd([
    { name: 'Admin User', email: 'admin@giftcfo.com', role: 'Admin', avatar: null, createdAt: now },
    { name: 'Researcher', email: 'researcher@giftcfo.com', role: 'Researcher', avatar: null, createdAt: now },
  ]);

  // --- Research ---
  await db.research.bulkAdd([
    {
      title: 'DEMO — GIFT City FinTech Ecosystem Overview',
      question: 'What is the current state of FinTech in GIFT City IFSC?',
      category: 'GIFT City',
      description: 'DEMO DATA: Overview research on the FinTech ecosystem within GIFT City International Financial Services Centre.',
      keyFindings: 'DEMO DATA: This is placeholder content for demonstration purposes. Replace with actual research findings.',
      relevance: 'Understanding the GIFT City FinTech landscape is foundational for identifying service opportunities.',
      opportunity: 'DEMO DATA: Potential to offer specialized advisory services for FinTech companies setting up in GIFT City.',
      relatedService: 'FinTech Advisory',
      status: 'In Progress',
      priority: 'High',
      owner: 'Admin User',
      keyStats: '',
      importantEntities: 'IFSCA, GIFT City, GIFT SEZ',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      title: 'DEMO — IFSCA Regulatory Framework Analysis',
      question: 'What are the key IFSCA regulations relevant to financial services firms?',
      category: 'IFSCA',
      description: 'DEMO DATA: Analysis of IFSCA regulatory framework and its implications for advisory services.',
      keyFindings: 'DEMO DATA: Placeholder findings. Replace with actual regulatory analysis.',
      relevance: 'Critical for compliance advisory services.',
      opportunity: 'DEMO DATA: Regulatory advisory and compliance services.',
      relatedService: 'Regulatory Advisory',
      status: 'Draft',
      priority: 'Critical',
      owner: 'Researcher',
      keyStats: '',
      importantEntities: 'IFSCA',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
    {
      title: 'DEMO — NRI Investment Trends 2024-25',
      question: 'What are the current NRI investment trends and how do they relate to GIFT City?',
      category: 'NRI',
      description: 'DEMO DATA: Research on NRI investment patterns and GIFT City opportunities.',
      keyFindings: 'DEMO DATA: Placeholder. Add actual findings from research.',
      relevance: 'NRI segment is a key target audience for GIFT CFO services.',
      opportunity: 'DEMO DATA: NRI advisory and investment facilitation services.',
      relatedService: 'NRI Advisory',
      status: 'Complete',
      priority: 'High',
      owner: 'Admin User',
      keyStats: '',
      importantEntities: 'RBI, FEMA',
      createdAt: twoWeeksAgo,
      updatedAt: now,
      isDemo: true,
    },
  ]);

  // --- Sources ---
  await db.sources.bulkAdd([
    {
      researchId: 1,
      name: 'DEMO — IFSCA Official Website',
      url: 'https://ifsca.gov.in',
      type: 'IFSCA',
      verified: true,
      publicationDate: '2024-01-01',
      researchDate: now,
      notes: 'DEMO: Official IFSCA portal',
    },
    {
      researchId: 1,
      name: 'DEMO — GIFT City Official Portal',
      url: 'https://giftgujarat.in',
      type: 'GIFT City',
      verified: true,
      publicationDate: '2024-01-01',
      researchDate: now,
      notes: 'DEMO: GIFT City official website',
    },
  ]);

  // --- Competitors ---
  await db.competitors.bulkAdd([
    {
      name: 'DEMO — Sample Advisory Firm A',
      website: 'https://example.com',
      country: 'India',
      city: 'Mumbai',
      industry: 'Financial Services',
      companyType: 'Consulting',
      services: 'DEMO DATA: Financial advisory, compliance consulting',
      targetAudience: 'DEMO DATA: Financial institutions, corporates',
      positioning: 'DEMO DATA: Placeholder positioning statement',
      products: '',
      digitalPresence: '',
      linkedin: '',
      contentStrategy: '',
      seoObservations: '',
      leadGenApproach: '',
      technology: '',
      strengths: 'DEMO DATA: Placeholder — add actual observations',
      gaps: 'DEMO DATA: Placeholder — add actual observations',
      opportunityNotes: '',
      lastResearched: now,
      owner: 'Admin User',
      status: 'Researching',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      name: 'DEMO — Sample FinTech Company B',
      website: 'https://example.com',
      country: 'India',
      city: 'GIFT City',
      industry: 'FinTech',
      companyType: 'FinTech',
      services: 'DEMO DATA: Digital banking platform',
      targetAudience: 'DEMO DATA: SMEs, startups',
      positioning: 'DEMO DATA: Placeholder',
      products: '',
      digitalPresence: '',
      linkedin: '',
      contentStrategy: '',
      seoObservations: '',
      leadGenApproach: '',
      technology: '',
      strengths: 'DEMO DATA: Placeholder',
      gaps: 'DEMO DATA: Placeholder',
      opportunityNotes: '',
      lastResearched: weekAgo,
      owner: 'Researcher',
      status: 'Identified',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
  ]);

  // --- Prospects ---
  await db.prospects.bulkAdd([
    {
      name: 'DEMO — John Smith',
      company: 'DEMO — UAE Investment Group',
      country: 'UAE',
      city: 'Dubai',
      industry: 'Financial Services',
      segment: 'NRI Entrepreneurs',
      website: '',
      linkedin: '',
      contactPerson: 'John Smith',
      potentialNeed: 'DEMO DATA: GIFT City entity setup and compliance advisory',
      whyRelevant: 'DEMO DATA: NRI with interest in India-based financial operations',
      giftCityConnection: 'DEMO DATA: Exploring IFSC unit setup',
      relevantService: 'Setup Advisory',
      source: 'Research',
      researchDate: now,
      status: 'Identified',
      notes: 'DEMO DATA: This is sample data for demonstration purposes.',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      name: 'DEMO — Sarah Johnson',
      company: 'DEMO — Singapore FinTech Pte Ltd',
      country: 'Singapore',
      city: 'Singapore',
      industry: 'FinTech',
      segment: 'FinTech Companies',
      website: '',
      linkedin: '',
      contactPerson: 'Sarah Johnson',
      potentialNeed: 'DEMO DATA: GIFT City expansion advisory',
      whyRelevant: 'DEMO DATA: FinTech company exploring India entry via GIFT City',
      giftCityConnection: 'DEMO DATA: Considering IFSC license',
      relevantService: 'FinTech Advisory',
      source: 'LinkedIn',
      researchDate: weekAgo,
      status: 'Researching',
      notes: 'DEMO DATA: Sample prospect for demonstration.',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
  ]);

  // --- Product Ideas ---
  await db.productIdeas.bulkAdd([
    {
      name: 'DEMO — GIFT City Opportunity Finder',
      problem: 'DEMO DATA: Businesses struggle to identify relevant opportunities in GIFT City IFSC.',
      targetUser: 'DEMO DATA: Entrepreneurs and businesses exploring GIFT City',
      painPoint: 'DEMO DATA: Fragmented information across multiple sources',
      solution: 'DEMO DATA: Centralized tool to discover and evaluate GIFT City opportunities',
      whyMatters: 'DEMO DATA: Positions GIFT CFO as a tech-enabled advisory',
      businessModel: 'DEMO DATA: Lead generation tool for advisory services',
      relatedService: 'Advisory',
      requiredData: 'DEMO DATA: IFSCA regulations, GIFT City entity data',
      technology: 'DEMO DATA: Web application, database, search',
      aiOpportunity: 'DEMO DATA: AI-powered matching and recommendations',
      mvpScope: 'DEMO DATA: Basic search and filter tool',
      complexity: 'Medium',
      status: 'Research',
      owner: 'Admin User',
      relatedResearchId: 1,
      notes: 'DEMO DATA: This is a sample product idea.',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      name: 'DEMO — NRI Investment Guide Platform',
      problem: 'DEMO DATA: NRIs lack a comprehensive guide for GIFT City investments.',
      targetUser: 'DEMO DATA: NRI investors and entrepreneurs',
      painPoint: 'DEMO DATA: Complex regulatory landscape',
      solution: 'DEMO DATA: Interactive guide with regulatory information and advisory booking',
      whyMatters: 'DEMO DATA: Captures NRI segment for advisory services',
      businessModel: 'DEMO DATA: Lead generation and content marketing',
      relatedService: 'NRI Advisory',
      requiredData: 'DEMO DATA: RBI, FEMA, IFSCA regulations',
      technology: 'DEMO DATA: Web platform',
      aiOpportunity: 'DEMO DATA: Personalized recommendations',
      mvpScope: 'DEMO DATA: Static guide with contact form',
      complexity: 'Low',
      status: 'Idea',
      owner: 'Researcher',
      relatedResearchId: 3,
      notes: 'DEMO DATA: Sample product idea.',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
  ]);

  // --- MVPs ---
  await db.mvps.bulkAdd([
    {
      name: 'DEMO — GIFT City Opportunity Finder MVP',
      problem: 'DEMO DATA: Information fragmentation in GIFT City ecosystem',
      targetUser: 'DEMO DATA: Entrepreneurs exploring GIFT City',
      productIdeaId: 1,
      objective: 'DEMO DATA: Build a searchable database of GIFT City opportunities',
      userFlow: 'DEMO DATA: Landing → Search → Results → Detail → Contact',
      features: 'DEMO DATA: Search, filter, categories, detail view',
      mvpFeatures: 'DEMO DATA: Basic search and category browsing',
      futureFeatures: 'DEMO DATA: AI recommendations, comparisons, bookmarks',
      technology: 'DEMO DATA: React, Node.js',
      aiComponents: 'DEMO DATA: None in MVP phase',
      dataSources: 'DEMO DATA: IFSCA website, GIFT City portal',
      currentVersion: 'v0.1',
      status: 'Planning',
      owner: 'Admin User',
      startDate: now,
      targetDate: new Date(Date.now() + 30 * 86400000).toISOString(),
      testingStatus: 'Not started',
      userFeedback: '',
      knownIssues: '',
      nextImprovements: '',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
  ]);

  // --- MVP Features ---
  await db.mvpFeatures.bulkAdd([
    { mvpId: 1, name: 'DEMO — Search functionality', status: 'Planned', priority: 'High', notes: '' },
    { mvpId: 1, name: 'DEMO — Category filter', status: 'Planned', priority: 'High', notes: '' },
    { mvpId: 1, name: 'DEMO — Detail page', status: 'Planned', priority: 'Medium', notes: '' },
    { mvpId: 1, name: 'DEMO — Contact form', status: 'Planned', priority: 'Medium', notes: '' },
  ]);

  // --- Content ---
  await db.content.bulkAdd([
    {
      title: 'DEMO — What is GIFT City? A Complete Guide',
      hook: 'DEMO DATA: Everything you need to know about India\'s first IFSC',
      audience: 'DEMO DATA: Business professionals, entrepreneurs, NRIs',
      pillar: 'GIFT City Explained',
      format: 'Long-form Article',
      researchSource: 'DEMO — GIFT City FinTech Ecosystem Overview',
      draft: 'DEMO DATA: Draft content placeholder. Replace with actual content.',
      cta: 'DEMO DATA: Book a consultation',
      relatedService: 'Advisory',
      author: 'Admin User',
      reviewer: '',
      publishDate: '',
      status: 'Idea',
      publishedUrl: '',
      metrics: '',
      notes: 'DEMO DATA: Sample content item.',
      expertReviewRequired: true,
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      title: 'DEMO — 5 Reasons NRIs Should Explore GIFT City',
      hook: 'DEMO DATA: GIFT City offers unique advantages for NRI investors',
      audience: 'DEMO DATA: NRIs, diaspora investors',
      pillar: 'NRI',
      format: 'LinkedIn Post',
      researchSource: 'DEMO — NRI Investment Trends 2024-25',
      draft: '',
      cta: 'DEMO DATA: Learn more',
      relatedService: 'NRI Advisory',
      author: 'Researcher',
      reviewer: 'Admin User',
      publishDate: '',
      status: 'Research',
      publishedUrl: '',
      metrics: '',
      notes: 'DEMO DATA: Sample content.',
      expertReviewRequired: false,
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
  ]);

  // --- Leads ---
  await db.leads.bulkAdd([
    {
      name: 'DEMO — Rajesh Patel',
      company: 'DEMO — Patel Enterprises LLC',
      country: 'UAE',
      industry: 'Financial Services',
      segment: 'NRI Entrepreneurs',
      email: 'demo@example.com',
      phone: '',
      linkedin: '',
      website: '',
      source: 'Research',
      potentialNeed: 'DEMO DATA: GIFT City entity setup advisory',
      relevantService: 'Setup Advisory',
      status: 'Research',
      owner: 'Admin User',
      lastContact: '',
      nextAction: 'DEMO DATA: Initial outreach',
      notes: 'DEMO DATA: Sample lead for demonstration. Not a real contact.',
      createdAt: weekAgo,
      updatedAt: now,
      isDemo: true,
    },
    {
      name: 'DEMO — Maria Chen',
      company: 'DEMO — Chen Capital Pte Ltd',
      country: 'Singapore',
      industry: 'Fund Management',
      segment: 'Fund Managers',
      email: 'demo2@example.com',
      phone: '',
      linkedin: '',
      website: '',
      source: 'LinkedIn',
      potentialNeed: 'DEMO DATA: IFSC fund management setup',
      relevantService: 'Fund Advisory',
      status: 'Qualified',
      owner: 'Researcher',
      lastContact: weekAgo,
      nextAction: 'DEMO DATA: Send information package',
      notes: 'DEMO DATA: Sample lead. Not a real contact.',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
      isDemo: true,
    },
  ]);

  // --- Tasks ---
  await db.tasks.bulkAdd([
    {
      title: 'DEMO — Complete IFSCA regulatory research',
      status: 'In Progress',
      priority: 'High',
      dueDate: new Date(Date.now() + 3 * 86400000).toISOString(),
      owner: 'Admin User',
      relatedType: 'research',
      relatedId: 2,
      notes: 'DEMO DATA: Sample task',
      createdAt: weekAgo,
      updatedAt: now,
    },
    {
      title: 'DEMO — Draft GIFT City guide article',
      status: 'Todo',
      priority: 'Medium',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString(),
      owner: 'Researcher',
      relatedType: 'content',
      relatedId: 1,
      notes: 'DEMO DATA: Sample task',
      createdAt: now,
      updatedAt: now,
    },
    {
      title: 'DEMO — Research competitor pricing models',
      status: 'Todo',
      priority: 'Medium',
      dueDate: new Date(Date.now() - 1 * 86400000).toISOString(),
      owner: 'Admin User',
      relatedType: 'competitor',
      relatedId: 1,
      notes: 'DEMO DATA: Overdue sample task',
      createdAt: twoWeeksAgo,
      updatedAt: weekAgo,
    },
  ]);

  // --- Cross-module links ---
  await db.links.bulkAdd([
    { fromType: 'research', fromId: 1, toType: 'productIdea', toId: 1, createdAt: now },
    { fromType: 'productIdea', fromId: 1, toType: 'mvp', toId: 1, createdAt: now },
    { fromType: 'research', fromId: 3, toType: 'content', toId: 2, createdAt: now },
    { fromType: 'research', fromId: 1, toType: 'content', toId: 1, createdAt: now },
  ]);

  // --- Notifications ---
  await db.notifications.bulkAdd([
    { message: 'Demo workspace loaded with sample data', type: 'info', read: false, createdAt: now },
    { message: 'DEMO: 1 overdue task needs attention', type: 'warning', read: false, createdAt: now },
  ]);

  console.log('✅ GIFT CFO Demo data seeded successfully');
}

export async function clearAllData() {
  await Promise.all([
    db.users.clear(),
    db.research.clear(),
    db.sources.clear(),
    db.competitors.clear(),
    db.prospects.clear(),
    db.productIdeas.clear(),
    db.mvps.clear(),
    db.mvpFeatures.clear(),
    db.mvpFeedback.clear(),
    db.content.clear(),
    db.leads.clear(),
    db.tasks.clear(),
    db.weeklyReports.clear(),
    db.presentations.clear(),
    db.presentationSlides.clear(),
    db.links.clear(),
    db.tags.clear(),
    db.notifications.clear(),
  ]);
  console.log('🗑️ All data cleared');
}

export async function isDemoActive() {
  const demoCount = await db.research.where('isDemo').equals(1).count();
  return demoCount > 0;
}
