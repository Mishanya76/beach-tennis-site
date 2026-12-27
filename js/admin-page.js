(async function () {
  const tokenInput = document.getElementById('tokenInput');
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const authStatus = document.getElementById('authStatus');
  const adminApp = document.getElementById('adminApp');
  const whoami = document.getElementById('whoami');
  const roleBadge = document.getElementById('roleBadge');
  const globalStatus = document.getElementById('globalStatus');
  const refreshBtn = document.getElementById('refreshBtn');
  const repoWarning = document.getElementById('repoWarning');

  // players
  const playerForm = document.getElementById('playerForm');
  const playerId = document.getElementById('playerId');
  const pLastName = document.getElementById('pLastName');
  const pFirstName = document.getElementById('pFirstName');
  const pTelegram = document.getElementById('pTelegram');
  const pGender = document.getElementById('pGender');
  const playerSaveBtn = document.getElementById('playerSaveBtn');
  const playerCancelBtn = document.getElementById('playerCancelBtn');
  const apSearch = document.getElementById('apSearch');
  const apGender = document.getElementById('apGender');
  const adminPlayersBody = document.getElementById('adminPlayersBody');

  // tournaments
  const tournamentForm = document.getElementById('tournamentForm');
  const tId = document.getElementById('tId');
  const tTitle = document.getElementById('tTitle');
  const tType = document.getElementById('tType');
  const tStatus = document.getElementById('tStatus');
  const tStatusWrap = document.getElementById('tStatusWrap');
  const tCity = document.getElementById('tCity');
  const tVenue = document.getElementById('tVenue');
  const tAddress = document.getElementById('tAddress');
  const tStart = document.getElementById('tStart');
  const tEnd = document.getElementById('tEnd');
  const tScoring = document.getElementById('tScoring');
  const tMaxTeams = document.getElementById('tMaxTeams');
  const tOrganizerName = document.getElementById('tOrganizerName');
  const tOwnerId = document.getElementById('tOwnerId');
  const tOwnerWrap = document.getElementById('tOwnerWrap');
  const tOwnerNote = document.getElementById('tOwnerNote');
  const tSaveBtn = document.getElementById('tSaveBtn');
  const tCancelBtn = document.getElementById('tCancelBtn');
  const adminTournamentsBody = document.getElementById('adminTournamentsBody');

  // manage
  const manageHint = document.getElementById('manageHint');
  const manageArea = document.getElementById('manageArea');
  const manageTitle = document.getElementById('manageTitle');
  const manageMeta = document.getElementById('manageMeta');
  const manageStatus = document.getElementById('manageStatus');
  const teamFormWrap = document.getElementById('teamFormWrap');
  const teamsAdminList = document.getElementById('teamsAdminList');
  const generateBracketBtn = document.getElementById('generateBracketBtn');
  const matchesAdminList = document.getElementById('matchesAdminList');
  const manageRefreshBtn = document.getElementById('manageRefreshBtn');

  // roles
  const rolesCard = document.getElementById('rolesCard');
  const rolesSupers = document.getElementById('rolesSupers');
  const rolesOrgs = document.getElementById('rolesOrgs');
  const saveRolesBtn = document.getElementById('saveRolesBtn');

  let data = null;
  let selectedTournamentId = null;

  repoWarning.innerHTML = repoConfigWarning();

  function auth() { return getAuth(); }
  function isSuper() { return auth().role === 'super_admin'; }
  function myLogin() { return (auth().login || '').toLowerCase(); }

  function setBusy(v) {
    document.querySelectorAll('button, input, select').forEach((el) => { el.disabled = v; });
    // keep logout visible state consistent
    showApp();
  }

  function showApp() {
    const a = auth();
    const ok = !!(a.token && a.login && a.role);
    adminApp.classList.toggle('hidden', !ok);
    logoutBtn.classList.toggle('hidden', !ok);
    loginBtn.classList.toggle('hidden', ok);
    tokenInput.classList.toggle('hidden', ok);
    if (ok) {
      whoami.textContent = a.login;
      roleBadge.textContent = a.role === 'super_admin' ? 'super_admin' : 'organizer';
      rolesCard.classList.toggle('hidden', !isSuper());
      tOwnerWrap.classList.toggle('hidden', !isSuper());
      tOwnerNote.classList.toggle('hidden', !isSuper());
    }
  }

  function resetPlayerForm() {
    playerId.value = '';
    pLastName.value = '';
    pFirstName.value = '';
    pTelegram.value = '';
    pGender.value = '';
    playerSaveBtn.textContent = 'Добавить игрока';
    playerCancelBtn.classList.add('hidden');
  }

  function resetTournamentForm() {
    tId.value = '';
    tTitle.value = '';
    tType.value = 'doubles';
    tStatus.value = 'draft';
    tCity.value = '';
    tVenue.value = '';
    tAddress.value = '';
    tStart.value = '';
    tEnd.value = '';
    tScoring.value = '6_games';
    tMaxTeams.value = '16';
    tOrganizerName.value = '';
    tOwnerId.value = '';
    tSaveBtn.textContent = 'Создать турнир';
    tCancelBtn.classList.add('hidden');
    tStatusWrap.classList.add('hidden');
  }

  function canManageTournament(t) {
    if (isSuper()) return true;
    return (t.ownerId || '').toLowerCase() === myLogin();
  }

  function visibleTournamentsForAdmin() {
    const all = data.tournaments || [];
    if (isSuper()) return all.slice();
    return all.filter((t) => (t.ownerId || '').toLowerCase() === myLogin());
  }

  function renderPlayers() {
    const q = (apSearch.value || '').trim().toLowerCase();
    const g = apGender.value;
    const items = (data.players || []).filter((p) => {
      if (g && p.gender !== g) return false;
      if (q) {
        const hay = ((p.lastName || '') + ' ' + (p.firstName || '') + ' ' + (p.telegram || '')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => (a.lastName || '').localeCompare(b.lastName || '', 'ru') || (a.firstName || '').localeCompare(b.firstName || '', 'ru'));

    if (!items.length) {
      adminPlayersBody.innerHTML = '<tr><td colspan="5" style="padding:20px;color:#6b7280">Пока нет игроков.</td></tr>';
      return;
    }

    adminPlayersBody.innerHTML = items.map((p) => {
      const delBtn = isSuper() ? '<button class="btn-sm btn-danger" data-delete-player="' + esc(p.id) + '">Удалить</button>' : '';
      return '<tr>' +
        '<td>' + esc(p.lastName || '') + '</td>' +
        '<td>' + esc(p.firstName || '') + '</td>' +
        '<td>' + (p.telegram ? telegramLink(p.telegram) : '<span style="color:#9ca3af">—</span>') + '</td>' +
        '<td>' + esc(genderLabel(p.gender)) + '</td>' +
        '<td><div class="admin-actions">' +
          '<button class="btn-sm btn-ghost" data-edit-player="' + esc(p.id) + '">Редакт.</button>' +
          delBtn +
        '</div></td>' +
      '</tr>';
    }).join('');
  }

  function renderTournaments() {
    const items = visibleTournamentsForAdmin().sort((a, b) => (b.startDate || '').localeCompare(a.startDate || ''));
    if (!items.length) {
      adminTournamentsBody.innerHTML = '<tr><td colspan="6" style="padding:20px;color:#6b7280">Нет турниров. Создайте первый турнир.</td></tr>';
      return;
    }
    adminTournamentsBody.innerHTML = items.map((t) => {
      return '<tr>' +
        '<td><strong>' + esc(t.title) + '</strong></td>' +
        '<td>' + esc(typeLabel(t.type)) + '</td>' +
        '<td><span class="t-badge t-badge--' + esc(t.status) + '">' + esc(statusLabel(t.status)) + '</span></td>' +
        '<td>' + fmtDateRange(t.startDate, t.endDate) + '</td>' +
        '<td>' + esc(t.organizerName || t.ownerId || '—') + (t.organizerName && t.ownerId && t.organizerName !== t.ownerId ? '<br><small style="color:#9ca3af">' + esc(t.ownerId) + '</small>' : '') + '</td>' +
        '<td><div class="admin-actions">' +
          '<button class="btn-sm btn-line" data-manage-tournament="' + esc(t.id) + '">Управлять</button>' +
          '<button class="btn-sm btn-ghost" data-edit-tournament="' + esc(t.id) + '">Редакт.</button>' +
          '<button class="btn-sm btn-danger" data-delete-tournament="' + esc(t.id) + '">Удалить</button>' +
        '</div></td>' +
      '</tr>';
    }).join('');
  }
  function getSelectedTournament() {
    if (!selectedTournamentId) return null;
    return (data.tournaments || []).find((t) => t.id === selectedTournamentId) || null;
  }

  function renderTeamForm(t) {
    if (!t) { teamFormWrap.innerHTML = ''; return; }
    const players = (data.players || []).slice().sort((a,b)=> (a.lastName||'').localeCompare(b.lastName||'','ru') || (a.firstName||'').localeCompare(b.firstName||'','ru'));
    const options = players.map((p) => '<option value="' + esc(p.id) + '">' + esc(playerName(p)) + ' (' + esc(genderLabel(p.gender)) + ')' + (p.telegram ? ' ' + esc(p.telegram) : '') + '</option>').join('');

    if (t.type === 'single') {
      teamFormWrap.innerHTML =
        '<div class="inline-form">' +
          '<label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#555">Игрок' +
            '<select id="teamP1" class="t-select"><option value="">Выберите игрока</option>' + options + '</select>' +
          '</label>' +
          '<button class="btn-sm btn-primary" id="addTeamBtn" type="button">Добавить в турнир</button>' +
        '</div>' +
        '<p class="admin-note">Тип турнира: одиночный — в команде 1 игрок.</p>';
    } else {
      const hint = t.type === 'mixed'
        ? 'Тип турнира: микст — нужна пара из 1 мужчины (М) и 1 женщины (Ж).'
        : 'Тип турнира: парный — выберите 2 игроков.';
      teamFormWrap.innerHTML =
        '<div class="inline-form">' +
          '<label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#555">Игрок 1' +
            '<select id="teamP1" class="t-select"><option value="">Выберите игрока</option>' + options + '</select>' +
          '</label>' +
          '<label style="display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#555">Игрок 2' +
            '<select id="teamP2" class="t-select"><option value="">Выберите игрока</option>' + options + '</select>' +
          '</label>' +
          '<button class="btn-sm btn-primary" id="addTeamBtn" type="button">Добавить команду</button>' +
        '</div>' +
        '<p class="admin-note">' + esc(hint) + '</p>';
    }

    const btn = document.getElementById('addTeamBtn');
    if (btn) btn.addEventListener('click', onAddTeam);
  }

  function renderTeamsAdmin(t) {
    if (!t) { teamsAdminList.innerHTML = ''; return; }
    const teams = t.teams || [];
    if (!teams.length) {
      teamsAdminList.innerHTML = '<div class="t-empty">Команды ещё не добавлены.</div>';
      return;
    }
    teamsAdminList.innerHTML = '<div class="team-list">' + teams.map((team, idx) => {
      const p1 = getPlayer(data, team.player1Id);
      const p2 = getPlayer(data, team.player2Id);
      const names = t.type === 'single'
        ? esc(playerName(p1)) + ' <small>(' + esc(genderLabel(p1 && p1.gender)) + ')</small>'
        : esc(playerName(p1)) + ' <small>(' + esc(genderLabel(p1 && p1.gender)) + ')</small> / ' + esc(playerName(p2)) + ' <small>(' + esc(genderLabel(p2 && p2.gender)) + ')</small>';
      return '<div class="team-item" style="display:flex;justify-content:space-between;gap:10px;align-items:center">' +
        '<div><strong>' + (idx + 1) + '.</strong> ' + names + '</div>' +
        '<button class="btn-sm btn-danger" data-remove-team="' + esc(team.id) + '">Убрать</button>' +
      '</div>';
    }).join('') + '</div>';
  }

  function matchScoreInputs(m) {
    const s = (m.scores && m.scores[0]) || {a:'',b:''};
    const s2 = (m.scores && m.scores[1]) || {a:'',b:''};
    const s3 = (m.scores && m.scores[2]) || {a:'',b:''};
    const val = (x) => (x === 0 || x) ? String(x) : '';
    return '<div class="score-grid" style="margin-top:10px">' +
      '<label>Сет 1 A<input type="number" min="0" id="s1a_' + esc(m.id) + '" value="' + val(s.a) + '"></label>' +
      '<label>Сет 1 B<input type="number" min="0" id="s1b_' + esc(m.id) + '" value="' + val(s.b) + '"></label>' +
      '<label>Сет 2 A<input type="number" min="0" id="s2a_' + esc(m.id) + '" value="' + val(s2.a) + '"></label>' +
      '<label>Сет 2 B<input type="number" min="0" id="s2b_' + esc(m.id) + '" value="' + val(s2.b) + '"></label>' +
      '<label>Сет 3 A<input type="number" min="0" id="s3a_' + esc(m.id) + '" value="' + val(s3.a) + '" placeholder="TB"></label>' +
      '<label>Сет 3 B<input type="number" min="0" id="s3b_' + esc(m.id) + '" value="' + val(s3.b) + '" placeholder="TB"></label>' +
      '<div style="display:flex;align-items:flex-end"><button class="btn-sm btn-primary" data-save-score="' + esc(m.id) + '" type="button">Сохранить</button></div>' +
      '<div style="display:flex;align-items:flex-end"><span class="admin-note" id="ms_' + esc(m.id) + '"></span></div>' +
    '</div>';
  }

  function renderMatchesAdmin(t) {
    if (!t) { matchesAdminList.innerHTML = ''; return; }
    const matches = (t.matches || []).slice().sort((a,b)=>a.round-b.round || a.position-b.position);
    if (!matches.length) {
      matchesAdminList.innerHTML = '<div class="t-empty">Сетка ещё не создана. Добавьте команды и нажмите «Сгенерировать сетку».</div>';
      return;
    }
    const rounds = [...new Set(matches.map(m=>m.round))].sort((a,b)=>a-b);
    const maxRound = Math.max(...rounds);
    const roundName = (r) => {
      const fromEnd = maxRound - r;
      if (fromEnd === 0) return 'Финал';
      if (fromEnd === 1) return 'Полуфинал';
      if (fromEnd === 2) return '1/4 финала';
      if (fromEnd === 3) return '1/8 финала';
      return 'Раунд ' + r;
    };

    matchesAdminList.innerHTML = rounds.map((r) => {
      const ms = matches.filter(m => m.round === r);
      return '<div style="margin-bottom:18px">' +
        '<div style="font-size:12px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.4px;margin-bottom:8px">' + esc(roundName(r)) + '</div>' +
        '<div style="display:grid;gap:12px">' + ms.map((m) => {
          const aName = teamDisplayShort(data, t, m.teamAId);
          const bName = teamDisplayShort(data, t, m.teamBId);
          const canScore = m.teamAId && m.teamBId && m.status !== 'bye';
          const score = (m.scores||[]).map(s=>s.a+':'+s.b).join(', ');
          const status = m.status === 'bye' ? 'Автопроход (bye)' : (m.status === 'finished' ? 'Завершён' : 'Ожидает');
          return '<div class="match" style="padding:12px">' +
            '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">' +
              '<div style="font-weight:600">' + aName + ' <span style="color:#9ca3af">vs</span> ' + bName + '</div>' +
              '<div style="font-size:13px;color:#6b7280">' + esc(status) + (score ? ' · ' + esc(score) : '') + '</div>' +
            '</div>' +
            (canScore ? matchScoreInputs(m) : '<div class="admin-note" style="margin-top:8px">' + (m.status === 'bye' ? 'Матч не проводится: bye.' : 'Назначьте обе команды, чтобы внести счёт.') + '</div>') +
          '</div>';
        }).join('') + '</div>' +
      '</div>';
    }).join('');
  }

  function renderManage() {
    const t = getSelectedTournament();
    if (!t) {
      manageHint.classList.remove('hidden');
      manageArea.classList.add('hidden');
      return;
    }
    manageHint.classList.add('hidden');
    manageArea.classList.remove('hidden');
    manageTitle.textContent = t.title;
    manageMeta.textContent = typeLabel(t.type) + ' • ' + statusLabel(t.status) + ' • ' + fmtDateRange(t.startDate, t.endDate) + ' • владелец: ' + (t.ownerId || '—');
    renderTeamForm(t);
    renderTeamsAdmin(t);
    renderMatchesAdmin(t);
  }

  async function runAction(action, payload, opts = {}) {
    if (busy) return;
    busy = true;
    setBusy(true);
    try {
      setStatus(globalStatus, 'Отправлено, ожидайте обновления (10–60 сек)...', 'pending');
      setStatus(manageStatus, 'Отправлено, ожидайте обновления (10–60 сек)...', 'pending');
      await dispatchAction(action, payload);
      const prev = data;
      const next = await pollForChange(prev, 120000, 5000);
      data = next;
      renderPlayers();
      renderTournaments();
      renderManage();
      if (isSuper()) {
        rolesSupers.value = (data.admins.super_admins || []).join(', ');
        rolesOrgs.value = (data.admins.organizers || []).join(', ');
      }
      setStatus(globalStatus, 'Изменения применены. Данные обновлены.', 'ok');
      setStatus(manageStatus, 'Изменения применены.', 'ok');
      if (opts.onSuccess) opts.onSuccess();
      return next;
    } catch (e) {
      const errHtml = 'Ошибка: ' + esc(e.message) +
        '. <a href="https://github.com/' + esc(REPO_OWNER) + '/' + esc(REPO_NAME) + '/actions/workflows/' + esc(WORKFLOW_FILE) + '" target="_blank" rel="noopener">Открыть вкладку Actions</a>';
      setStatus(globalStatus, errHtml, 'err');
      setStatus(manageStatus, errHtml, 'err');
      return null;
    } finally {
      busy = false;
      setBusy(false);
    }
  }

  function validateTeamForm(t) {
    const p1 = document.getElementById('teamP1').value;
    const p2 = t.type === 'single' ? null : document.getElementById('teamP2').value;
    if (!p1 || (t.type !== 'single' && !p2)) return { error: 'Выберите игроков.' };
    if (p2 && p1 === p2) return { error: 'Игрок не может быть выбран дважды.' };

    const a = getPlayer(data, p1);
    const b = p2 ? getPlayer(data, p2) : null;
    if (t.type === 'single') {
      if (!a) return { error: 'Игрок не найден.' };
      return { player1Id: p1, player2Id: null };
    }
    if (!a || !b) return { error: 'Игрок не найден.' };
    if (t.type === 'mixed') {
      const genders = [a.gender, b.gender].sort().join('+');
      if (genders !== 'F+M') {
        return { error: 'Микст: команда должна состоять из 1 мужчины (М) и 1 женщины (Ж). Выбрано: ' + genderLabel(a.gender) + ' и ' + genderLabel(b.gender) + '.' };
      }
    }
    return { player1Id: p1, player2Id: p2 };
  }

  function onAddTeam() {
    const t = getSelectedTournament();
    if (!t) return;
    const res = validateTeamForm(t);
    if (res.error) {
      setStatus(globalStatus, res.error, 'err');
      setStatus(manageStatus, res.error, 'err');
      return;
    }
    runAction('add_team', { tournamentId: t.id, player1Id: res.player1Id, player2Id: res.player2Id });
  }

  async function onLogin() {
    const token = tokenInput.value.trim();
    if (!token) {
      setStatus(authStatus, 'Вставьте GitHub token.', 'err');
      return;
    }
    setStatus(authStatus, 'Проверяем токен...', 'pending');
    try {
      const info = await resolveRole(token);
      if (!info.role) {
        clearAuth();
        setStatus(authStatus, 'Доступ запрещён: ваш GitHub username не найден в списке администраторов. Токен очищен.', 'err');
        tokenInput.value = '';
        showApp();
        return;
      }
      setAuth({ token, login: info.login, role: info.role });
      data = info.data;
      tokenInput.value = '';
      setStatus(authStatus, '', '');
      showApp();
      renderPlayers();
      renderTournaments();
      rolesSupers.value = (data.admins.super_admins || []).join(', ');
      rolesOrgs.value = (data.admins.organizers || []).join(', ');
      if (selectedTournamentId && !visibleTournamentsForAdmin().some(t=>t.id===selectedTournamentId)) {
        selectedTournamentId = null;
      }
      renderManage();
    } catch (e) {
      clearAuth();
      setStatus(authStatus, 'Ошибка входа: ' + esc(e.message) + '. Токен очищен.', 'err');
      showApp();
    }
  }

  function onLogout() {
    clearAuth();
    data = null;
    selectedTournamentId = null;
    tokenInput.value = '';
    setStatus(authStatus, '', '');
    setStatus(globalStatus, '', '');
    setStatus(manageStatus, '', '');
    showApp();
  }

  // events
  loginBtn.addEventListener('click', onLogin);
  logoutBtn.addEventListener('click', onLogout);

  tokenInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); onLogin(); }
  });

  refreshBtn.addEventListener('click', async () => {
    try {
      data = await loadData();
      renderPlayers();
      renderTournaments();
      renderManage();
      setStatus(globalStatus, 'Данные обновлены.', 'ok');
    } catch (e) {
      setStatus(globalStatus, 'Ошибка загрузки: ' + esc(e.message), 'err');
    }
  });

  manageRefreshBtn.addEventListener('click', async () => {
    try {
      data = await loadData();
      renderPlayers();
      renderTournaments();
      renderManage();
      setStatus(globalStatus, 'Данные обновлены.', 'ok');
    } catch (e) {
      setStatus(globalStatus, 'Ошибка загрузки: ' + esc(e.message), 'err');
    }
  });

  playerCancelBtn.addEventListener('click', resetPlayerForm);
  tCancelBtn.addEventListener('click', resetTournamentForm);

  playerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const lastName = pLastName.value.trim();
    const firstName = pFirstName.value.trim();
    const gender = pGender.value;
    if (!lastName || !firstName || !['M','F'].includes(gender)) {
      setStatus(globalStatus, 'Фамилия, имя и пол обязательны.', 'err');
      return;
    }
    const payload = { lastName, firstName, telegram: normalizeTelegram(pTelegram.value), gender };
    const id = playerId.value;
    if (id) { payload.id = id; runAction('update_player', payload, { onSuccess: resetPlayerForm }); }
    else { runAction('add_player', payload, { onSuccess: resetPlayerForm }); }
  });

  tournamentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = tTitle.value.trim();
    if (!title) {
      setStatus(globalStatus, 'Название турнира обязательно.', 'err');
      return;
    }
    const payload = {
      title,
      type: tType.value,
      city: tCity.value.trim(),
      venue: tVenue.value.trim(),
      address: tAddress.value.trim(),
      startDate: tStart.value,
      endDate: tEnd.value,
      format: 'single_elimination',
      scoringFormat: tScoring.value.trim() || '6_games',
      maxTeams: Number(tMaxTeams.value) || 16,
      status: tStatus.value,
      organizerName: tOrganizerName.value.trim()
    };
    if (isSuper() && tOwnerId.value.trim()) payload.ownerId = tOwnerId.value.trim();
    const id = tId.value;
    if (id) { payload.id = id; runAction('update_tournament', payload, { onSuccess: resetTournamentForm }); }
    else { runAction('add_tournament', payload, { onSuccess: resetTournamentForm }); }
  });

  adminPlayersBody.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-player]');
    if (editBtn) {
      const p = getPlayer(data, editBtn.dataset.editPlayer);
      if (!p) return;
      playerId.value = p.id;
      pLastName.value = p.lastName || '';
      pFirstName.value = p.firstName || '';
      pTelegram.value = p.telegram || '';
      pGender.value = p.gender || '';
      playerSaveBtn.textContent = 'Сохранить';
      playerCancelBtn.classList.remove('hidden');
      return;
    }
    const delBtn = e.target.closest('[data-delete-player]');
    if (delBtn && isSuper()) {
      const p = getPlayer(data, delBtn.dataset.deletePlayer);
      if (!p) return;
      if (!confirm('Удалить игрока ' + playerName(p) + '?')) return;
      runAction('delete_player', { id: p.id });
    }
  });

  adminTournamentsBody.addEventListener('click', (e) => {
    const manageBtn = e.target.closest('[data-manage-tournament]');
    if (manageBtn) {
      selectedTournamentId = manageBtn.dataset.manageTournament;
      renderManage();
      return;
    }
    const editBtn = e.target.closest('[data-edit-tournament]');
    if (editBtn) {
      const t = data.tournaments.find(x => x.id === editBtn.dataset.editTournament);
      if (!t) return;
      tId.value = t.id;
      tTitle.value = t.title || '';
      tType.value = t.type || 'doubles';
      tStatus.value = t.status || 'draft';
      tCity.value = t.city || '';
      tVenue.value = t.venue || '';
      tAddress.value = t.address || '';
      tStart.value = t.startDate || '';
      tEnd.value = t.endDate || '';
      tScoring.value = t.scoringFormat || '6_games';
      tMaxTeams.value = t.maxTeams || 16;
      tOrganizerName.value = t.organizerName || '';
      tOwnerId.value = t.ownerId || '';
      tSaveBtn.textContent = 'Сохранить турнир';
      tCancelBtn.classList.remove('hidden');
      tStatusWrap.classList.remove('hidden');
      return;
    }
    const delBtn = e.target.closest('[data-delete-tournament]');
    if (delBtn) {
      const t = data.tournaments.find(x => x.id === delBtn.dataset.deleteTournament);
      if (!t) return;
      if (!canManageTournament(t)) {
        setStatus(globalStatus, 'Можно удалять только свои турниры.', 'err');
        return;
      }
      if (!confirm('Удалить турнир «' + t.title + '»?')) return;
      runAction('delete_tournament', { id: t.id }, { onSuccess: () => {
        if (selectedTournamentId === t.id) selectedTournamentId = null;
      }});
    }
  });

  teamsAdminList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-team]');
    if (!btn) return;
    if (!confirm('Убрать команду из турнира? Сетка будет пересоздана.')) return;
    const t = getSelectedTournament();
    if (!t) return;
    runAction('remove_team', { tournamentId: t.id, teamId: btn.dataset.removeTeam });
  });

  generateBracketBtn.addEventListener('click', () => {
    const t = getSelectedTournament();
    if (!t) return;
    runAction('generate_bracket', { tournamentId: t.id });
  });

  matchesAdminList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-save-score]');
    if (!btn) return;
    const t = getSelectedTournament();
    if (!t) return;
    const mId = btn.dataset.saveScore;
    const num = (suffix) => {
      const el = document.getElementById(suffix + '_' + mId);
      if (!el || el.value === '') return undefined;
      const n = Number(el.value);
      if (!Number.isInteger(n) || n < 0) return NaN;
      return n;
    };
    const s1a = num('s1a'), s1b = num('s1b'), s2a = num('s2a'), s2b = num('s2b'), s3a = num('s3a'), s3b = num('s3b');
    const note = document.getElementById('ms_' + mId);
    if ([s1a,s1b,s2a,s2b,s3a,s3b].some(v => Number.isNaN(v))) {
      if (note) note.textContent = 'Счёт должен быть целым неотрицательным числом.';
      return;
    }
    const scores = [];
    if (s1a !== undefined || s1b !== undefined) {
      if (s1a === undefined || s1b === undefined) { if (note) note.textContent = 'Заполните оба поля сета 1.'; return; }
      scores.push({ a: s1a, b: s1b });
    }
    if (s2a !== undefined || s2b !== undefined) {
      if (s2a === undefined || s2b === undefined) { if (note) note.textContent = 'Заполните оба поля сета 2.'; return; }
      scores.push({ a: s2a, b: s2b });
    }
    if (s3a !== undefined || s3b !== undefined) {
      if (s3a === undefined || s3b === undefined) { if (note) note.textContent = 'Заполните оба поля сета 3 / тай-брейка.'; return; }
      scores.push({ a: s3a, b: s3b });
    }
    if (!scores.length) {
      if (note) note.textContent = 'Введите счёт хотя бы одного сета.';
      return;
    }
    const msg = document.getElementById('ms_' + mId);
    if (msg) msg.textContent = '';
    runAction('update_match_score', { tournamentId: t.id, matchId: mId, scores });
  });

  apSearch.addEventListener('input', renderPlayers);
  apGender.addEventListener('change', renderPlayers);

  saveRolesBtn.addEventListener('click', () => {
    if (!isSuper()) return;
    const super_admins = rolesSupers.value.split(',').map(s => s.trim()).filter(Boolean);
    const organizers = rolesOrgs.value.split(',').map(s => s.trim()).filter(Boolean);
    if (!super_admins.length) {
      setStatus(globalStatus, 'Должен остаться хотя бы один super_admin.', 'err');
      return;
    }
    runAction('update_roles', { super_admins, organizers });
  });

  // init: на localhost токен и настройки репозитория берутся из .env через local-server.js
  const localEnv = await loadLocalEnv();
  applyLocalEnv(localEnv);
  repoWarning.innerHTML = repoConfigWarning();
  if (!auth().token && localEnv && localEnv.pat) {
    setStatus(authStatus, 'Вход по токену из .env...', 'pending');
    tokenInput.value = localEnv.pat;
    await onLogin();
    return;
  }

  const a = auth();
  showApp();
  if (a.token && a.login && a.role) {
    try {
      data = await loadData();
      renderPlayers();
      renderTournaments();
      rolesSupers.value = (data.admins.super_admins || []).join(', ');
      rolesOrgs.value = (data.admins.organizers || []).join(', ');
      renderManage();
    } catch (e) {
      setStatus(globalStatus, 'Ошибка загрузки данных: ' + esc(e.message), 'err');
    }
  }
})();
