// ============================================================
// GIFT CFO Intelligence Hub — Constants & Enums
// ============================================================

export const ROLES = ['Admin', 'Researcher', 'Editor', 'Viewer'];

export const RESEARCH_CATEGORIES = [
  'GIFT City', 'IFSC', 'IFSCA', 'FinTech', 'Banking',
  'Capital Markets', 'Fund Management', 'Insurance', 'Investment',
  'NRI', 'Global Business', 'Compliance', 'Technology',
  'Market Opportunity', 'Other'
];

export const RESEARCH_STATUSES = ['Draft', 'In Progress', 'Review', 'Complete', 'Archived'];
export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const SOURCE_TYPES = [
  'IFSCA', 'GIFT City', 'Government', 'RBI', 'SEBI',
  'Company Website', 'News', 'Research Report', 'LinkedIn', 'Other'
];

export const COMPANY_TYPES = [
  'Consulting', 'FinTech', 'Financial Services', 'Advisory',
  'Legal', 'Accounting', 'Technology', 'Other'
];

export const COMPETITOR_STATUSES = ['Identified', 'Researching', 'Researched', 'Monitoring', 'Archived'];

export const TARGET_REGIONS = [
  'UAE', 'Saudi Arabia', 'Qatar', 'Singapore',
  'United Kingdom', 'United States', 'Europe', 'Australia', 'Other'
];

export const TARGET_SEGMENTS = [
  'NRI Entrepreneurs', 'Investors', 'Family Offices', 'FinTech Companies',
  'Startups', 'Fund Managers', 'Financial Institutions', 'Global Businesses',
  'Indian-origin Founders', 'Professional Services Firms'
];

export const PROSPECT_STATUSES = ['Identified', 'Researching', 'Qualified', 'Contacted', 'Active', 'Archived'];

export const PRODUCT_PIPELINE = [
  'Idea', 'Research', 'Validation', 'Prioritized',
  'MVP', 'Testing', 'Iteration', 'Ready', 'Archived'
];

export const PRODUCT_COMPLEXITY = ['Low', 'Medium', 'High', 'Very High'];

export const MVP_STATUSES = [
  'Planning', 'Building', 'Testing', 'Feedback',
  'Iterating', 'Ready', 'Paused'
];

export const MVP_FEATURE_STATUSES = ['Planned', 'In Progress', 'Done', 'Deferred'];

export const CONTENT_PILLARS = [
  'GIFT City Explained', 'IFSC Explained', 'FinTech', 'Global Business',
  'NRI', 'Investment Education', 'Regulatory Updates', 'Market Intelligence',
  'Founder Stories', 'Expert Interviews', 'GIFT CFO Insights'
];

export const CONTENT_TYPES = [
  'LinkedIn Post', 'Carousel', 'Short Video', 'Long-form Article',
  'Newsletter', 'Report', 'Podcast', 'Interview', 'Webinar', 'Infographic'
];

export const CONTENT_PIPELINE = [
  'Idea', 'Research', 'Draft', 'Review', 'Approved', 'Published', 'Analytics'
];

export const LEAD_PIPELINE = [
  'Research', 'Qualified', 'Contacted', 'Response',
  'Meeting', 'Proposal', 'Converted', 'Not Relevant', 'Follow-up'
];

export const LEAD_SOURCES = [
  'Website', 'LinkedIn', 'Research', 'Event', 'Referral',
  'Content', 'MVP', 'Direct Outreach', 'Other'
];

export const TASK_STATUSES = ['Todo', 'In Progress', 'Blocked', 'Done'];

export const MODULE_TYPES = [
  'research', 'competitor', 'prospect', 'productIdea',
  'mvp', 'content', 'lead', 'task', 'report', 'presentation'
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: '/' },
  { id: 'research', label: 'Company Research', icon: 'Search', path: '/research' },
  { id: 'competitors', label: 'Competitor Research', icon: 'Users', path: '/competitors' },
  { id: 'global', label: 'Global / NRI Research', icon: 'Globe', path: '/global' },
  { id: 'products', label: 'Product Ideas', icon: 'Lightbulb', path: '/products' },
  { id: 'mvps', label: 'MVP Lab', icon: 'Rocket', path: '/mvps' },
  { id: 'content', label: 'Content Studio', icon: 'PenTool', path: '/content' },
  { id: 'leads', label: 'Leads / CRM', icon: 'UserPlus', path: '/leads' },
  { id: 'reports', label: 'Weekly Reports', icon: 'BarChart3', path: '/reports' },
  { id: 'presentation', label: 'Final Presentation', icon: 'Presentation', path: '/presentation' },
];

export const PRESENTATION_SLIDES = [
  'Objective', 'Business Understanding', 'Market / Ecosystem',
  'Customer Segments', 'Key Problems', 'Competitor Insights',
  'Global / NRI Opportunities', 'Product Opportunities', 'MVP Built',
  'Testing & Feedback', 'Content / Growth Activity',
  'Leads & Business Development', 'Results', 'Learnings', 'Next 90 Days'
];

export const AI_PROMPTS = [
  { id: 'summarize', label: 'Summarize Research', description: 'Summarize key findings from research items' },
  { id: 'findings', label: 'Extract Key Findings', description: 'Extract actionable findings from research' },
  { id: 'questions', label: 'Generate Research Questions', description: 'Suggest research questions for a topic' },
  { id: 'product-ideas', label: 'Suggest Product Ideas', description: 'Generate product ideas from research data' },
  { id: 'content-ideas', label: 'Convert to Content Ideas', description: 'Turn research into content concepts' },
  { id: 'competitor-summary', label: 'Summarize Competitor', description: 'Summarize competitor intelligence' },
  { id: 'classify', label: 'Classify Prospects', description: 'Help classify and prioritize prospects' },
  { id: 'weekly-report', label: 'Draft Weekly Report', description: 'Generate a weekly report draft' },
  { id: 'presentation', label: 'Create Presentation Outline', description: 'Build a presentation outline from data' },
];

export const STATUS_COLORS = {
  'Draft': 'neutral', 'In Progress': 'blue', 'Review': 'amber', 'Complete': 'green', 'Archived': 'gray',
  'Idea': 'neutral', 'Research': 'blue', 'Validation': 'purple', 'Prioritized': 'amber',
  'MVP': 'teal', 'Testing': 'orange', 'Iteration': 'indigo', 'Ready': 'green',
  'Planning': 'neutral', 'Building': 'blue', 'Feedback': 'purple', 'Iterating': 'amber', 'Paused': 'gray',
  'Approved': 'green', 'Published': 'emerald', 'Analytics': 'teal',
  'Identified': 'neutral', 'Researching': 'blue', 'Qualified': 'purple', 'Contacted': 'amber',
  'Response': 'teal', 'Meeting': 'indigo', 'Proposal': 'orange', 'Converted': 'green',
  'Not Relevant': 'gray', 'Follow-up': 'amber',
  'Todo': 'neutral', 'Blocked': 'red', 'Done': 'green',
  'Low': 'neutral', 'Medium': 'blue', 'High': 'amber', 'Critical': 'red',
  'Active': 'green', 'Monitoring': 'blue', 'Planned': 'neutral', 'Deferred': 'gray',
  'Very High': 'red',
};

export const QUICK_ADD_OPTIONS = [
  { id: 'research', label: 'Research', icon: 'Search', module: 'research' },
  { id: 'competitor', label: 'Competitor', icon: 'Users', module: 'competitors' },
  { id: 'prospect', label: 'Prospect', icon: 'Globe', module: 'global' },
  { id: 'product', label: 'Product Idea', icon: 'Lightbulb', module: 'products' },
  { id: 'content', label: 'Content', icon: 'PenTool', module: 'content' },
  { id: 'lead', label: 'Lead', icon: 'UserPlus', module: 'leads' },
  { id: 'report', label: 'Report', icon: 'BarChart3', module: 'reports' },
];

export const INDUSTRIES = [
  'Financial Services', 'FinTech', 'Banking', 'Insurance',
  'Capital Markets', 'Fund Management', 'Consulting', 'Legal',
  'Accounting', 'Technology', 'Real Estate', 'Manufacturing',
  'Healthcare', 'Education', 'E-commerce', 'Other'
];

export const COUNTRIES = [
  'India', 'UAE', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Oman', 'Kuwait',
  'Singapore', 'Hong Kong', 'United Kingdom', 'United States', 'Canada',
  'Australia', 'New Zealand', 'Germany', 'France', 'Netherlands',
  'Switzerland', 'Kenya', 'Nigeria', 'South Africa', 'Other'
];
