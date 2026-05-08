const fs = require('fs');
const html = fs.readFileSync('C:/Users/jiaruo/Desktop/车载智能故障诊断方案.html', 'utf8');

// Extract content inside <main class="main">...</main>
const mainMatch = html.match(/<main class="main">([\s\S]*?)<\/main>/);
if (!mainMatch) { console.log('NO MAIN FOUND'); process.exit(1); }
let content = mainMatch[1];

// Remove headerlink anchors
content = content.replace(/<a class="headerlink"[^>]*>[^<]*<\/a>/g, '');

// Convert headings
content = content.replace(/<h1[^>]*>(.*?)<\/h1>/g, '# $1');
content = content.replace(/<h2[^>]*>(.*?)<\/h2>/g, '## $1');
content = content.replace(/<h3[^>]*>(.*?)<\/h3>/g, '### $1');
content = content.replace(/<h4[^>]*>(.*?)<\/h4>/g, '#### $1');

// Convert blockquotes (multi-line support)
content = content.replace(/<blockquote>\s*([\s\S]*?)\s*<\/blockquote>/g, (m, inner) => {
  // Remove <p> tags inside blockquote
  inner = inner.replace(/<\/?p>/g, '');
  return inner.split('\n').map(l => '> ' + l.trim()).filter(l => l !== '> ').join('\n');
});

// Convert code blocks with language
content = content.replace(/<pre><code class="language-(\w+)">([\s\S]*?)<\/code><\/pre>/g, (m, lang, code) => {
  code = code.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"');
  return '```' + lang + '\n' + code.trim() + '\n```';
});

// Convert code blocks without language
content = content.replace(/<pre><code>([\s\S]*?)<\/code><\/pre>/g, (m, code) => {
  code = code.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"');
  return '```\n' + code.trim() + '\n```';
});

// Convert inline code
content = content.replace(/<code>(.*?)<\/code>/g, '`$1`');

// Convert tables
content = content.replace(/<table>([\s\S]*?)<\/table>/g, (m, tbl) => {
  let rows = [];
  const trMatches = tbl.match(/<tr>([\s\S]*?)<\/tr>/g) || [];
  trMatches.forEach((tr, i) => {
    const cells = [];
    const cellMatches = tr.match(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g) || [];
    cellMatches.forEach(c => {
      let val = c.replace(/<t[hd][^>]*>/,'').replace(/<\/t[hd]>/,'').trim();
      // Remove remaining HTML tags inside cell
      val = val.replace(/<[^>]+>/g, '').trim();
      // Decode entities
      val = val.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      cells.push(val);
    });
    rows.push('| ' + cells.join(' | ') + ' |');
    if (i === 0) {
      rows.push('| ' + cells.map(() => '---').join(' | ') + ' |');
    }
  });
  return '\n' + rows.join('\n') + '\n';
});

// Convert bold/italic
content = content.replace(/<strong>(.*?)<\/strong>/g, '**$1**');
content = content.replace(/<em>(.*?)<\/em>/g, '*$1*');

// Convert links
content = content.replace(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, '[$2]($1)');

// Convert list items
content = content.replace(/<li>([\s\S]*?)<\/li>/g, '- $1');
content = content.replace(/<\/?[ou]l[^>]*>/g, '');

// Convert br
content = content.replace(/<br\s*\/?>/g, '\n');

// Convert hr
content = content.replace(/<hr\s*\/?>/g, '\n---\n');

// Convert paragraphs
content = content.replace(/<p>([\s\S]*?)<\/p>/g, '\n$1\n');

// Remove remaining HTML tags
content = content.replace(/<[^>]+>/g, '');

// Decode HTML entities
content = content.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&para;/g, '');

// Clean up excessive blank lines
content = content.replace(/\n{4,}/g, '\n\n\n');
content = content.trim();

// Add header
const header = `# 🚗 车载智能故障诊断系统技术方案 v1.2

> **适用场景**：硬件随机故障 / 硬件老化故障 / 线束过热防起火
> **版本**：v1.2 | 撰写日期：2026-03-25
> **定位**：技术选型参考 · 模型开发指南 · 量产部署手册

---

`;

const finalMd = header + content;

fs.writeFileSync('C:/Users/jiaruo/.openclaw/workspace/车载智能故障诊断方案.md', finalMd, 'utf8');
console.log('DONE, size=' + finalMd.length + ' chars, lines=' + finalMd.split('\n').length);
