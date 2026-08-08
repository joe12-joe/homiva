function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(text) {
  let s = escapeHtml(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  return s;
}

function headingLevel(hashes) {
  return Math.min(hashes.length + 1, 4);
}

export function renderMarkdown(md) {
  const lines = String(md || "").split("\n");
  let html = "";
  let listType = null;
  let listItems = [];

  function flushList() {
    if (!listType) return;
    const tag = listType === "ul" ? "ul" : "ol";
    html += "<" + tag + ">";
    listItems.forEach((item) => {
      html += "<li>" + inline(item) + "</li>";
    });
    html += "</" + tag + ">";
    listType = null;
    listItems = [];
  }

  lines.forEach((raw) => {
    const line = raw.trim();
    if (!line) {
      flushList();
      return;
    }

    let m;
    if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
      flushList();
      const h = headingLevel(m[1]);
      html += "<h" + h + ">" + inline(m[2]) + "</h" + h + ">";
      return;
    }
    if (/^---+$/.test(line)) {
      flushList();
      html += "<hr>";
      return;
    }
    if ((m = line.match(/^>\s?(.*)$/))) {
      flushList();
      html += "<blockquote>" + inline(m[1]) + "</blockquote>";
      return;
    }
    if ((m = line.match(/^[-*]\s+(.*)$/))) {
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(m[1]);
      return;
    }
    if ((m = line.match(/^\d+[.)]\s+(.*)$/))) {
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(m[1]);
      return;
    }
    flushList();
    html += "<p>" + inline(line) + "</p>";
  });

  flushList();
  return html;
}
