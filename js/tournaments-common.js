/* Shared helpers for tournaments section (static site) */
const DATA_URL = (() => {
  // works from /, /tournaments/, /players/, /admin/
  const base = location.pathname.includes('/tournaments/') || location.pathname.includes('/players/') || location.pathname.includes('/admin/')
    ? '../public/data-tournaments.json'
    : 'public/data-tournaments.json';
  return base;
})();

const WORKFLOW_FILE = 'update-tournaments.yml';
let REPO_OWNER = 'Mishanya76';
let REPO_NAME = 'beach-tennis-site';

// Локальный тест: читает .env через local-server.js (только на localhost)
async function loadLocalEnv(){
  if (!['localhost','127.0.0.1','::1','[::1]'].includes(location.hostname)) return null;
  try {
    const res = await fetch('/__local-env?_=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch(e) { return null; }
}
function applyLocalEnv(cfg){
  if (!cfg) return;
  if (cfg.repoOwner) REPO_OWNER = cfg.repoOwner;
  if (cfg.repoName) REPO_NAME = cfg.repoName;
}

function $(sel, ctx = document) { return ctx.querySelector(sel); }
function $$(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }
function esc(s) {
  return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function fmtDate(d) {
  if (!d) return '—';
  const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return esc(d);
  return `${m[3]}.${m[2]}.${m[1]}`;
}
function fmtDateRange(a,b){ return a&&b ? `${fmtDate(a)} — ${fmtDate(b)}` : (fmtDate(a||b)); }
function typeLabel(t){ return ({single:'Одиночный',doubles:'Парный',mixed:'Микст'}[t]||t||'—'); }
function statusLabel(s){ return ({draft:'Черновик',published:'Опубликован',ongoing:'Идёт',finished:'Завершён'}[s]||s||'—'); }
function genderLabel(g){ return g==='M'?'М':g==='F'?'Ж':'—'; }
function playerName(p){ return p ? `${p.lastName} ${p.firstName}`.trim() : '—'; }
function playerLabel(p){ return p ? `${playerName(p)}${p.telegram ? ' ('+esc(p.telegram)+')' : ''}` : '—'; }
function normalizeTelegram(t){
  if(!t) return '';
  t=String(t).trim();
  if(!t) return '';
  t=t.replace(/^https?:\/\/t\.me\//i,'').replace(/^@/,'');
  return t ? '@'+t : '';
}
function telegramLink(handle){
  if(!handle) return '—';
  const h = handle.replace(/^@/,'');
  return `<a class="t-link" href="https://t.me/${esc(h)}" target="_blank" rel="noopener">${esc('@'+h)}</a>`;
}
function uid(prefix='id'){ return prefix+'_'+Math.random().toString(36).slice(2,10); }

async function loadData(){
  const res = await fetch(DATA_URL + '?_=' + Date.now(), { cache: 'no-store' });
  if(!res.ok) throw new Error('Не удалось загрузить data-tournaments.json');
  return await res.json();
}

function getPlayer(data,id){ return (data.players||[]).find(p=>p.id===id) || null; }
function getTeam(data,tournament,teamId){ return (tournament.teams||[]).find(t=>t.id===teamId) || null; }
function teamDisplay(data, tournament, teamId){
  const team = getTeam(data, tournament, teamId);
  if(!team) return '—';
  const p1 = getPlayer(data, team.player1Id);
  const p2 = getPlayer(data, team.player2Id);
  if(tournament.type === 'single') return esc(playerName(p1));
  return esc(playerName(p1)) + ' / ' + esc(playerName(p2));
}
function teamDisplayShort(data,tournament,teamId){
  if(!teamId) return '—';
  return teamDisplay(data,tournament,teamId);
}

function getTournamentById(data, id){ return (data.tournaments||[]).find(t=>t.id===id) || null; }

function visibleTournaments(data){
  return (data.tournaments||[]).filter(t => t.status !== 'draft');
}

function getAuth(){
  return {
    token: localStorage.getItem('gh_token') || '',
    login: localStorage.getItem('gh_login') || '',
    role: localStorage.getItem('gh_role') || ''
  };
}
function setAuth({token, login, role}){
  if(token !== undefined) localStorage.setItem('gh_token', token);
  if(login !== undefined) localStorage.setItem('gh_login', login);
  if(role !== undefined) localStorage.setItem('gh_role', role);
}
function clearAuth(){
  localStorage.removeItem('gh_token');
  localStorage.removeItem('gh_login');
  localStorage.removeItem('gh_role');
}

async function ghFetch(url, token, opts={}){
  const res = await fetch(url, {
    ...opts,
    headers: {
      'Accept': 'application/vnd.github+json',
      ...(opts.headers||{}),
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    }
  });
  return res;
}

async function resolveRole(token){
  const userRes = await ghFetch('https://api.github.com/user', token);
  if(!userRes.ok) throw new Error('Не удалось проверить токен GitHub');
  const user = await userRes.json();
  const login = user.login;
  const data = await loadData();
  const supers = (data.admins?.super_admins||[]).map(s=>s.toLowerCase());
  const orgs = (data.admins?.organizers||[]).map(s=>s.toLowerCase());
  const l = (login||'').toLowerCase();
  let role = '';
  if(supers.includes(l)) role = 'super_admin';
  else if(orgs.includes(l)) role = 'organizer';
  return { login, role, data };
}

function requireAdminPage(){
  const auth = getAuth();
  if(!auth.token || !auth.login || !auth.role) return null;
  return auth;
}

async function dispatchAction(action, payload){
  const auth = getAuth();
  if(!auth.token) throw new Error('Нет токена. Войдите заново.');
  // refresh identity/role lightly
  const meRes = await ghFetch('https://api.github.com/user', auth.token);
  if(!meRes.ok) throw new Error('Токен недействителен. Войдите заново.');
  const me = await meRes.json();
  const actor = me.login;
  const res = await ghFetch(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/actions/workflows/${WORKFLOW_FILE}/dispatches`, auth.token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ref: 'main',
      inputs: { action, payload: JSON.stringify(payload), actor }
    })
  });
  if(!res.ok){
    let msg = 'Не удалось запустить workflow.';
    try { const j = await res.json(); if(j && j.message) msg += ' ' + j.message; } catch {}
    throw new Error(msg);
  }
  return { actor };
}

async function pollForChange(prevJson, timeoutMs=120000, intervalMs=5000){
  const start = Date.now();
  const prev = JSON.stringify(prevJson);
  while(Date.now() - start < timeoutMs){
    await new Promise(r=>setTimeout(r, intervalMs));
    try {
      const next = await loadData();
      if(JSON.stringify(next) !== prev) return next;
    } catch(e) { /* ignore transient */ }
  }
  throw new Error('Изменение не обнаружено за 2 минуты. Проверьте вкладку Actions в GitHub.');
}

function setStatus(el, msg, kind=''){
  if(!el) return;
  el.className = 'status-line ' + (kind||'');
  el.innerHTML = msg;
}

function ensureRepoConfigured(){
  if(REPO_OWNER.includes('YOUR_') || REPO_NAME.includes('YOUR_')){
    return false;
  }
  return true;
}

function repoConfigWarning(){
  if(ensureRepoConfigured()) return '';
  return `<div class="admin-note" style="color:#b45309;background:#fffbeb;border:1px solid #fde68a;padding:10px 12px;border-radius:10px;margin-bottom:12px">
    Нужно указать <code>REPO_OWNER</code> и <code>REPO_NAME</code> в <code>js/tournaments-common.js</code>, иначе запуск GitHub Actions из админки работать не будет.
  </div>`;
}
