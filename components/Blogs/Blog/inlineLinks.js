// Convert simple Markdown links to text/anchor parts without interpreting HTML.
export function inlineLinks(text = "") {
  const parts = [];
  let start = 0;
  for (const match of text.matchAll(/\[([^\]\n]+)\]\(([^()\s]+)\)/g)) {
    const [token, label, href] = match;
    let url;
    try { url = new URL(href); } catch { continue; }
    const web = /^https?:\/\//i.test(href) && !url.username && !url.password;
    const email = /^mailto:[^@?]+@[^@?]+(?:\?.*)?$/i.test(href) && !/%0[ad]/i.test(href);
    if (!web && !email) continue;
    if (match.index > start) parts.push(text.slice(start, match.index));
    parts.push({label, href});
    start = match.index + token.length;
  }
  if (start < text.length) parts.push(text.slice(start));
  return parts;
}
