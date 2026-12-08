import { readFileSync, writeFileSync } from 'node:fs';

const origin = 'https://ermiastadesse.dev';
const shell = readFileSync('dist/index.html', 'utf8');
const routes = {
  resume: ['Online CV | Ermias Tadesse Kifle', 'Online CV of Ermias Tadesse Kifle, independent software developer working across the web and applied AI.'],
  blog: ['Blog | Ermias Tadesse Kifle', 'Writing by Ermias Tadesse Kifle on web development and applied AI.'],
};

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`Missing metadata in build: ${pattern}`);
  return html.replace(pattern, () => replacement);
}

for (const [route, [title, description]] of Object.entries(routes)) {
  const href = `${origin}/${route}`;
  let html = replaceOnce(shell, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  for (const [attr, label, value] of [
    ['name', 'description', description],
    ['property', 'og:description', description],
    ['property', 'og:title', title],
    ['property', 'og:url', href],
  ]) {
    html = replaceOnce(html, new RegExp(`<meta ${attr}="${label}" content="[^"]*"\\s*/?>`), `<meta ${attr}="${label}" content="${value}" />`);
  }
  html = replaceOnce(html, /<link rel="canonical" href="[^"]+"\s*\/?>/, `<link rel="canonical" href="${href}" />`);
  writeFileSync(`dist/portfolio-${route}-entry.html`, html);
}
