/* Content back office — GitHub contents API, no dependencies. */
const CRED_KEY = 'lm-admin-cred';
const NOTES_KEY = 'lm-admin-notes';

const $ = (id) => document.getElementById(id);
const defaults = { owner: 'chamsaldinjoy-crypto', repo: 'lingua-mundi', branch: 'main', token: '' };
let cred = Object.assign({}, defaults, JSON.parse(localStorage.getItem(CRED_KEY) || '{}'));
let contentSha = null;

 $('a-owner').value = cred.owner;
 $('a-repo').value = cred.repo;
 $('a-branch').value = cred.branch;
 $('a-token').value = cred.token;

function status(id, message, kind) {
  const el = $(id);
  el.textContent = message;
  el.className = 'status' + (kind ? ' ' + kind : '');
}

function utf8ToBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

function base64ToUtf8(base64) {
  const binary = atob(base64.replace(/\s/g, ''));
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function apiHeaders() {
  return {
    'Accept': 'application/vnd.github+json',
    'Authorization': 'Bearer ' + cred.token,
    'X-GitHub-Api-Version': '2022-11-28'
  };
}

async function connect() {
  cred = {
    owner: $('a-owner').value.trim(),
    repo: $('a-repo').value.trim(),
    branch: $('a-branch').value.trim() || 'main',
    token: $('a-token').value.trim()
  };
  if (!cred.owner || !cred.repo || !cred.token) {
    status('login-status', '请填好用户名、仓库名和令牌。', 'err');
    return;
  }
  status('login-status', '正在读取 content.json…');
  try {
    const url = `https://api.github.com/repos/${cred.owner}/${cred.repo}/contents/content.json?ref=${encodeURIComponent(cred.branch)}`;
    const response = await fetch(url, { headers: apiHeaders() });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' ' + (await response.text()).slice(0, 160));
    const data = await response.json();
    contentSha = data.sha;
    const parsed = JSON.parse(base64ToUtf8(data.content));
    localStorage.setItem(CRED_KEY, JSON.stringify(cred));
    renderFields(parsed);
    $('login-card').hidden = true;
    $('app').hidden = false;
    status('login-status', '');
  } catch (error) {
    status('login-status', '连接失败：' + error.message, 'err');
  }
}

function makeField(labelText, value, multiline) {
  const wrap = document.createElement('div');
  const tag = document.createElement('span');
  tag.className = 'lang-tag';
  tag.textContent = labelText;
  const input = document.createElement(multiline ? 'textarea' : 'input');
  if (!multiline) input.type = 'text';
  input.value = value == null ? '' : String(value);
  wrap.append(tag, input);
  return wrap;
}

function renderFields(data) {
  const container = $('fields');
  container.textContent = '';
  const groups = new Map();
  Object.entries(data).forEach(([key, value]) => {
    const group = key.split('.')[0];
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push([key, value]);
  });

  groups.forEach((items, groupName) => {
    const section = document.createElement('section');
    section.className = 'group';
    const heading = document.createElement('h2');
    heading.className = 'group__title';
    heading.textContent = groupName;
    section.appendChild(heading);

    items.forEach(([key, value]) => {
      const row = document.createElement('div');
      row.className = 'row';
      row.dataset.key = key;
      const label = document.createElement('div');
      label.className = 'row__key';
      label.textContent = key;
      row.appendChild(label);

      if (value && typeof value === 'object' && !Array.isArray(value)) {
        const enField = makeField('English', value.en, true);
        enField.dataset.langCell = 'en';
        const zhField = makeField('中文', value.zh, true);
        zhField.dataset.langCell = 'zh';
        row.append(enField, zhField);
      } else {
        const single = makeField('Value', value, false);
        single.style.gridColumn = '2 / -1';
        row.appendChild(single);
      }
      section.appendChild(row);
    });
    container.appendChild(section);
  });
}

async function save() {
  status('save-status', '正在保存…');
  const next = {};
  document.querySelectorAll('#fields .row').forEach((row) => {
    const en = row.querySelector('[data-lang-cell="en"] textarea');
    const zh = row.querySelector('[data-lang-cell="zh"] textarea');
    if (en && zh) next[row.dataset.key] = { en: en.value, zh: zh.value };
    else {
      const input = row.querySelector('input');
      next[row.dataset.key] = input ? input.value : '';
    }
  });

  const body = {
    message: 'Update site content — Lingua Mundi',
    content: utf8ToBase64(JSON.stringify(next, null, 2) + '\n'),
    branch: cred.branch
  };
  if (contentSha) body.sha = contentSha;

  try {
    const url = `https://api.github.com/repos/${cred.owner}/${cred.repo}/contents/content.json`;
    const response = await fetch(url, {
      method: 'PUT',
      headers: { ...apiHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error('HTTP ' + response.status + ' ' + (await response.text()).slice(0, 160));
    const data = await response.json();
    contentSha = data.content.sha;
    status('save-status', '已发布，约 1 分钟后刷新网站即可看到新版。', 'ok');
  } catch (error) {
    status('save-status', '保存失败：' + error.message, 'err');
  }
}

function loadNotes() {
  try { return JSON.parse(localStorage.getItem(NOTES_KEY) || '[]'); }
  catch (error) { return []; }
}

function renderNotes() {
  const list = $('notes');
  list.textContent = '';
  const notes = loadNotes();
  if (!notes.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = '还没有记录。';
    list.appendChild(empty);
    return;
  }
  notes.forEach((note, index) => {
    const item = document.createElement('article');
    item.className = 'note';
    const main = document.createElement('div');
    const meta = document.createElement('div');
    meta.className = 'note__meta';
    meta.textContent = [note.name, note.email, note.time].filter(Boolean).join(' · ');
    const body = document.createElement('p');
    body.className = 'note__body';
    body.textContent = note.note || '';
    main.append(meta, body);
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn btn--danger btn--small';
    del.textContent = '删除';
    del.addEventListener('click', () => {
      if (!window.confirm('删除这条记录？')) return;
      const all = loadNotes();
      all.splice(index, 1);
      localStorage.setItem(NOTES_KEY, JSON.stringify(all));
      renderNotes();
    });
    item.append(main, del);
    list.appendChild(item);
  });
}

function exportNotes() {
  const blob = new Blob([JSON.stringify(loadNotes(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'lingua-mundi-inquiries.json';
  link.click();
  URL.revokeObjectURL(url);
}

$('connect-btn').addEventListener('click', connect);
$('save-btn').addEventListener('click', save);
$('export-btn').addEventListener('click', exportNotes);

$('note-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const notes = loadNotes();
  notes.unshift({
    name: $('n-name').value.trim(),
    email: $('n-email').value.trim(),
    note: $('n-note').value.trim(),
    time: new Date().toISOString()
  });
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  $('note-form').reset();
  renderNotes();
});

document.querySelectorAll('[data-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach((b) => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    $('pane-content').hidden = button.dataset.tab !== 'content';
    $('pane-inbox').hidden = button.dataset.tab !== 'inbox';
  });
});

renderNotes();
