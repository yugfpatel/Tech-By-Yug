import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://techbyyug.com';
const templatePath = path.join(DIST_DIR, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const routes = [
  {
    route: 'projects',
    title: 'Projects & Case Studies | APIS AI | Tech By Yug',
    description:
      'Explore real work by Tech By Yug in Surat, Gujarat, including APIS AI, an AI-powered business automation and connected operations platform.',
  },
  {
    route: 'pricing',
    title: 'Pricing | Websites, Software & AI Automation Under ₹25,000 | Tech By Yug',
    description:
      'Transparent starting packages in INR from ₹4,999 to ₹21,999+ for websites, custom software, AI automation, and mobile apps, with lifetime support included.',
  },
  {
    route: 'about',
    title: 'About Tech By Yug | AI Automation and Software Agency in Surat',
    description:
      'Tech By Yug is a Surat-based technology agency led by Founder, CEO and CTO Yug Patel, delivering websites, software, and AI automation within a week with lifetime support.',
  },
  {
    route: 'privacy',
    title: 'Privacy Policy | Tech By Yug',
    description:
      'Learn how Tech By Yug collects, uses, and protects your personal information in accordance with DPDP compliance.',
  },
  {
    route: 'terms',
    title: 'Terms & Conditions | Tech By Yug',
    description:
      'Read the Terms & Conditions governing the use of the Tech By Yug website and technology services.',
  },
  {
    route: 'cookies',
    title: 'Cookie Policy | Tech By Yug',
    description:
      'Understand how Tech By Yug uses essential and optional analytics cookies and how you can manage your preferences.',
  },
  {
    route: 'data-protection',
    title: 'Data Protection Policy | Tech By Yug',
    description:
      'Details on how Tech By Yug safeguards personal data and complies with the Digital Personal Data Protection (DPDP) Act.',
  },
];

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

for (const { route, title, description } of routes) {
  const url = `${BASE_URL}/${route}`;
  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);

  let html = template;
  html = html.replace(/<title>.*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  const outDir = path.join(DIST_DIR, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated static route HTML for ${routes.length} routes.`);
