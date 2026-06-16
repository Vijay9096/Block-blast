function refreshLevelChecks() {
  document.getElementById('level-title').textContent = `${currentCat} Levels`;
  const div = document.getElementById('level-grid');
  div.innerHTML = "";
  if (!(typeof currentDifficulty === 'string' && currentDifficulty.trim())) {
    currentDifficulty = localStorage.getItem('currentDifficulty') || 'easy';
  }
  const diff = String(currentDifficulty).trim();
  if (!unlockedLevels[diff]) unlockedLevels[diff] = {};
  if (!Array.isArray(unlockedLevels[diff][currentCat]) || unlockedLevels[diff][currentCat].length === 0) {
    unlockedLevels[diff][currentCat] = [1];
  }
  unlockedLevels[diff][currentCat] = unlockedLevels[diff][currentCat].map(x => Number(x) || 1);
  for (let i = 0; i < 100; i++) {
    const levelNumber = i + 1;
    const b = document.createElement('div');
    b.textContent = `Level ${levelNumber}`;
    b.className = "level-btn";
    b.setAttribute('role', 'button');
    b.setAttribute('data-button', '1');
    b.tabIndex = 0;
    const keyForCheck = `${diff}-${currentCat}-level${levelNumber - 1}`;
    const d = JSON.parse(localStorage.getItem(keyForCheck) || "null");
    if (d && (d.completed || d.status === "done")) {
      b.classList.add('completed');
    }
    const isUnlocked = unlockedLevels[diff][currentCat].includes(levelNumber);
    if (!isUnlocked) {
      b.classList.add('locked');
      b.style.backgroundColor = "#888";
      b.style.color = "#fff";
    } else {
      b.style.backgroundColor = "";
      b.style.pointerEvents = "auto";
    }
    b.onclick = () => {
      currentLevel = i;
      startLevel();
    };
    div.appendChild(b);
  }
  localStorage.setItem("unlockedLevels", JSON.stringify(unlockedLevels));
}