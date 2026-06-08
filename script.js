let order = [...Array(QUESTIONS.length).keys()];
let current = 0;
let score = 0;
let locked = false;
let answeredRounds = {};

function startGame() {
  order = [...Array(QUESTIONS.length).keys()];
  current = 0;
  score = 0;
  locked = false;
  answeredRounds = {};
  document.getElementById('home').style.display = 'none';
  document.getElementById('game').style.display = 'block';
  renderQuestion();
}

function shuffleAndStart() {
  order = [...Array(QUESTIONS.length).keys()].sort(() => Math.random() - 0.5);
  current = 0;
  score = 0;
  locked = false;
  answeredRounds = {};
  document.getElementById('home').style.display = 'none';
  document.getElementById('game').style.display = 'block';
  renderQuestion();
}

function norm(s) {
  return (s || '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCorrect(input, q) {
  const val = norm(input);
  const answers = [q.answer].concat(q.aliases || []);
  return answers.some(a => norm(a) === val);
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderQuestion() {
  locked = false;
  const q = QUESTIONS[order[current]];
  answeredRounds[q.round] = answeredRounds[q.round] || { score: 0, total: 0 };
  const pct = Math.round((current / QUESTIONS.length) * 100);

  let html = `<section class="panel vhs">
    <div class="topbar">
      <div><div class="round">${q.round}</div><strong>Question ${current + 1} / ${QUESTIONS.length}</strong></div>
      <div class="progress"><div style="width:${pct}%"></div></div>
      <div><strong>Score: ${score}</strong></div>
    </div>
    <div class="teletext">CEEFAX 302  SATURDAY FOOTBALL  //  NO INTERNET ALLOWED</div>
    <div class="qtext">${q.q}</div>`;

  if (q.type === 'mc') {
    html += `<div class="options">` + q.options.map(opt =>
      `<div class="option" data-answer="${escapeAttr(opt)}" onclick="chooseOption(this)">${opt}</div>`
    ).join('') + `</div>`;
  } else {
    html += `<input id="answerInput" placeholder="Type your answer..." onkeydown="if(event.key==='Enter') submitText()" />
             <button onclick="submitText()">LOCK IT IN</button>`;
  }

  html += `<div class="feedback" id="feedback"></div>
           <div id="nextArea"></div>
  </section>`;

  document.getElementById('game').innerHTML = html;
}

function chooseOption(el) {
  if (locked) return;
  locked = true;

  const q = QUESTIONS[order[current]];
  const opt = el.dataset.answer;
  const options = document.querySelectorAll('.option');

  options.forEach(o => {
    if (o.dataset.answer === q.answer) o.classList.add('correct');
  });

  if (opt === q.answer) {
    score++;
    answeredRounds[q.round].score++;
    el.classList.add('correct');
    document.getElementById('feedback').innerHTML = '<span class="correctText">Correct. Top bins.</span>';
  } else {
    el.classList.add('wrong');
    document.getElementById('feedback').innerHTML = '<span class="wrongText">Wrong.</span> Answer: ' + q.answer;
  }

  answeredRounds[q.round].total++;
  nextButton();
}

function submitText() {
  if (locked) return;
  locked = true;

  const q = QUESTIONS[order[current]];
  const val = document.getElementById('answerInput').value;

  if (isCorrect(val, q)) {
    score++;
    answeredRounds[q.round].score++;
    document.getElementById('feedback').innerHTML = '<span class="correctText">Correct. Crowd goes wild.</span>';
  } else {
    document.getElementById('feedback').innerHTML = '<span class="wrongText">Wrong.</span> Answer: ' + q.answer;
  }

  answeredRounds[q.round].total++;
  nextButton();
}

function nextButton() {
  const label = current === QUESTIONS.length - 1 ? 'FINAL WHISTLE' : 'NEXT QUESTION';
  document.getElementById('nextArea').innerHTML = `<button class="secondary" onclick="nextQuestion()">${label}</button>`;
}

function nextQuestion() {
  current++;
  if (current >= QUESTIONS.length) renderResult();
  else renderQuestion();
}

function rank() {
  const pct = score / QUESTIONS.length;

  if (pct >= .85) return ['👑 90s Football Oracle', 'You probably still remember Teletext page numbers.'];
  if (pct >= .65) return ['📺 Football Italia Addict', 'You had a replica shirt with a collar.'];
  if (pct >= .45) return ['🏟️ Season Ticket Holder', 'Strong Saturday memory bank.'];
  if (pct >= .25) return ['📻 Match of the Day Regular', 'A respectable nostalgia shift.'];

  return ['🍫 Half-Time Snack Runner', 'You brought the Snickers, at least.'];
}

function bestRound() {
  let best = 'Bedroom Wall';
  let bestPct = -1;

  for (const [r, v] of Object.entries(answeredRounds)) {
    if (v.total && v.score / v.total > bestPct) {
      bestPct = v.score / v.total;
      best = r;
    }
  }

  return best;
}

function renderResult() {
  const [title, desc] = rank();
  const pct = Math.round((score / QUESTIONS.length) * 100);

  const share = `⚽ THE LAST SATURDAY OF THE 90s\n\nScore: ${score}/${QUESTIONS.length} (${pct}%)\nRank: ${title}\nBest Round: ${bestRound()}\n\nCan you beat me?`;

  document.getElementById('game').innerHTML = `<section class="panel result vhs">
    <h2>FINAL WHISTLE</h2>
    <div class="bigscore">${score}/${QUESTIONS.length}</div>
    <h2>${title}</h2>
    <p>${desc}</p>
    <p><strong>Best round:</strong> ${bestRound()}</p>
    <div class="sharebox" id="shareText">${share}</div>
    <button onclick="copyShare()">COPY RESULT</button>
    <button class="secondary" onclick="nativeShare()">SHARE</button>
    <button class="ghost" onclick="startGame()">PLAY AGAIN</button>
  </section>`;
}

function copyShare() {
  const txt = document.getElementById('shareText').textContent;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).then(() => alert('Result copied!'));
  } else {
    alert(txt);
  }
}

function nativeShare() {
  const txt = document.getElementById('shareText').textContent;

  if (navigator.share) {
    navigator.share({ text: txt });
  } else {
    copyShare();
  }
}
