(async function () {
  const listEl = document.getElementById('tournamentsList');
  const detailEl = document.getElementById('tournamentDetail');
  const listView = document.getElementById('listView');
  const detailView = document.getElementById('detailView');
  const pageTitle = document.getElementById('pageTitle');
  const pageDesc = document.getElementById('pageDesc');

  const fType = document.getElementById('fType');
  const fCity = document.getElementById('fCity');
  const fFrom = document.getElementById('fFrom');
  const fTo = document.getElementById('fTo');
  const fReset = document.getElementById('fReset');

  let data = null;

  function getId() {
    const u = new URL(location.href);
    return u.searchParams.get('id');
  }

  function readFiltersFromUrl() {
    const u = new URL(location.href);
    fType.value = u.searchParams.get('type') || '';
    fCity.value = u.searchParams.get('city') || '';
    fFrom.value = u.searchParams.get('from') || '';
    fTo.value = u.searchParams.get('to') || '';
  }

  function writeFiltersToUrl() {
    const u = new URL(location.href);
    const set = (k, v) => {
      if (v) u.searchParams.set(k, v);
      else u.searchParams.delete(k);
    };
    set('type', fType.value);
    set('city', fCity.value.trim());
    set('from', fFrom.value);
    set('to', fTo.value);
    history.replaceState(null, '', u.toString());
  }

  function matchesFilters(t) {
    if (fType.value && t.type !== fType.value) return false;
    if (fCity.value.trim()) {
      const q = fCity.value.trim().toLowerCase();
      if (!(t.city || '').toLowerCase().includes(q)) return false;
    }
    const from = fFrom.value;
    const to = fTo.value;
    if (from && (t.endDate || t.startDate || '') < from) return false;
    if (to && (t.startDate || t.endDate || '') > to) return false;
    return true;
  }

  function renderList() {
    writeFiltersToUrl();
    const items = visibleTournaments(data)
      .filter(matchesFilters)
      .sort((a, b) => (a.startDate || '').localeCompare(b.startDate || ''));

    if (!items.length) {
      listEl.innerHTML = '<div class="t-empty">Пока нет турниров по выбранным фильтрам.</div>';
      return;
    }

    listEl.innerHTML = items.map((t) => {
      const place = [t.city, t.venue].filter(Boolean).join(', ') || 'Место уточняется';
      const teamsCount = (t.teams || []).length;
      const maxTeams = t.maxTeams ? ' / ' + t.maxTeams : '';
      return `
        <article class="t-card">
          <div class="t-card__body">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
              <span class="t-badge t-badge--${esc(t.status)}">${esc(statusLabel(t.status))}</span>
              <span class="t-badge t-badge--type">${esc(typeLabel(t.type))}</span>
            </div>
            <h2 class="t-card__title"><a href="./index.html?id=${encodeURIComponent(t.id)}">${esc(t.title)}</a></h2>
            <div class="t-card__meta">
              <span>📍 ${esc(place)}</span>
            </div>
            <div class="t-card__meta">
              <span>📅 ${fmtDateRange(t.startDate, t.endDate)}</span>
              <span>👥 Команд: ${teamsCount}${maxTeams}</span>
              ${t.organizerName ? `<span>🏆 Организатор: ${esc(t.organizerName)}</span>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function scoreText(m) {
    if (!m.scores || !m.scores.length) return '';
    return m.scores.map((s) => `${s.a}:${s.b}`).join(', ');
  }

  function roundName(round, maxRound) {
    const fromEnd = maxRound - round;
    if (fromEnd === 0) return 'Финал';
    if (fromEnd === 1) return 'Полуфинал';
    if (fromEnd === 2) return '1/4 финала';
    if (fromEnd === 3) return '1/8 финала';
    return 'Раунд ' + round;
  }

  function renderBracket(t) {
    const matches = (t.matches || []).slice().sort((a, b) => a.round - b.round || a.position - b.position);
    if (!matches.length) return '<div class="t-empty">Сетка ещё не сформирована.</div>';

    const rounds = [...new Set(matches.map((m) => m.round))].sort((a, b) => a - b);
    const maxRound = Math.max(...rounds);

    return '<div class="bracket">' + rounds.map((r) => {
      const ms = matches.filter((m) => m.round === r);
      const cards = ms.map((m) => {
        const aName = teamDisplayShort(data, t, m.teamAId);
        const bName = teamDisplayShort(data, t, m.teamBId);
        const aWin = m.winnerId && m.winnerId === m.teamAId;
        const bWin = m.winnerId && m.winnerId === m.teamBId;
        let st = 'Ожидает участников';
        if (m.status === 'bye') st = 'Автопроход (bye)';
        else if (m.status === 'finished') st = 'Завершён';
        else if (m.teamAId && m.teamBId) st = 'Ожидает результата';

        const score = scoreText(m);
        return `
          <div class="match">
            <div class="match__team ${aWin ? 'is-winner' : ''}">
              <span>${aName}</span>
              <span class="match__score">${aWin ? '✓' : ''}</span>
            </div>
            <div class="match__team ${bWin ? 'is-winner' : ''}">
              <span>${bName}</span>
              <span class="match__score">${bWin ? '✓' : ''}</span>
            </div>
            <div class="match__status">${esc(st)}${score ? ' · ' + esc(score) : ''}</div>
          </div>
        `;
      }).join('');

      return `
        <div class="bracket__round">
          <div class="bracket__round-title">${esc(roundName(r, maxRound))}</div>
          ${cards}
        </div>
      `;
    }).join('') + '</div>';
  }

  function renderDetail(id) {
    const t = getTournamentById(data, id);
    if (!t || t.status === 'draft') {
      detailEl.innerHTML = '<div class="t-empty">Турнир не найден или пока не опубликован.</div>';
      return;
    }

    pageTitle.textContent = t.title;
    pageDesc.textContent = [t.city, t.venue].filter(Boolean).join(' • ') || 'Информация о турнире';

    const teams = (t.teams || []).map((team, idx) => {
      const p1 = getPlayer(data, team.player1Id);
      const p2 = getPlayer(data, team.player2Id);
      const names = t.type === 'single'
        ? esc(playerName(p1))
        : esc(playerName(p1)) + ' / ' + esc(playerName(p2));
      const genders = t.type === 'single'
        ? genderLabel(p1 && p1.gender)
        : genderLabel(p1 && p1.gender) + '/' + genderLabel(p2 && p2.gender);
      return `<div class="team-item"><strong>${idx + 1}.</strong> ${names} <small>(${esc(genders)})</small></div>`;
    }).join('');

    detailEl.innerHTML = `
      <div class="detail-grid">
        <div class="detail-panel">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <span class="t-badge t-badge--${esc(t.status)}">${esc(statusLabel(t.status))}</span>
            <span class="t-badge t-badge--type">${esc(typeLabel(t.type))}</span>
          </div>
          <h3>О турнире</h3>
          <div class="kv">
            <div class="k">Город</div><div>${esc(t.city || '—')}</div>
            <div class="k">Площадка</div><div>${esc(t.venue || '—')}</div>
            <div class="k">Адрес</div><div>${esc(t.address || '—')}</div>
            <div class="k">Даты</div><div>${fmtDateRange(t.startDate, t.endDate)}</div>
            <div class="k">Формат</div><div>${esc(typeLabel(t.type))}, ${esc(t.format || '—')}</div>
            <div class="k">Счёт</div><div>${esc(t.scoringFormat || '—')}</div>
            <div class="k">Команд</div><div>${(t.teams || []).length}${t.maxTeams ? ' / ' + t.maxTeams : ''}</div>
            ${t.organizerName ? `<div class="k">Организатор</div><div>${esc(t.organizerName)}</div>` : ''}
          </div>
        </div>
        <div class="detail-panel">
          <h3>Команды</h3>
          <div class="team-list">${teams || '<div class="t-empty">Команды ещё не добавлены.</div>'}</div>
        </div>
      </div>
      <div class="detail-panel" style="margin-top:24px">
        <h3>Сетка и результаты</h3>
        ${renderBracket(t)}
      </div>
    `;
  }

  async function init() {
    try {
      data = await loadData();
    } catch (e) {
      listEl.innerHTML = `<div class="t-empty">Ошибка загрузки: ${esc(e.message)}</div>`;
      return;
    }

    const id = getId();
    if (id) {
      listView.classList.add('hidden');
      detailView.classList.remove('hidden');
      renderDetail(id);
      return;
    }

    readFiltersFromUrl();
    [fType, fCity, fFrom, fTo].forEach((el) => el.addEventListener('input', renderList));
    fReset.addEventListener('click', () => {
      fType.value = '';
      fCity.value = '';
      fFrom.value = '';
      fTo.value = '';
      renderList();
    });
    renderList();
  }

  init();
})();
