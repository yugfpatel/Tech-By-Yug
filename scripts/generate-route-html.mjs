import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_URL = 'https://techbyyug.com';
const templatePath = path.join(DIST_DIR, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

const homeBody = `
  <main>
    <header>
      <nav aria-label="Primary">
        <a href="/">Tech By Yug</a>
        <a href="/#services">Services</a>
        <a href="/projects">Projects</a>
        <a href="/pricing">Pricing</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
        <a href="/#contact">Start a Project</a>
      </nav>
    </header>
    <section id="home">
      <h1>Technology. Built for Business.</h1>
      <p>Tech By Yug is a technology agency based in Surat, Gujarat, India. We build websites, custom software, mobile applications, and AI automation for businesses, delivered within a week and backed by lifetime support.</p>
    </section>
    <section id="services">
      <h2>What We Build</h2>
      <ul>
        <li><strong>AI &amp; Automation</strong>: AI-powered assistants, agents, and automated workflows that reduce repetitive business work.</li>
        <li><strong>Software Development</strong>: Custom web applications, dashboards, SaaS platforms, APIs, and business software.</li>
        <li><strong>Web Development</strong>: Business websites, e-commerce platforms, and modern web experiences.</li>
        <li><strong>Mobile Applications</strong>: Cross-platform and native mobile applications designed around real user requirements.</li>
        <li><strong>IT Solutions</strong>: Databases, integrations, cloud infrastructure, deployment, and technical systems.</li>
        <li><strong>Business Automation</strong>: Connect tools, automate workflows, and turn manual processes into efficient digital systems.</li>
      </ul>
    </section>
    <section id="projects">
      <h2>Featured Work: APIS AI</h2>
      <p>An AI-powered technology platform combining intelligent business automation, connected data, IoT, blockchain integrity, APIs, payments, and analytics.</p>
      <a href="/projects">View Case Study</a>
    </section>
    <section id="contact">
      <h2>Contact Tech By Yug</h2>
      <p>Location: Surat, Gujarat, India (Serving India and Worldwide)</p>
      <p>Email: <a href="mailto:yugfpatel@gmail.com">yugfpatel@gmail.com</a> | WhatsApp: +91 92742 77177</p>
    </section>
    <footer>
      <nav aria-label="Footer">
        <a href="/about">About</a>
        <a href="/projects">Projects</a>
        <a href="/pricing">Pricing</a>
        <a href="/contact">Contact</a>
        <a href="/terms">Terms &amp; Conditions</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/data-protection">Data Protection Policy</a>
        <a href="/cookies">Cookie Policy</a>
      </nav>
    </footer>
  </main>
`;

const routes = [
  {
    route: 'projects',
    title: 'Projects & Case Studies | APIS AI | Tech By Yug',
    description:
      'Explore real work by Tech By Yug in Surat, Gujarat, including APIS AI, an AI-powered business automation and connected operations platform.',
    body: `
      <main>
        <h1>Projects &amp; Case Studies — Tech By Yug</h1>
        <article>
          <h2>APIS AI (Flagship Project)</h2>
          <p>An AI-powered technology platform combining intelligent business automation, connected data, IoT, blockchain integrity, APIs, database systems, payments, and analytics.</p>
        </article>
      </main>
    `,
  },
  {
    route: 'pricing',
    title: 'Pricing | Websites, Software & AI Automation Under ₹25,000 | Tech By Yug',
    description:
      'Transparent starting packages in INR from ₹4,999 to ₹21,999+ for websites, custom software, AI automation, and mobile apps, with lifetime support included.',
    body: `
      <main>
        <h1>Simple Pricing. Serious Technology.</h1>
        <p>Transparent starting packages in INR with lifetime support included (monitoring, bug fixes, content updates, and small feature changes at no monthly fee).</p>
        <ul>
          <li><strong>Starter Website Package — ₹4,999</strong>: Business website, mobile optimization, SEO basics, and lifetime support.</li>
          <li><strong>Growth Digital System — ₹12,999</strong>: Multi-page web system or web app, integrations, workflows, and lifetime support.</li>
          <li><strong>Custom Software &amp; AI — ₹21,999+</strong>: Custom SaaS, AI agents, automation pipelines, APIs, and database architecture.</li>
        </ul>
      </main>
    `,
  },
  {
    route: 'about',
    title: 'About Tech By Yug | AI Automation and Software Agency in Surat',
    description:
      'Tech By Yug is a Surat-based technology agency led by Founder, CEO & CTO Yug Patel and Co-Founder & CFO Kavi Patel, delivering websites, software, and AI automation within a week with lifetime support.',
    body: `
      <main>
        <h1>About Tech By Yug</h1>
        <p>Tech By Yug is a technology agency in Surat, Gujarat, India, led by Founder, CEO &amp; CTO Yug Patel and Co-Founder &amp; CFO Kavi Patel (based in Bardoli, Gujarat, studying AIML). With dedicated Technology, Execution, and Finance departments, we deliver websites, custom software, and AI automation within a week, backed by lifetime support.</p>
      </main>
    `,
  },
  {
    route: 'contact',
    title: 'Contact Tech By Yug | Start a Project',
    description:
      'Contact Tech By Yug in Surat, Gujarat for websites, custom software, mobile apps, and AI automation. Email yugfpatel@gmail.com or message +91 92742 77177.',
    body: `
      <main>
        <h1>Contact Tech By Yug</h1>
        <p>Start a project with Tech By Yug. Email <a href="mailto:yugfpatel@gmail.com">yugfpatel@gmail.com</a> or WhatsApp +91 92742 77177.</p>
      </main>
    `,
  },
  {
    route: 'privacy',
    title: 'Privacy Policy | Tech By Yug',
    description:
      'Learn how Tech By Yug collects, uses, and protects your personal information in accordance with DPDP compliance.',
    body: `<main><h1>Privacy Policy — Tech By Yug</h1><p>Tech By Yug collects and processes personal information in accordance with the Digital Personal Data Protection (DPDP) Act. Contact: yugfpatel@gmail.com.</p></main>`,
  },
  {
    route: 'terms',
    title: 'Terms & Conditions | Tech By Yug',
    description:
      'Read the Terms & Conditions governing the use of the Tech By Yug website and technology services.',
    body: `<main><h1>Terms &amp; Conditions — Tech By Yug</h1><p>Terms and conditions governing the use of the Tech By Yug website and technology services.</p></main>`,
  },
  {
    route: 'cookies',
    title: 'Cookie Policy | Tech By Yug',
    description:
      'Understand how Tech By Yug uses essential and optional analytics cookies and how you can manage your preferences.',
    body: `<main><h1>Cookie Policy — Tech By Yug</h1><p>Details on essential and optional analytics cookies used on Tech By Yug.</p></main>`,
  },
  {
    route: 'data-protection',
    title: 'Data Protection Policy | Tech By Yug',
    description:
      'Details on how Tech By Yug safeguards personal data and complies with the Digital Personal Data Protection (DPDP) Act.',
    body: `<main><h1>Data Protection Policy — Tech By Yug</h1><p>Tech By Yug safeguards personal data in accordance with the Digital Personal Data Protection (DPDP) Act of India. Grievance Officer: Yug Patel (yugfpatel@gmail.com).</p></main>`,
  },
];

function escapeHtmlAttr(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function injectCrawlerFallback(html, bodyHtml) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml.trim()}</div>`
  );
}

// Update dist/index.html with semantic homepage content for non-JS AI crawlers
fs.writeFileSync(templatePath, injectCrawlerFallback(template, homeBody), 'utf8');

for (const { route, title, description, body } of routes) {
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
  html = injectCrawlerFallback(html, body);

  const outDir = path.join(DIST_DIR, route);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated static route HTML for ${routes.length} routes + homepage.`);
