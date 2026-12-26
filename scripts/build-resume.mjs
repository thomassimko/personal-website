// Renders resume/resume.html from resume/template.html and the same
// role content the website uses (src/content/roles.json), so the two
// cannot drift. A role may carry shorter `resumeHighlights`; otherwise
// its site `highlights` are used. Print resume.html to PDF (Letter,
// default margins) and replace public/assets/Resume.pdf afterwards.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const roles = JSON.parse(
  readFileSync(join(root, 'src/content/roles.json'), 'utf8'),
);
const template = readFileSync(join(root, 'resume/template.html'), 'utf8');

const escapeHtml = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const renderRole = (role) => {
  const bullets = role.resumeHighlights ?? role.highlights;
  const items = bullets
    .map((bullet) => `      <li>${escapeHtml(bullet)}</li>`)
    .join('\n');
  return `  <div class="role">
    <div class="role-head"><span class="role-title">${escapeHtml(role.title)}, ${escapeHtml(role.company)}</span><span class="dates">${escapeHtml(role.dates)}</span></div>
    <div class="location">${escapeHtml(role.location)}</div>
    <ul>
${items}
    </ul>
  </div>`;
};

const html = template.replace('{{ROLES}}', roles.map(renderRole).join('\n\n'));
writeFileSync(join(root, 'resume/resume.html'), html);
console.log('Wrote resume/resume.html from src/content/roles.json');
