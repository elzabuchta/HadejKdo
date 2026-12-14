const characters = [
  { name: 'Adéla', skin: '#f6c19c', skinTone: 'light', hair: '#65442f', hairColor: 'brown', hairLength: 'long', eyes: '#3588d2', eyeColor: 'blue', glasses: false, jewelry: true, beard: false },
  { name: 'Bohdan', skin: '#d89268', skinTone: 'medium', hair: '#211d24', hairColor: 'black', hairLength: 'short', eyes: '#744221', eyeColor: 'brown', glasses: true, jewelry: false, beard: true },
  { name: 'Cecílie', skin: '#f2b38a', skinTone: 'light', hair: '#d96045', hairColor: 'red', hairLength: 'medium', eyes: '#428a61', eyeColor: 'green', glasses: false, jewelry: true, beard: false },
  { name: 'David', skin: '#f0c3a3', skinTone: 'light', hair: '#563a2c', hairColor: 'brown', hairLength: 'short', eyes: '#64748b', eyeColor: 'gray', glasses: false, jewelry: false, beard: true },
  { name: 'Eliška', skin: '#9d5f43', skinTone: 'dark', hair: '#201d26', hairColor: 'black', hairLength: 'long', eyes: '#744221', eyeColor: 'brown', glasses: true, jewelry: true, beard: false },
  { name: 'Filip', skin: '#c9825d', skinTone: 'medium', hair: '#bd7c32', hairColor: 'blonde', hairLength: 'short', eyes: '#3588d2', eyeColor: 'blue', glasses: false, jewelry: false, beard: false },
  { name: 'Gabriela', skin: '#eab18e', skinTone: 'light', hair: '#efbd3e', hairColor: 'blonde', hairLength: 'long', eyes: '#428a61', eyeColor: 'green', glasses: false, jewelry: true, beard: false },
  { name: 'Hugo', skin: '#7e4a39', skinTone: 'dark', hair: '#17191d', hairColor: 'black', hairLength: 'short', eyes: '#64748b', eyeColor: 'gray', glasses: true, jewelry: false, beard: true },
  { name: 'Irena', skin: '#d89473', skinTone: 'medium', hair: '#70432f', hairColor: 'brown', hairLength: 'medium', eyes: '#3588d2', eyeColor: 'blue', glasses: false, jewelry: false, beard: false },
  { name: 'Jakub', skin: '#e8b591', skinTone: 'light', hair: '#a65736', hairColor: 'red', hairLength: 'medium', eyes: '#744221', eyeColor: 'brown', glasses: false, jewelry: false, beard: true },
  { name: 'Karolína', skin: '#8c533b', skinTone: 'dark', hair: '#3b2931', hairColor: 'black', hairLength: 'long', eyes: '#428a61', eyeColor: 'green', glasses: true, jewelry: true, beard: false },
  { name: 'Lukáš', skin: '#f0bf9d', skinTone: 'light', hair: '#342832', hairColor: 'black', hairLength: 'short', eyes: '#744221', eyeColor: 'brown', glasses: false, jewelry: false, beard: false }
];

const questions = [
  { id: 'shortHair', label: 'Má krátké vlasy?', test: (person) => person.hairLength === 'short' },
  { id: 'mediumHair', label: 'Má vlasy po ramena?', test: (person) => person.hairLength === 'medium' },
  { id: 'longHair', label: 'Má dlouhé vlasy?', test: (person) => person.hairLength === 'long' },
  { id: 'blackHair', label: 'Má černé vlasy?', test: (person) => person.hairColor === 'black' },
  { id: 'brownHair', label: 'Má hnědé vlasy?', test: (person) => person.hairColor === 'brown' },
  { id: 'blondeHair', label: 'Má blond vlasy?', test: (person) => person.hairColor === 'blonde' },
  { id: 'redHair', label: 'Má zrzavé vlasy?', test: (person) => person.hairColor === 'red' },
  { id: 'lightSkin', label: 'Má světlý odstín pleti?', test: (person) => person.skinTone === 'light' },
  { id: 'mediumSkin', label: 'Má střední odstín pleti?', test: (person) => person.skinTone === 'medium' },
  { id: 'darkSkin', label: 'Má tmavší odstín pleti?', test: (person) => person.skinTone === 'dark' },
  { id: 'jewelry', label: 'Nosí šperky nebo náušnice?', test: (person) => person.jewelry },
  { id: 'beard', label: 'Má vousy?', test: (person) => person.beard },
  { id: 'brownEyes', label: 'Má hnědé oči?', test: (person) => person.eyeColor === 'brown' },
  { id: 'blueEyes', label: 'Má modré oči?', test: (person) => person.eyeColor === 'blue' },
  { id: 'greenEyes', label: 'Má zelené oči?', test: (person) => person.eyeColor === 'green' },
  { id: 'grayEyes', label: 'Má šedé oči?', test: (person) => person.eyeColor === 'gray' },
  { id: 'glasses', label: 'Nosí brýle?', test: (person) => person.glasses }
];

const screens = document.querySelectorAll('.screen');
const state = { secret: null, eliminated: new Set(), manuallyClosed: new Set(), question: null, lastAnswer: '' };

function showScreen(id) {
  screens.forEach((screen) => screen.classList.toggle('active', screen.id === id));
  document.body.dataset.screen = id;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function avatar(person, large = false) {
  const classes = [
    'avatar',
    large && 'avatar-large',
    `hair-${person.hairLength}`,
    person.glasses && 'glasses',
    person.jewelry && 'earrings',
    person.beard && 'beard'
  ].filter(Boolean).join(' ');
  return `<div class="${classes}" style="--skin:${person.skin};--hair:${person.hair};--eye-color:${person.eyes}" aria-hidden="true"><i class="hair-side hair-left"></i><i class="hair-side hair-right"></i><i class="eyes"></i>${person.jewelry ? '<i class="ear"></i>' : ''}</div>`;
}

function card(person, extra = '') {
  return `<button class="character-card ${extra}" type="button" data-name="${person.name}" aria-label="${person.name}">${avatar(person)}<span class="card-name">${person.name}</span></button>`;
}

function renderSecretGrid() {
  document.querySelector('#secretGrid').innerHTML = characters.map((person) => card(person)).join('');
  document.querySelectorAll('#secretGrid .character-card').forEach((button) => {
    button.addEventListener('click', () => selectSecret(button.dataset.name));
  });
}

function selectSecret(name) {
  state.secret = characters.find((person) => person.name === name);
  document.querySelectorAll('#secretGrid .character-card').forEach((button) => {
    button.classList.toggle('selected', button.dataset.name === name);
  });
  document.querySelector('#passButton').classList.remove('hidden');
}

function renderBoard() {
  document.querySelector('#boardGrid').innerHTML = characters.map((person) => {
    const closed = state.eliminated.has(person.name) || state.manuallyClosed.has(person.name);
    return card(person, closed ? 'closed' : '');
  }).join('');
  document.querySelectorAll('#boardGrid .character-card').forEach((button) => {
    button.addEventListener('click', () => toggleCard(button.dataset.name));
  });
  const closedCount = new Set([...state.eliminated, ...state.manuallyClosed]).size;
  document.querySelector('#remainingCount').textContent = characters.length - closedCount;
  document.querySelector('#lastAnswer').textContent = state.lastAnswer || 'Zatím nebyla položena žádná otázka.';
}

function toggleCard(name) {
  if (state.eliminated.has(name)) return;
  if (state.manuallyClosed.has(name)) state.manuallyClosed.delete(name);
  else state.manuallyClosed.add(name);
  renderBoard();
}

function renderGuessGrid() {
  document.querySelector('#guessGrid').innerHTML = characters
    .filter((person) => !state.eliminated.has(person.name) && !state.manuallyClosed.has(person.name))
    .map((person) => card(person)).join('');
  document.querySelectorAll('#guessGrid .character-card').forEach((button) => {
    button.addEventListener('click', () => makeGuess(button.dataset.name));
  });
}

function askQuestion() {
  state.question = questions.find((question) => question.id === document.querySelector('#questionSelect').value);
  if (!state.question) return;
  document.querySelector('#answerTitle').textContent = state.question.label;
  document.querySelector('#answerResult').classList.add('hidden');
  document.querySelector('#returnToBoardButton').classList.add('hidden');
  document.querySelector('#revealAnswerButton').classList.remove('hidden');
  showScreen('answerScreen');
}

function revealAnswer() {
  const answer = state.question.test(state.secret);
  state.lastAnswer = `${state.question.label} — ${answer ? 'ANO' : 'NE'}.`;
  for (const person of characters) {
    if (state.question.test(person) !== answer) state.eliminated.add(person.name);
  }
  const closedCount = new Set([...state.eliminated, ...state.manuallyClosed]).size;
  const remaining = characters.length - closedCount;
  const result = document.querySelector('#answerResult');
  result.innerHTML = `<strong>${answer ? 'ANO' : 'NE'}</strong><span>Nesouhlasící karty se zaklaply. Zbývá ${remaining} ${remaining === 1 ? 'postava' : remaining < 5 ? 'postavy' : 'postav'}.</span>`;
  result.classList.remove('hidden');
  document.querySelector('#revealAnswerButton').classList.add('hidden');
  document.querySelector('#returnToBoardButton').classList.remove('hidden');
}

function makeGuess(name) {
  const won = name === state.secret.name;
  document.querySelector('#resultEmoji').textContent = won ? '🎉' : '🕵️';
  document.querySelector('#resultKicker').textContent = won ? 'Správně!' : 'Tentokrát ne';
  document.querySelector('#resultTitle').textContent = won ? 'Skvělý odhad.' : `Správná postava byla ${state.secret.name}.`;
  document.querySelector('#resultText').textContent = won
    ? `Ano, ${state.secret.name} byla tajnou postavou. Chceš si role prohodit?`
    : 'Tímto tipem kolo končí. Zkusíte další?';
  document.querySelector('#revealedCharacter').innerHTML = `${avatar(state.secret, true)}<span class="card-name">${state.secret.name}</span>`;
  showScreen('resultScreen');
}

function reset() {
  state.secret = null;
  state.eliminated.clear();
  state.manuallyClosed.clear();
  state.question = null;
  state.lastAnswer = '';
  document.querySelector('#passButton').classList.add('hidden');
  document.querySelector('#roundStatus').textContent = 'Hra pro dva u jednoho zařízení';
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
document.querySelector('#askButton').addEventListener('click', askQuestion);
document.querySelector('#revealAnswerButton').addEventListener('click', revealAnswer);
document.querySelector('#returnToBoardButton').addEventListener('click', () => {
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
