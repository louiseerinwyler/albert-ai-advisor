// Albert: AI Academic Advisor (demo)
// Degree audit panel, conversation rendering, and page wiring.

const $ = function (s, c) { return (c || document).querySelector(s); };
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SUGGESTED = [
  "What do I still need to graduate?",
  "How close am I to the AI certificate?",
  "When can I realistically graduate?",
  "Build me a plan for Spring 2027",
  "Should I do the BSBA/MS combined program?",
  "What IS electives should I take?"
];
const ASK_FROM_AUDIT = {
  "IS Major Requirements": "What do I still need to graduate?",
  "AI Certificate": "How close am I to the AI certificate?"
};
const asked = new Set();

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function tidy(s) { return s.replace(' + ', ' and ').replace(/ & /g, ' and '); }
function inline(s) {
  return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
}

/* ---------- Degree audit ---------- */
function renderAudit() {
  const total = STUDENT.credits_needed, done = STUDENT.credits_completed, prog = 12;
  const bar = $('#credit-bar');
  bar.innerHTML = '<div class="seg seg--done"></div><div class="seg seg--prog"></div>';
  const widths = [done / total * 100, prog / total * 100];
  const segs = bar.querySelectorAll('.seg');
  function fill() { segs[0].style.width = widths[0] + '%'; segs[1].style.width = widths[1] + '%'; }
  if (reduceMotion) fill(); else requestAnimationFrame(function () { requestAnimationFrame(fill); });

  const list = $('#reqs');
  Object.keys(REQUIREMENTS).forEach(function (name, idx) {
    const r = REQUIREMENTS[name];
    const li = document.createElement('li');
    li.className = 'req' + (r.pct >= 100 ? ' is-done' : '');
    const id = 'req-' + idx;
    let body = '';
    if (r.completed.length) body += '<b>Done</b>' + r.completed.join(', ');
    if (r.in_progress.length) body += '<b>In progress this term</b>' + r.in_progress.join(', ');
    if (r.remaining.length) body += '<b>Still needed</b><span class="need">' + r.remaining.map(function (x) { return esc(tidy(x)); }).join('<br>') + '</span>';
    li.innerHTML =
      '<button class="req__head" type="button" aria-expanded="false" aria-controls="' + id + '">' +
      '<span class="req__mark" aria-hidden="true"></span>' +
      '<span class="req__name">' + esc(name) + '</span>' +
      '<span class="req__pct">' + (r.pct >= 100 ? 'Complete' : r.pct + '%') + '</span></button>' +
      '<div class="req__body" id="' + id + '"><div class="req__in"><div class="req__list">' + body + '</div></div></div>';
    const q = ASK_FROM_AUDIT[name];
    if (q) {
      const ask = document.createElement('button');
      ask.type = 'button'; ask.className = 'linkbtn req__ask'; ask.textContent = 'Ask Albert about this';
      ask.addEventListener('click', function () { closeAuditOnMobile(); askQuestion(q); });
      $('.req__in', li).appendChild(ask);
    }
    const head = $('.req__head', li);
    head.addEventListener('click', function () {
      const open = !li.classList.contains('open');
      li.classList.toggle('open', open);
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    list.appendChild(li);
  });

  const needed = $('#needed');
  Object.keys(REQUIREMENTS).forEach(function (name) {
    REQUIREMENTS[name].remaining.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = tidy(item);
      needed.appendChild(li);
    });
  });
  $('#taking').innerHTML = STUDENT.in_progress.map(function (c) { return '<span>' + c + '</span>'; }).join('');
}

function closeAuditOnMobile() {
  const a = $('#audit');
  if (a.classList.contains('is-open')) toggleAudit(false);
}
function toggleAudit(force) {
  const a = $('#audit'), b = $('#audit-toggle');
  const open = typeof force === 'boolean' ? force : !a.classList.contains('is-open');
  a.classList.toggle('is-open', open);
  b.setAttribute('aria-expanded', open ? 'true' : 'false');
}

/* ---------- Message rendering ---------- */
function parseContent(raw) {
  let note = '';
  raw = raw.replace(/<advisor-note>([\s\S]*?)<\/advisor-note>/g, function (_, n) { note = n.replace(/^[^\w\[]*/, '').trim(); return ''; });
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
        return '<tr>' + r.map(function (x) {
          if (idx === 0) return '<th>' + inline(x) + '</th>';
          return '<td>' + (x === 'Done' ? '<span class="ok">Done</span>' : x === '**Needed**' ? '<span class="need-cell">Needed</span>' : inline(x)) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</table></div>';
      continue;
    }
    if ((m = line.match(/^(\d+)\.\s+(.*)$/))) { html += '<div class="list-item"><span class="list-num">' + m[1] + '</span><span>' + inline(m[2]) + '</span></div>'; i++; continue; }
    if ((m = line.match(/^[-•]\s+(.*)$/))) { html += '<div class="list-item"><span class="list-dot">&bull;</span><span>' + inline(m[1]) + '</span></div>'; i++; continue; }
    if ((m = line.match(/^#{1,3}\s+(.*)$/))) { html += '<div class="msg-h">' + inline(m[1]) + '</div>'; i++; continue; }
    html += '<p>' + inline(line) + '</p>'; i++;
  }
  return { html: html, note: note };
}

function describeTool(tc) {
  const inp = tc.input || {};
  let r;
  try { r = executeTool(tc.name, inp); } catch (e) { r = null; }
  if (tc.name === 'check_degree_requirements') {
    const area = !inp.area || inp.area === 'all' ? 'all requirement areas' : inp.area;
    const s = r && r.summary;
    return { label: 'Checked your degree audit', detail: area + (s ? ': ' + s.credits_completed + ' of ' + s.credits_needed + ' credits done, ' + s.credits_in_progress + ' in progress' : '') };
  }
  if (tc.name === 'search_courses') {
    const codes = r && r.courses ? r.courses.map(function (c) { return c.code; }) : [];
    return { label: 'Searched the course list', detail: (inp.requirement || inp.topic || 'courses') + (codes.length ? ': found ' + codes.join(', ') : ': no matches') };
  }
  if (tc.name === 'build_schedule_plan') {
    const p = r && r.plan && r.plan[0];
    return { label: 'Built a schedule plan', detail: p ? p.semester + ', ' + p.credits + ' credits' : 'Semester-by-semester plan' };
  }
  if (tc.name === 'check_program_fit') {
    return { label: 'Checked program fit', detail: r && r.program ? r.program + ': ' + r.fit_score + ' fit' : (inp.program_name || 'program') };
  }
  return { label: tc.name, detail: '' };
}

function addMessage(role, content, toolCalls, kind) {
  const box = $('#messages');
  const turn = document.createElement('div');
  turn.className = 'turn turn--' + (role === 'user' ? 'user' : 'albert') + (kind === 'error' ? ' turn--error' : '') + ' enter';
  if (role === 'user') {
    turn.innerHTML = '<div class="who">You</div><div class="q">' + esc(content) + '</div>';
  } else {
    const parsed = parseContent(content);
    let html = '<div class="who">Albert</div>';
    if (toolCalls && toolCalls.length) {
      html += '<details class="trace"><summary>How Albert checked this (' + toolCalls.length + (toolCalls.length === 1 ? ' step' : ' steps') + ')</summary><ol>' +
        toolCalls.map(function (tc) { const d = describeTool(tc); return '<li><b>' + esc(d.label) + '</b><span>' + esc(d.detail) + '</span></li>'; }).join('') + '</ol></details>';
    }
    html += '<div class="answer">' + parsed.html;
    if (parsed.note) {
      const welcome = kind === 'welcome';
      html += '<div class="advisor-note"><div class="lab">' + (welcome ? 'Please note' : 'Confirm with your advisor') + '</div><p>' + inline(esc(parsed.note)) + '</p>' +
        (welcome ? '' : '<label><input type="checkbox"> I have confirmed this with an advisor</label>') + '</div>';
    }
    html += '</div>';
    turn.innerHTML = html;
    const cb = turn.querySelector('.advisor-note input');
    if (cb) cb.addEventListener('change', function () { cb.closest('.advisor-note').classList.toggle('is-done', cb.checked); });
  }
  box.appendChild(turn);
  if (role === 'user') box.scrollTop = box.scrollHeight;
  else box.scrollTop = Math.max(0, turn.offsetTop - 24);
  return turn;
}

function showTyping() {
  const box = $('#messages');
  const t = document.createElement('div');
  t.className = 'turn turn--albert'; t.id = 'typing-indicator';
  t.innerHTML = '<div class="who">Albert</div><div class="answer"><span class="typing"><i></i><i></i><i></i>&nbsp;Checking the audit</span></div>';
  box.appendChild(t);
  box.scrollTop = box.scrollHeight;
}
function removeTyping() { const t = $('#typing-indicator'); if (t) t.remove(); }

/* ---------- Suggested questions ---------- */
function renderChips() {
  const box = $('#chips');
  box.innerHTML = '';
  SUGGESTED.forEach(function (q) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip' + (asked.has(q) ? ' asked' : ''); b.textContent = q;
    b.disabled = isLoading;
    b.addEventListener('click', function () { askQuestion(q); });
    box.appendChild(b);
  });
}

/* ---------- Sending ---------- */
async function sendMessage() {
  const input = $('#chat-input');
  const msg = input.value.trim();
  if (!msg || isLoading) return;
  input.value = ''; input.style.height = 'auto';
  asked.add(msg);
  isLoading = true; $('#send-btn').disabled = true; renderChips();
  addMessage('user', msg); showTyping();
  try {
    const out = await callAgent(msg);
    removeTyping(); addMessage('assistant', out.text || 'No response. Please try again.', out.toolCalls);
  } catch (err) {
    removeTyping();
    addMessage('assistant', 'Something went wrong: ' + err.message + '\nCheck your internet connection and your API key, then ask again.', [], 'error');
  }
  isLoading = false; $('#send-btn').disabled = false; renderChips();
  input.focus();
}
function askQuestion(q) { $('#chat-input').value = q; sendMessage(); }

/* ---------- Live mode ---------- */
function setMode() {
  const pill = $('#mode-pill'), btn = $('#live-btn');
  pill.textContent = DEMO_MODE ? 'Demo mode' : 'Live mode';
  pill.classList.toggle('is-live', !DEMO_MODE);
  btn.textContent = DEMO_MODE ? 'Use your own key' : 'Back to demo mode';
  btn.setAttribute('aria-expanded', 'false');
}
function toggleKeyPop(force) {
  const pop = $('#key-pop'), btn = $('#live-btn');
  const open = typeof force === 'boolean' ? force : pop.hidden;
  pop.hidden = !open;
  if (DEMO_MODE) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  if (open) $('#key-input').focus();
}
function activateKey() {
  const val = $('#key-input').value.trim(), err = $('#key-err');
  if (!val.startsWith('sk-ant-')) {
    err.hidden = false; err.textContent = 'That does not look like an Anthropic API key. Keys start with "sk-ant-". Copy the full key from your Anthropic console and try again.';
    return;
  }
  err.hidden = true;
  ANTHROPIC_API_KEY = val; DEMO_MODE = false; conversationHistory = [];
  $('#key-input').value = '';
  toggleKeyPop(false); setMode();
  addMessage('assistant', 'Live mode is on. Ask me anything about the sample student.');
}
function backToDemo() {
  ANTHROPIC_API_KEY = ''; DEMO_MODE = true; conversationHistory = [];
  setMode();
  addMessage('assistant', 'You are back in demo mode. Pick one of the suggested questions.');
}

/* ---------- Wiring ---------- */
$('#send-btn').addEventListener('click', sendMessage);
$('#chat-input').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } });
$('#chat-input').addEventListener('input', function () { this.style.height = 'auto'; this.style.height = Math.min(this.scrollHeight, 120) + 'px'; });
$('#live-btn').addEventListener('click', function () { if (DEMO_MODE) toggleKeyPop(); else backToDemo(); });
$('#key-btn').addEventListener('click', activateKey);
$('#key-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') activateKey(); if (e.key === 'Escape') toggleKeyPop(false); });
$('#audit-toggle').addEventListener('click', function () { toggleAudit(); });

renderAudit();
renderChips();
setMode();
addMessage('assistant', [
  "**Hi, I'm Albert.** I'm a demo of an AI academic advisor for UF students.",
  "",
  "- The student in the degree audit is a **sample profile**, not a real record",
  "- Course details are illustrative, not official UF catalog data",
  "- Pick a question below to watch me check the audit, search courses, and build a plan",
  "",
  "<advisor-note>Every recommendation I make is meant to be confirmed by a human academic advisor.</advisor-note>"
].join("\n"), [], 'welcome');
$('#messages').scrollTop = 0;
