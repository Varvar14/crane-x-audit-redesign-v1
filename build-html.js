const fs = require("fs");

const md = fs.readFileSync(
  "C:/Users/Galaxy/Desktop/Gemini project/Сайт Crane-X-v2/docs/CRANE-X-AUDIT-REDESIGN-V1.md",
  "utf8"
);

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inline(t) {
  t = esc(t);
  t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/`([^`]+)`/g, "<code>$1</code>");
  t = t.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" rel="noopener" target="_blank">$1</a>'
  );
  return t;
}

const lines = md.split(/\r?\n/);
const html = [];
let i = 0;
let inTable = false;
let inCode = false;
let codeLang = "";
let codeBuf = [];
let inUl = false;
let inOl = false;

function closeLists() {
  if (inUl) {
    html.push("</ul>");
    inUl = false;
  }
  if (inOl) {
    html.push("</ol>");
    inOl = false;
  }
}
function closeTable() {
  if (inTable) {
    html.push("</tbody></table></div>");
    inTable = false;
  }
}

while (i < lines.length) {
  const line = lines[i];
  if (line.startsWith("```")) {
    closeLists();
    closeTable();
    if (!inCode) {
      inCode = true;
      codeLang = line.slice(3).trim();
      codeBuf = [];
    } else {
      html.push(
        '<pre><code class="lang-' +
          esc(codeLang) +
          '">' +
          esc(codeBuf.join("\n")) +
          "</code></pre>"
      );
      inCode = false;
      codeBuf = [];
      codeLang = "";
    }
    i++;
    continue;
  }
  if (inCode) {
    codeBuf.push(line);
    i++;
    continue;
  }

  if (line.startsWith("|") && line.includes("|")) {
    closeLists();
    const cells = line
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.every((c) => /^[-: ]+$/.test(c))) {
      i++;
      continue;
    }
    if (!inTable) {
      html.push(
        '<div class="table-wrap"><table><thead><tr>' +
          cells.map((c) => "<th>" + inline(c) + "</th>").join("") +
          "</tr></thead><tbody>"
      );
      inTable = true;
      i++;
      continue;
    }
    html.push(
      "<tr>" + cells.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>"
    );
    i++;
    continue;
  } else {
    closeTable();
  }

  if (/^\s*[-*] /.test(line)) {
    closeTable();
    if (!inUl) {
      closeLists();
      html.push("<ul>");
      inUl = true;
    }
    html.push("<li>" + inline(line.replace(/^\s*[-*] /, "")) + "</li>");
    i++;
    continue;
  }
  if (/^\s*\d+\. /.test(line)) {
    closeTable();
    if (!inOl) {
      closeLists();
      html.push("<ol>");
      inOl = true;
    }
    html.push("<li>" + inline(line.replace(/^\s*\d+\. /, "")) + "</li>");
    i++;
    continue;
  }

  closeLists();

  if (line.startsWith("# ")) {
    html.push("<h1>" + inline(line.slice(2)) + "</h1>");
    i++;
    continue;
  }
  if (line.startsWith("## ")) {
    const t = line.slice(3);
    const id = t
      .toLowerCase()
      .replace(/[^\wа-яё0-9]+/gi, "-")
      .replace(/^-|-$/g, "");
    html.push('<h2 id="' + id + '">' + inline(t) + "</h2>");
    i++;
    continue;
  }
  if (line.startsWith("### ")) {
    html.push("<h3>" + inline(line.slice(4)) + "</h3>");
    i++;
    continue;
  }
  if (/^---+$/.test(line.trim())) {
    html.push("<hr/>");
    i++;
    continue;
  }
  if (!line.trim()) {
    html.push("");
    i++;
    continue;
  }
  html.push("<p>" + inline(line) + "</p>");
  i++;
}
closeLists();
closeTable();

let body = html.join("\n");
body = body.replace(/^<h1>[\s\S]*?<\/h1>\s*/, "");

const page = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Crane-X: полный аудит + спецификация редизайна v1</title>
<meta name="description" content="Аудит и спецификация редизайна IKSCRANE / Crane-X v1 со splash MP4"/>
<meta name="robots" content="index,follow"/>
<style>
:root{--ink:#15202b;--soft:#3a4654;--brand:#e57a00;--paper:#f3f5f7;--line:#d5dde6;--white:#fff;--max:920px}
*{box-sizing:border-box}
body{margin:0;font:17px/1.55 "Segoe UI",system-ui,sans-serif;color:var(--ink);background:linear-gradient(180deg,#eef1f4,#f3f5f7);padding:0 0 4rem}
.top{background:#15202b;color:#fff;padding:1.25rem 1.25rem 1.5rem}
.top .brand{font:700 0.75rem/1 Oswald,Arial Narrow,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--brand);margin:0 0 .5rem}
.top h1{font:600 1.55rem/1.2 Oswald,Arial Narrow,sans-serif;margin:0 auto .5rem;letter-spacing:.02em;max-width:var(--max)}
.top p{margin:0 auto;max-width:var(--max);opacity:.85;font-size:.95rem}
.wrap{max-width:var(--max);margin:0 auto;padding:1.5rem 1.25rem}
h2{font:600 1.35rem/1.25 Oswald,Arial Narrow,sans-serif;margin:2.2rem 0 .85rem;letter-spacing:.02em;border-bottom:2px solid var(--brand);padding-bottom:.35rem}
h3{font:600 1.1rem/1.3 Oswald,Arial Narrow,sans-serif;margin:1.5rem 0 .55rem}
p{margin:.55rem 0}
a{color:#b85f00}
code{font:0.88em/1.4 ui-monospace,Consolas,monospace;background:#e8ecf0;padding:.1em .35em;border-radius:3px}
pre{background:#15202b;color:#e8ecf0;padding:1rem 1.1rem;overflow:auto;border-radius:4px;font-size:.85rem}
pre code{background:transparent;color:inherit;padding:0}
.table-wrap{overflow:auto;margin:1rem 0;border:1px solid var(--line);border-radius:4px;background:var(--white)}
table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{border-bottom:1px solid var(--line);padding:.55rem .65rem;text-align:left;vertical-align:top}
th{background:#e8ecf0;font-weight:700;white-space:nowrap}
tr:last-child td{border-bottom:0}
ul,ol{margin:.4rem 0 .8rem;padding-left:1.25rem}
li{margin:.25rem 0}
hr{border:0;border-top:1px solid var(--line);margin:1.75rem 0}
.meta{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem auto 0;max-width:var(--max)}
.chip{background:rgba(229,122,0,.15);color:#ffc27a;border:1px solid rgba(229,122,0,.35);padding:.25rem .55rem;border-radius:3px;font-size:.78rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.footer{max-width:var(--max);margin:2rem auto 0;padding:0 1.25rem;color:var(--soft);font-size:.85rem}
</style>
</head>
<body>
<header class="top">
  <div class="brand">IKSCRANE · Crane-X</div>
  <h1>Полный аудит + спецификация редизайна v1</h1>
  <p>Рабочая копия Сайт Crane-X-v2 · splash MP4 4,5 с · приоритет: вау на входе + конверсия в КП</p>
  <div class="meta"><span class="chip">v1.1</span><span class="chip">2026-12-14</span><span class="chip">public share</span></div>
</header>
<main class="wrap">
${body}
</main>
<p class="footer">Документ для владельца IKSCRANE/ПСГ и вёрстки в Cursor. Исходник Сайт Crane-X не изменялся.</p>
</body>
</html>`;

const out1 =
  "C:/Users/Galaxy/Desktop/Gemini project/crane-x-audit-publish/index.html";
const out2 =
  "C:/Users/Galaxy/Desktop/Gemini project/Сайт Crane-X-v2/docs/CRANE-X-AUDIT-REDESIGN-V1.html";
fs.writeFileSync(out1, page);
fs.writeFileSync(out2, page);
console.log("wrote", out1, fs.statSync(out1).size);
console.log("wrote", out2, fs.statSync(out2).size);
