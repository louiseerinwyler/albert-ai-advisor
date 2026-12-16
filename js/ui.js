// Albert: AI Academic Advisor (demo)
// Sidebar, chat rendering, and page wiring.

function renderSidebar() {
  let html = `<div class="progress-item"><div class="progress-name"><span>Overall</span><span class="progress-pct">90/120 cr</span></div><div class="progress-bar"><div class="progress-fill" style="width:75%;background:#0021a5"></div></div></div>`;
  Object.entries(REQUIREMENTS).forEach(([name, r]) => {
    const color = r.pct >= 100 ? '#2d7a2d' : r.pct >= 60 ? '#0021a5' : '#e65100';
    html += `<div class="progress-item"><div class="progress-name"><span>${name}</span><span class="progress-pct">${r.pct}%</span></div><div class="progress-bar"><div class="progress-fill" style="width:${r.pct}%;background:${color}"></div></div></div>`;
  });
  document.getElementById('progress-bars').innerHTML = html;

  let tags = '';
  STUDENT.in_progress.forEach(c => { tags += `<span class="course-tag ip">⏳ ${c}</span>`; });
  tags += `<span class="course-tag need still-needed">Still needed: ISM3254, ISM3255, ISM4220, ISM4330</span>`;
  document.getElementById('course-tags').innerHTML = tags;

  const qs = ["What do I still need to graduate?","How close am I to the AI certificate?","When can I realistically graduate?","Build me a plan for Spring 2027","Should I do the BSBA/MS combined program?","What IS electives should I take?"];
  const box = document.getElementById('quick-questions');
  qs.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'quick-btn';
    btn.textContent = '💬 ' + q;
    btn.addEventListener('click', () => askQuestion(q));
    box.appendChild(btn);
  });
}

function inline(s) {
  return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
}
function parseContent(raw) {
  let note = '';
  raw = raw.replace(/<advisor-note>([\s\S]*?)<\/advisor-note>/g, function (_, n) { note = n.replace(/^[^\w\[]*/, '').trim(); return ''; });
  const esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  const lines = esc(raw).split('\n');
  let html = '', i = 0, m;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    if (line.charAt(0) === '|') {
      const rows = [];
      while (i < lines.length && lines[i].trim().charAt(0) === '|') { rows.push(lines[i].trim()); i++; }
      const cells = rows
        .filter(function (r) { return !/^\|[\s:|-]+\|?$/.test(r); })
        .map(function (r) { return r.replace(/^\||\|$/g, '').split('|').map(function (x) { return x.trim(); }); });
      html += '<div class="msg-table-wrap"><table class="msg-table">' + cells.map(function (r, idx) {
        return '<tr>' + r.map(function (x) { return idx === 0 ? '<th>' + inline(x) + '</th>' : '<td>' + inline(x) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</table></div>';
      continue;
    }
    if ((m = line.match(/^(\d+)\.\s+(.*)$/))) { html += '<div class="list-item"><span class="list-num">' + m[1] + '</span><span>' + inline(m[2]) + '</span></div>'; i++; continue; }
    if ((m = line.match(/^[-•]\s+(.*)$/))) { html += '<div class="list-item"><span class="list-dot">•</span><span>' + inline(m[1]) + '</span></div>'; i++; continue; }
    if ((m = line.match(/^#{1,3}\s+(.*)$/))) { html += '<div class="msg-h">' + inline(m[1]) + '</div>'; i++; continue; }
    html += '<p>' + inline(line) + '</p>'; i++;
  }
  if (note) html += '<div class="advisor-note"><span class="advisor-icon">📋</span><div><strong>Advisor note</strong>' + inline(esc(note)) + '</div></div>';
  return html;
}

function addMessage(role, content, toolCalls) {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  let html = `<div class="msg-avatar">${role === 'user' ? 'ST' : 'AI'}</div><div>`;
  if (toolCalls?.length) toolCalls.forEach(tc => { html += `<div class="tool-call">Checking: ${tc.name}(${Object.values(tc.input || {}).join(', ')})</div>`; });
  html += `<div class="msg-bubble">${parseContent(content)}</div></div>`;
  div.innerHTML = html;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('messages');
  const div = document.createElement('div');
  div.className = 'msg assistant'; div.id = 'typing-indicator';
  div.innerHTML = `<div class="msg-avatar">AI</div><div class="msg-bubble"><div class="typing"><span></span><span></span><span></span></div></div>`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}
function removeTyping() { document.getElementById('typing-indicator')?.remove(); }

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const msg = input.value.trim();
  if (!msg || isLoading) return;
  input.value = ''; input.style.height = 'auto';
  isLoading = true; document.getElementById('send-btn').disabled = true;
  addMessage('user', msg); showTyping();
  try {
    const { text, toolCalls } = await callAgent(msg);
    removeTyping(); addMessage('assistant', text || "No response. Please try again.", toolCalls);
  } catch (err) { removeTyping(); addMessage('assistant', `Error: ${err.message}`); }
  isLoading = false; document.getElementById('send-btn').disabled = false;
}

function askQuestion(q) { document.getElementById('chat-input').value = q; sendMessage(); }
document.getElementById('chat-input').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
document.getElementById('chat-input').addEventListener('input', function() { this.style.height = 'auto'; this.style.height = Math.min(this.scrollHeight, 100) + 'px'; });

function activateKey() {
  const val = document.getElementById('key-input').value.trim();
  if (!val.startsWith('sk-ant-')) { alert('Key should start with sk-ant-'); return; }
  ANTHROPIC_API_KEY = val; DEMO_MODE = false;
  document.getElementById('key-bar').style.display = 'none';
  addMessage('assistant', '✅ Live mode on. Ask me anything about the sample student.');
}

document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('key-btn').addEventListener('click', activateKey);

document.getElementById('key-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') activateKey();
});

renderSidebar();
addMessage('assistant', [
  "**Hi, I'm Albert.** This is a demo of an AI academic advisor for UF students.",
  "",
  "- The student shown is a **sample profile**, not a real record",
  "- Course details are illustrative, not official UF catalog data",
  "- Tap a suggested question on the left to watch Albert check requirements, search courses and build a plan",
  "",
  "Have your own Anthropic API key? Paste it above to ask anything in live mode.",
  "",
  "<advisor-note>Every recommendation Albert makes is meant to be confirmed by a human academic advisor.</advisor-note>"
].join("\n"));
