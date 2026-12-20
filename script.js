  const toggle = document.querySelector('.menu-toggle'),
    nav = document.querySelector('.nav');
  if (toggle && nav)
    toggle.addEventListener('click', () => nav.classList.toggle('open'));

  const toast = document.getElementById('toast');
  function notify(t) {
    if (!toast) return;
    toast.textContent = t;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    const saved = JSON.parse(localStorage.getItem('chistoplan-profile') || '{}');
    Object.entries(saved).forEach(([k, v]) => {
      if (profileForm.elements[k]) profileForm.elements[k].value = v;
    });
    if (saved.name)
      document.getElementById('planGreeting').textContent = 'Хорошего дня, ' + saved.name + '!';
    profileForm.addEventListener('submit', e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(profileForm).entries());
      localStorage.setItem('chistoplan-profile', JSON.stringify(data));
      document.getElementById('planGreeting').textContent = 'Хорошего дня, ' + data.name + '!';
      notify('Предпочтения сохранены на этом устройстве');
    });
  }

  const grid = document.getElementById('recipeGrid');
  if (grid) {
    let category = 'all';
    const search = document.getElementById('recipeSearch');

    function filter() {
      let visible = 0;
      grid.querySelectorAll('.recipe-card').forEach(card => {
        const okCat = category === 'all' || card.dataset.category === category;
        const okText = card.innerText.toLowerCase().includes(search.value.toLowerCase());
        card.hidden = !(okCat && okText);
        if (!card.hidden) visible++;
      });
      document.getElementById('noRecipes').hidden = visible !== 0;
    }

    document.querySelectorAll('.pill').forEach(btn =>
      btn.addEventListener('click', () => {
        document.querySelector('.pill.active')?.classList.remove('active');
        btn.classList.add('active');
        category = btn.dataset.filter;
        filter();
      })
    );

    search.addEventListener('input', filter);

    const saved = JSON.parse(localStorage.getItem('chistoplan-favorites') || '[]');
    grid.querySelectorAll('.recipe-card').forEach((card, i) => {
      const btn = card.querySelector('.save-btn');
      if (saved.includes(i)) {
        btn.classList.add('saved');
        btn.textContent = '♥ Сохранено';
      }
      btn.addEventListener('click', () => {
        let list = JSON.parse(localStorage.getItem('chistoplan-favorites') || '[]');
        if (list.includes(i)) {
          list = list.filter(x => x !== i);
          btn.classList.remove('saved');
          btn.textContent = '♡ Сохранить';
          notify('Удалено из избранного');
        } else {
          list.push(i);
          btn.classList.add('saved');
          btn.textContent = '♥ Сохранено';
          notify('Рецепт добавлен в избранное');
        }
        localStorage.setItem('chistoplan-favorites', JSON.stringify(list));
      });
    });
  }

  const contact = document.getElementById('contactForm');
  if (contact)
    contact.addEventListener('submit', e => {
      e.preventDefault();
      notify('Спасибо! Форма работает в демонстрационном режиме.');
      contact.reset();
    });
});