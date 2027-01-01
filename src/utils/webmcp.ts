interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool: (tool: ModelContextTool) => void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContext;
  }
}

let registered = false;

export function registerWebMCPTools(): void {
  if (registered || typeof navigator === 'undefined') return;
  if (!('modelContext' in navigator) || typeof navigator.modelContext?.registerTool !== 'function') {
    return;
  }

  registered = true;
  const mc = navigator.modelContext;

  mc.registerTool({
    name: 'get_agency_info',
    description:
      'Get Tech By Yug agency overview, services, 1-week delivery model, lifetime support policy, leadership, and contact details.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    execute: () => ({
      name: 'Tech By Yug',
      tagline: 'Technology. Built for Business.',
      location: 'Surat, Gujarat, India (Serving India and Worldwide)',
      founder: 'Yug Patel (Founder, CEO & CTO)',
      coFounder: 'Kavi Patel (Co-Founder & CFO)',
      leadership: [
        { name: 'Yug Patel', role: 'Founder, CEO & CTO', location: 'Surat, Gujarat' },
        { name: 'Kavi Patel', role: 'Co-Founder & CFO', location: 'Bardoli, Gujarat', education: 'AIML' },
      ],
      deliveryTimeline: 'Standard client projects delivered within a week',
      support: 'Lifetime monitoring, bug fixes, content updates, and small feature changes at no monthly fee',
      services: [
        'AI & Automation',
        'Software Development',
        'Web Development',
        'Mobile Applications',
        'IT Solutions',
        'Business Automation',
      ],
      contact: {
        email: 'yugfpatel@gmail.com',
        whatsapp: '+91 92742 77177',
        website: 'https://techbyyug.com',
      },
      pages: {
        about: 'https://techbyyug.com/about',
        projects: 'https://techbyyug.com/projects',
        pricing: 'https://techbyyug.com/pricing',
        contact: 'https://techbyyug.com/#contact',
        terms: 'https://techbyyug.com/terms',
        privacy: 'https://techbyyug.com/privacy',
      },
    }),
  });

  mc.registerTool({
    name: 'get_pricing_packages',
    description:
      'Get transparent starting packages in INR for Tech By Yug websites, custom software, AI integration, and mobile apps.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    execute: () => ({
      currency: 'INR',
      packages: [
        { name: 'Starter Website Package', startingPrice: 4999, summary: 'Responsive business website, lead capture, SEO basics, lifetime support' },
        { name: 'Growth Digital System', startingPrice: 12999, summary: 'Multi-page web system or web app, workflows, integrations, analytics, lifetime support' },
        { name: 'Custom Software & AI', startingPrice: 21999, summary: 'Custom SaaS/internal software, AI agents, automation pipelines, APIs, database architecture' },
      ],
      addons: [
        { name: 'AI Integration', startingPrice: 5999 },
        { name: 'Mobile App Development', startingPrice: 19999 },
      ],
      url: 'https://techbyyug.com/pricing',
    }),
  });

  mc.registerTool({
    name: 'submit_project_inquiry',
    description:
      'Submit a project inquiry to Tech By Yug for websites, custom software, mobile apps, or AI automation.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Full name of the person inquiring' },
        email: { type: 'string', format: 'email', description: 'Contact email address' },
        service: {
          type: 'string',
          enum: [
            'AI & Automation',
            'Software Development',
            'Web Development',
            'Mobile App',
            'IT Solutions',
            'Business Automation',
            'Other',
          ],
          description: 'Requested service category',
        },
        description: { type: 'string', description: 'Project goals, scope, and timeline' },
        phone: { type: 'string', description: 'Optional phone or WhatsApp number' },
        company: { type: 'string', description: 'Optional company name' },
        budget: { type: 'string', description: 'Optional budget range' },
      },
      required: ['name', 'email', 'service', 'description'],
      additionalProperties: false,
    },
    execute: async (args) => {
      const response = await fetch('https://formspree.io/f/mljdjgng', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(args),
      });
      if (!response.ok) {
        return { success: false, error: 'Failed to submit inquiry. Please email yugfpatel@gmail.com.' };
      }
      return {
        success: true,
        message: 'Project inquiry received by Tech By Yug. We will respond shortly.',
      };
    },
  });
}
