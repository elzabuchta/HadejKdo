Warning: fileText was declared with const; use let for reassignable variables.
const characters = [
  { name: 'Adéla', skin: '#f6c19c', hair: '#51352a', glasses: false, earrings: true, beard: false, accessory: false },
  { name: 'Bohdan', skin: '#d89268', hair: '#28222d', glasses: true, earrings: false, beard: true, accessory: false },
  { name: 'Cecílie', skin: '#f2b38a', hair: '#d96045', glasses: false, earrings: true, beard: false, accessory: true },
  { name: 'David', skin: '#f0c3a3', hair: '#3d2b20', glasses: false, earrings: false, beard: true, accessory: false },
  { name: 'Eliška', skin: '#9d5f43', hair: '#1f2029', glasses: true, earrings: true, beard: false, accessory: false },
  { name: 'Filip', skin: '#c9825d', hair: '#79451e', glasses: false, earrings: false, beard: false, accessory: true },
  { name: 'Gabriela', skin: '#eab18e', hair: '#f2bb2e', glasses: false, earrings: true, beard: false, accessory: false },
  { name: 'Hugo', skin: '#7e4a39', hair: '#17191d', glasses: true, earrings: false, beard: true, accessory: false },
  { name: 'Irena', skin: '#d89473', hair: '#583128', glasses: false, earrings: false, beard: false, accessory: true },
  { name: 'Jakub', skin: '#e8b591', hair: '#a65736', glasses: false, earrings: false, beard: true, accessory: false },
  { name: 'Karolína', skin: '#8c533b', hair: '#3b2931', glasses: true, earrings: true, beard: false, accessory: false },
  { name: 'Lukáš', skin: '#f0bf9d', hair: '#2f2430', glasses: false, earrings: false, beard: false, accessory: true }
];

const screens = document.querySelectorAll('.screen');
const state = { secret: null, closed: new Set(), question: null };
const questionLabels = { hair: 'Má postava tmavé vlasy?', glasses: 'Má postava brýle?', earrings: 'Má postava náušnice?', beard: 'Má postava vousy?', accessory: 'Má nějaký doplněk?', skin: 'Má tmavší odstín pleti?' };

function showScreen(id) { screens.forEach((screen) => screen.classList.toggle('active', screen.id === id)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
function avatar(person, large = false) { const classes = ['avatar', large && 'avatar-large', person.glasses && 'glasses', person.earrings && 'earrings', person.beard && 'beard', person.accessory && 'accessory'].filter(Boolean).join(' '); return `<div class="${classes}" style="--skin:${person.skin};--hair:${person.hair}"><i class="eyes"></i>${person.earrings ? '<i class="ear"></i>' : ''}${person.accessory ? '<i class="hat"></i>' : ''}</div>`; }
function card(person, extra = '') { return `<button class="character-card ${extra}" type="button" data-name="${person.name}" aria-label="${person.name}">${avatar(person)}<span class="card-name">${person.name}</span></button>`; }
function renderSecretGrid() { document.querySelector('#secretGrid').innerHTML = characters.map((person) => card(person)).join(''); document.querySelectorAll('#secretGrid .character-card').forEach((button) => button.addEventListener('click', () => selectSecret(button.dataset.name))); }
function selectSecret(name) { state.secret = characters.find((person) => person.name === name); document.querySelectorAll('#secretGrid .character-card').forEach((button) => button.classList.toggle('selected', button.dataset.name === name)); document.querySelector('#passButton').classList.remove('hidden'); }
function renderBoard() { document.querySelector('#boardGrid').innerHTML = characters.map((person) => card(person, state.closed.has(person.name) ? 'closed' : '')).join(''); document.querySelectorAll('#boardGrid .character-card').forEach((button) => button.addEventListener('click', () => toggleCard(button.dataset.name))); document.querySelector('#remainingCount').textContent = characters.length - state.closed.size; }
function toggleCard(name) { state.closed.has(name) ? state.closed.delete(name) : state.closed.add(name); renderBoard(); }
function renderGuessGrid() { document.querySelector('#guessGrid').innerHTML = characters.map((person) => card(person)).join(''); document.querySelectorAll('#guessGrid .character-card').forEach((button) => button.addEventListener('click', () => makeGuess(button.dataset.name))); }
function askQuestion() { state.question = document.querySelector('#questionSelect').value; document.querySelector('#answerTitle').textContent = questionLabels[state.question]; showScreen('answerScreen'); }
function answerQuestion(answer) { const value = state.question === 'hair' ? ['#51352a','#28222d','#3d2b20','#1f2029','#79451e','#583128','#a65736','#3b2931','#2f2430'].includes(state.secret.hair) : state.secret[state.question]; const isCorrect = value === answer; const text = `${answer ? 'Ano' : 'Ne'} — odpověď zní ${isCorrect ? 'pravda' : 'nepravda'}. Hráč 2, můžeš dál vyřazovat karty.`; document.querySelector('#roundStatus').textContent = text; showScreen('gameScreen'); }
function makeGuess(name) { const won = name === state.secret.name; document.querySelector('#resultEmoji').textContent = won ? '🎉' : '🕵️'; document.querySelector('#resultKicker').textContent = won ? 'Správně!' : 'Tentokrát ne'; document.querySelector('#resultTitle').textContent = won ? 'Skvělý odhad.' : `Správná postava byla ${state.secret.name}.`; document.querySelector('#resultText').textContent = won ? `Ano, ${state.secret.name} byla tajnou postavou. Chceš si role prohodit?` : 'Příště si nech ještě jednu otázku v záloze.'; document.querySelector('#revealedCharacter').innerHTML = `${avatar(state.secret, true)}<span class="card-name">${state.secret.name}</span>`; showScreen('resultScreen'); }
function reset() { state.secret = null; state.closed.clear(); state.question = null; document.querySelector('#passButton').classList.add('hidden'); document.querySelector('#roundStatus').textContent = 'Hra pro dva u jednoho zařízení'; showScreen('introScreen'); }

document.querySelector('#startButton').addEventListener('click', () => { renderSecretGrid(); showScreen('chooseScreen'); });
document.querySelector('#passButton').addEventListener('click', () => showScreen('passScreen'));
document.querySelector('#openBoardButton').addEventListener('click', () => { renderBoard(); showScreen('gameScreen'); });
document.querySelector('#askButton').addEventListener('click', askQuestion);
document.querySelector('#yesButton').addEventListener('click', () => answerQuestion(true));
document.querySelector('#noButton').addEventListener('click', () => answerQuestion(false));
document.querySelector('#guessButton').addEventListener('click', () => { renderGuessGrid(); showScreen('guessScreen'); });
document.querySelector('#backToBoard').addEventListener('click', () => showScreen('gameScreen'));
document.querySelector('#playAgainButton').addEventListener('click', reset);
document.querySelector('#restartButton').addEventListener('click', reset);
