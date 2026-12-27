(async function () {
  const body = document.getElementById('playersBody');
  const search = document.getElementById('pSearch');
  const gender = document.getElementById('pGender');
  const count = document.getElementById('playersCount');
  let data = null;

  function render() {
    const q = (search.value || '').trim().toLowerCase();
    const g = gender.value;
    const items = (data.players || [])
      .filter((p) => {
        if (g && p.gender !== g) return false;
        if (q) {
          const hay = `${p.lastName || ''} ${p.firstName || ''} ${p.telegram || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        (a.lastName || '').localeCompare(b.lastName || '', 'ru') ||
        (a.firstName || '').localeCompare(b.firstName || '', 'ru')
      );

    if (!items.length) {
      body.innerHTML = '<tr><td colspan="4" style="padding:24px;color:#6b7280">Игроки не найдены.</td></tr>';
      count.textContent = '';
      return;
    }

    body.innerHTML = items.map((p) => `
      <tr>
        <td>${esc(p.lastName || '')}</td>
        <td>${esc(p.firstName || '')}</td>
        <td>${p.telegram ? telegramLink(p.telegram) : '<span style="color:#9ca3af">—</span>'}</td>
        <td>${esc(genderLabel(p.gender))}</td>
      </tr>
    `).join('');
    count.textContent = `Показано: ${items.length}`;
  }

  try {
    data = await loadData();
  } catch (e) {
    body.innerHTML = `<tr><td colspan="4" style="padding:24px;color:#b91c1c">Ошибка загрузки: ${esc(e.message)}</td></tr>`;
    return;
  }

  search.addEventListener('input', render);
  gender.addEventListener('change', render);
  render();
})();
