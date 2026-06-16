function goto(id) {
const screens = document.querySelectorAll('.screen');

screens.forEach(screen => {
    screen.classList.add('hidden');
});

const targetScreen = document.getElementById(id);

if (targetScreen) {
    targetScreen.classList.remove('hidden');
} else {
    console.error('Screen not found:', screenId);
}
if (id === 'levels') {
  refreshLevelChecks();
}
  const menuContainer = document.getElementById('menu-container');
  const menuPopup = document.getElementById('menu-popup');
  const hideOnScreens = [
    'themes-screen','settings-screen','achievements-screen',
    'profile-screen','daily-screen','rewards-screen','shop-screen'
  ];
  const shouldHide = hideOnScreens.includes(id);
  if (menuContainer) menuContainer.style.display = shouldHide ? 'none' : 'block';
  if (menuPopup) menuPopup.classList.add('hidden');
}

window.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const menuPopup = document.getElementById('menu-popup');
  if (!menuBtn || !menuPopup) {
    console.warn('Menu elements not found in DOM.');
    return;
  }
  const _triggerMenu = typeof window.triggerMenuAnimation === 'function'
    ? window.triggerMenuAnimation
    : (sel, open = true, duration = 420) => {
        const el = document.querySelector(sel);
        if (!el) return;
        if (open) el.classList.remove('hidden');
        else el.classList.add('hidden');
      };
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    _triggerMenu('#menu-popup', true, 420);
  });
});
