// Čísla dočasně zastupují postavy, které budou do hry dodané později.
const slots = Array.from({ length: 24 }, (_, index) => index + 1);
const screens = document.querySelectorAll('.screen');
const categoryLabels = {
  gender: 'pohlaví',
  skin: 'barvu pleti',
  hairLength: 'délku vlasů',
  hairColor: 'barvu vlasů',
  eyes: 'barvu očí',
  accessories: 'doplňky',
  beard: 'vousy'
};
const state = {
  selectingPlayer: 1,
  activePlayer: 1,
  secrets: { 1: null, 2: null },
  closed: { 1: new Set(), 2: new Set() },
  categories: { 1: null, 2: null },
  completed: new Set()
};

function slotNumber(id) {
  return String(id).padStart(2, '0');
}

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle('active', screen.id === id));
  document.body.dataset.screen = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function card(id, closed = false, selected = false) {
  const classes = ['character-card', 'blank-card', closed && 'closed', selected && 'selected']
    .filter(Boolean).join(' ');
  const label = `Pole ${slotNumber(id)}${closed ? ', vyřazené' : ''}`;
  return `<button class="${classes}" type="button" data-id="${id}" aria-label="${label}" aria-pressed="${closed || selected}"><span class="slot-number" aria-hidden="true">${slotNumber(id)}</span></button>`;
}

function renderSecretGrid() {
  const player = state.selectingPlayer;
  document.querySelector('#chooseStep').textContent = `Hráč ${player} vybírá`;
  document.querySelector('#chooseTitle').textContent = `Hráč ${player}, vyber svou tajnou postavu`;
  document.querySelector('#choosePrompt').textContent =
    'Zvol jedno z 24 polí. Jeho číslo si zapamatuj a neukazuj ho soupeři.';
  document.querySelector('#passButton').innerHTML = player === 1
    ? 'Vybráno <span aria-hidden="true">→</span>'
    : 'Začít hru <span aria-hidden="true">→</span>';
  document.querySelector('#passButton').classList.toggle('hidden', state.secrets[player] === null);

  const grid = document.querySelector('#secretGrid');
  grid.innerHTML = slots.map((id) => card(id, false, state.secrets[player] === id)).join('');
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => selectSecret(Number(button.dataset.id)));
  });
}

function selectSecret(id) {
  state.secrets[state.selectingPlayer] = id;
  document.querySelectorAll('#secretGrid .blank-card').forEach((button) => {
    const selected = Number(button.dataset.id) === id;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('#passButton').classList.remove('hidden');
}

function confirmSecret() {
  if (state.selectingPlayer === 1) {
    state.selectingPlayer = 2;
    renderSecretGrid();
    showScreen('chooseScreen');
    return;
  }
  state.activePlayer = 1;
  renderBoard();
  showScreen('gameScreen');
}

function updateCategoryUI() {
  const selected = state.categories[state.activePlayer];
  document.querySelectorAll('.category-button').forEach((button) => {
    const active = button.dataset.category === selected;
    button.classList.toggle('selected', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('#categoryPrompt').textContent = selected
    ? `Zeptej se na ${categoryLabels[selected]}. Potom vyřaď neodpovídající pole kliknutím.`
    : 'Vyber kategorii otázky.';
}

function chooseCategory(category) {
  state.categories[state.activePlayer] = category;
  updateCategoryUI();
}

function renderBoard(focusId = null) {
  const player = state.activePlayer;
  const opponent = 3 - player;
  const closed = state.closed[player];
  document.querySelector('#turnStatus').textContent =
    `Hráč ${player} hádá postavu hráče ${opponent}`;
  document.querySelector('#switchTurnButton').textContent =
    `Předat tah hráči ${opponent}`;
  document.querySelector('#switchTurnButton').classList.toggle('hidden', state.completed.has(opponent));
  document.querySelector('#remainingCount').textContent = slots.length - closed.size;
  updateCategoryUI();

  const grid = document.querySelector('#boardGrid');
  grid.innerHTML = slots.map((id) => card(id, closed.has(id))).join('');
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => toggleCard(Number(button.dataset.id)));
  });
  if (focusId !== null) grid.querySelector(`[data-id="${focusId}"]`)?.focus();
}

function toggleCard(id) {
  const closed = state.closed[state.activePlayer];
  if (closed.has(id)) closed.delete(id);
  else closed.add(id);
  renderBoard(id);
}

function switchTurn() {
  const other = 3 - state.activePlayer;
  if (state.completed.has(other)) return;
  state.activePlayer = other;
  renderBoard();
  showScreen('gameScreen');
}

function renderGuessGrid() {
  const grid = document.querySelector('#guessGrid');
  const available = slots.filter((id) => !state.closed[state.activePlayer].has(id));
  grid.innerHTML = available.map((id) => card(id)).join('');
  document.querySelector('#guessEmpty').classList.toggle('hidden', available.length > 0);
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => makeGuess(Number(button.dataset.id)));
  });
}

function makeGuess(id) {
  const opponent = 3 - state.activePlayer;
  const secret = state.secrets[opponent];
  const won = id === secret;
  state.completed.add(state.activePlayer);
  document.querySelector('#resultKicker').textContent = won ? 'Správně!' : 'Tentokrát ne';
  document.querySelector('#resultTitle').textContent = won ? 'Přesně!' : 'Tohle pole to nebylo.';
  document.querySelector('#resultText').textContent = `Tajné bylo pole ${slotNumber(secret)}.`;
  document.querySelector('#revealedCharacter').innerHTML =
    `<span class="revealed-number" aria-label="Pole ${slotNumber(secret)}">${slotNumber(secret)}</span>`;
  document.querySelector('#playAgainButton').textContent = state.completed.size === 2
    ? 'Hrát znovu'
    : `Pokračovat jako hráč ${opponent}`;
  showScreen('resultScreen');
}

function continueAfterResult() {
  if (state.completed.size === 2) {
    reset();
    return;
  }
  state.activePlayer = 3 - state.activePlayer;
  renderBoard();
  showScreen('gameScreen');
}

function reset() {
  state.selectingPlayer = 1;
  state.activePlayer = 1;
  state.secrets[1] = null;
  state.secrets[2] = null;
  state.closed[1].clear();
  state.closed[2].clear();
  state.categories[1] = null;
  state.categories[2] = null;
  state.completed.clear();
  document.querySelector('#passButton').classList.add('hidden');
  showScreen('introScreen');
}

document.querySelector('#startButton').addEventListener('click', () => {
  reset();
  renderSecretGrid();
  showScreen('chooseScreen');
});
document.querySelector('#passButton').addEventListener('click', confirmSecret);
document.querySelectorAll('.category-button').forEach((button) => {
  button.addEventListener('click', () => chooseCategory(button.dataset.category));
});
document.querySelector('#switchTurnButton').addEventListener('click', switchTurn);
document.querySelector('#guessButton').addEventListener('click', () => {
  renderGuessGrid();
  showScreen('guessScreen');
});
document.querySelector('#backToBoard').addEventListener('click', () => showScreen('gameScreen'));
document.querySelector('#playAgainButton').addEventListener('click', continueAfterResult);
document.querySelector('#restartButton').addEventListener('click', reset);
