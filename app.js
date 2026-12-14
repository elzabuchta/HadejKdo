// Čísla dočasně zastupují postavy, které budou do hry dodané později.
const slots = Array.from({ length: 24 }, (_, index) => index + 1);
const screens = document.querySelectorAll('.screen');
const state = { secret: null, closed: new Set() };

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
  const grid = document.querySelector('#secretGrid');
  grid.innerHTML = slots.map((id) => card(id, false, state.secret === id)).join('');
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => selectSecret(Number(button.dataset.id)));
  });
}

function selectSecret(id) {
  state.secret = id;
  document.querySelectorAll('#secretGrid .blank-card').forEach((button) => {
    const selected = Number(button.dataset.id) === id;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('#passButton').classList.remove('hidden');
}

function renderBoard(focusId = null) {
  const grid = document.querySelector('#boardGrid');
  grid.innerHTML = slots.map((id) => card(id, state.closed.has(id))).join('');
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => toggleCard(Number(button.dataset.id)));
  });
  document.querySelector('#remainingCount').textContent = slots.length - state.closed.size;
  if (focusId !== null) grid.querySelector(`[data-id="${focusId}"]`)?.focus();
}

function toggleCard(id) {
  if (state.closed.has(id)) state.closed.delete(id);
  else state.closed.add(id);
  renderBoard(id);
}

function renderGuessGrid() {
  const grid = document.querySelector('#guessGrid');
  const available = slots.filter((id) => !state.closed.has(id));
  grid.innerHTML = available.map((id) => card(id)).join('');
  document.querySelector('#guessEmpty').classList.toggle('hidden', available.length > 0);
  grid.querySelectorAll('.blank-card').forEach((button) => {
    button.addEventListener('click', () => makeGuess(Number(button.dataset.id)));
  });
}

function makeGuess(id) {
  const won = id === state.secret;
  document.querySelector('#resultKicker').textContent = won ? 'Správně!' : 'Tentokrát ne';
  document.querySelector('#resultTitle').textContent = won ? 'Přesně!' : 'Tohle pole to nebylo.';
  document.querySelector('#resultText').textContent = `Tajné bylo pole ${slotNumber(state.secret)}.`;
  document.querySelector('#revealedCharacter').innerHTML =
    `<span class="revealed-number" aria-label="Pole ${slotNumber(state.secret)}">${slotNumber(state.secret)}</span>`;
  showScreen('resultScreen');
}

function reset() {
  state.secret = null;
  state.closed.clear();
  document.querySelector('#passButton').classList.add('hidden');
  showScreen('introScreen');
}

document.querySelector('#startButton').addEventListener('click', () => {
  renderSecretGrid();
  showScreen('chooseScreen');
});
document.querySelector('#passButton').addEventListener('click', () => showScreen('passScreen'));
document.querySelector('#openBoardButton').addEventListener('click', () => {
  renderBoard();
  showScreen('gameScreen');
});
document.querySelector('#guessButton').addEventListener('click', () => {
  renderGuessGrid();
  showScreen('guessScreen');
});
document.querySelector('#backToBoard').addEventListener('click', () => showScreen('gameScreen'));
document.querySelector('#playAgainButton').addEventListener('click', reset);
document.querySelector('#restartButton').addEventListener('click', reset);
