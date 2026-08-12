const challenge = document.querySelector('#challenge');
const progress = document.querySelector('#progress');
const label = document.querySelector('#challenge-label');
const stickers = document.querySelector('#stickers');
const count = document.querySelector('#sticker-count');
const toast = document.querySelector('#toast');
const storageKey = 'lils-21st-secret-vault-progress';
let level = Number.parseInt(localStorage.getItem(storageKey) || '0', 10);
let scratchAttempts = 0;
const icons = ['🎀','💗','🐾','🧋','🍟','🎰','💨','🤪','🚗','👓','😛','2️⃣1️⃣','💀','🛎️','✨','🎮','🎉','🔐','🌷','🎟️','💌'];
const imageUrls = {
  foid: 'https://i.etsystatic.com/24640459/r/il/b73910/7715820014/il_1080xN.7715820014_71l3.jpg',
  blue: 'https://bluemoji.io/cdn-proxy/646218c67da47160c64a84d5/698d092dd8258f521068e48f_101.png',
  league: 'https://brandingstyleguides.com/wp-content/guidelines/2025/03/leagueOfLegends.jpg'
};
const secrets = [
  { title:'Boop Authorization', text:'The vault is checking whether you are legally Lil. Boop the extremely pink button.', button:'BOOP IT', reward:'Access granted: birthday girl is certified pretty.' },
  { title:'Catch the Heart', text:'A heart escaped because it heard you were 21. Catch it before it gets dramatic.', type:'heart', reward:'Achievement unlocked: dangerously pretty in an outfit AND pajamas.' },
  { title:'Sprigatito Signal', text:'Sprigatito left a deep-green pawprint at one edge of this window. Find it.', type:'paw', reward:'Sprigatito has been located. It says: mrrp. Extremely wise.' },
  { title:'Big-Back Starter Pack', text:'Which item belongs in Lil’s elite birthday starter pack?', choices:['Plain celery','Matcha / boba','Unsalted rice cake'], correct:1, reward:'Correct. Big-back energy detected. Respectfully.' },
  { title:'Feed Korilakkuma', text:'Korilakkuma needs a snack. Tap fries, then boba, then pizza roll.', type:'food', reward:'Korilakkuma has been fed. Civilization survives another day.' },
  { title:'Big Back Scratch-Off', text:'Reveal all nine tiles. Get three matching snacks in any line to win a scientifically legitimate birthday jackpot.', type:'scratch', reward:'JACKPOT! Lil won three matching snacks and the right to request a treat.' },
  { title:'Gremlin Mode', text:'This button says “do not press three times.” That sounds legally binding.', type:'triple', reward:'CRUSTY MUSTY DUSTY MODE ACTIVATED. Gremlin gas attack successfully deployed.' },
  { title:'Meme Hand Signs', text:'Tap the correct maximum-dumbness sequence: tongue, fist, hands-out.', type:'meme', reward:'Meme combo achieved. The group chat is in ruins.' },
  { title:'Driving Certificate', text:'What made the first hangout so memorable?', choices:['James had flawless driving','James was very smooth','All of the above, but lying'], correct:2, reward:'Certificate issued: survived early James driving and had a cute date anyway.' },
  { title:'Foid Detector', text:'Long-press the pink glasses sticker. It looks suspiciously familiar.', type:'hold', reward:'FOID DETECTED. Pink-nose glasses mascot has entered the chat.' },
  { title:'Cursed Emoji Portal', text:'Tap the cursed little face. You know you want to.', type:'blue', reward:'CURSED EMOJI JUMPSCARE. You have been mildly blue-emoji’d.' },
  { title:'Level 21', text:'Tap the number that belongs on a very cute birthday vault.', choices:['18','21','99'], correct:1, reward:'LEVEL 21: cute, funny, brave, and somehow still a chud.' },
  { title:'Historic Fart Inquiry', text:'Who turned the first pick-up attempt into an unforgettable fart incident?', choices:['Lil, obviously','James, unfortunately','A mysterious third party'], correct:1, reward:'Historical records confirm: Nerd did it. Several times, apparently.' },
  { title:'Waiter Summon', text:'Ring for your anniversary patio waiter.', type:'bell', reward:'Ding! Tonight’s specials: fairy lights, snacks, a blanket, and being adored.' },
  { title:'Fictional-Crush Alert', text:'Choose the emergency response for muscular, kind twinks.', choices:['Ignore it','Respectfully panic','Talk about League'], correct:1, reward:'Correct response. Kyo, Zuko, Eren, Gojo, Loid, Astarion, and Nightwing have been notified.' },
  { title:'Anti-League Protocol', text:'Bully the League player by tapping the banned logo.', type:'league', reward:'Victory! You bullied a League player. +10 girlfriend XP.' },
  { title:'Birthday Launch', text:'Shake your phone for a birthday wish. If your browser is dramatic, use the backup.', button:'LAUNCH WISH', reward:'Birthday wish successfully launched into the universe.' },
  { title:'Emoji Password', text:'Tap: Sprigatito + boba + heart.', type:'password', reward:'Password accepted. Lil is officially one of James’s favorite people ever.' },
  { title:'Brave-Girly Badge', text:'Pick the thing Lil does even when it might feel awkward.', choices:['Reach out to people','Never try anything new','Only hide in a cave'], correct:0, reward:'Brave-girly badge unlocked. I admire that you reach out, try, and show up.' },
  { title:'Date Coupon Printer', text:'Pick a coupon. Hint: the final option is locked until James plans the date.', type:'coupon', reward:'Coupon printed. James has been assigned the sacred duty of planning you an epic date.' },
  { title:'Final Letter', text:'The last lock needs one very deliberate tap.', button:'OPEN WITH LOVE', reward:'The vault is open, Lil.' }
];

function init() {
  level = Number.isFinite(level) ? Math.min(Math.max(level, 0), 21) : 0;
  stickers.innerHTML = icons.map((icon, i) => `<div class="sticker ${i < level ? 'unlocked' : ''}" id="s${i}">${i < level ? icon : i + 1}</div>`).join('');
  count.textContent = `${level} / 21`;
  if (level === 21) showLetter(); else render();
}
function button(text, cls = 'action') { return `<button class="${cls}" type="button">${text}</button>`; }
function picture(url, alt, extra = '') { return `<button class="image-button ${extra}" type="button"><img src="${url}" alt="${alt}" /></button>`; }
function render() {
  const s = secrets[level];
  label.textContent = `secret_${String(level + 1).padStart(2, '0')}.exe`;
  progress.textContent = `secret ${level + 1} / 21`;
  let ui = `<h2>${s.title}</h2><p>${s.text}</p>`;
  if (s.choices) ui += `<div class="options">${s.choices.map((x, i) => button(x, `choice choice-${i}`)).join('')}</div>`;
  else if (s.type === 'heart') ui += `<button class="target heart-runner" type="button">💗</button><p class="hint">it is very fast for something with no legs</p>`;
  else if (s.type === 'paw') ui += `<button class="target paw paw-runner" type="button">🐾</button><p class="hint">it only likes the corners</p>`;
  else if (s.type === 'food') ui += `<div class="food-puzzle"><div class="kori" aria-hidden="true"><div class="kori-ear left"></div><div class="kori-ear right"></div><div class="kori-face"><i></i><i></i><b></b></div></div><div><div class="food-row">${['🍟','🧋','🍕','🥦'].map((x,i) => `<button class="food" data-food="${i}" type="button">${x}</button>`).join('')}</div><p class="hint" id="food-hint">snack sequence: _ _ _</p></div></div>`;
  else if (s.type === 'scratch') ui += scratchUi();
  else if (s.type === 'triple') ui += button('DO NOT PRESS', 'action triple');
  else if (s.type === 'meme') ui += `<div class="emoji-row">${['😛','🤜','👐','💀'].map((x,i) => `<button class="food" data-meme="${i}" type="button">${x}</button>`).join('')}</div><p class="hint" id="meme-hint">combo: _ _ _</p>`;
  else if (s.type === 'hold') ui += `${picture(imageUrls.foid, 'Pink glasses character', 'hold-image')}<p class="hint">hold for one second</p>`;
  else if (s.type === 'blue') ui += picture(imageUrls.blue, 'Cursed blue emoji', 'blue-image');
  else if (s.type === 'league') ui += picture(imageUrls.league, 'League of Legends logo with a red X', 'league-image');
  else if (s.type === 'bell') ui += '<button class="bell-button" type="button" aria-label="Ring the waiter bell">🔔</button><p class="hint">tap to summon waiter James</p>';
  else if (s.type === 'password') ui += `<div class="emoji-row">${['💗','🧋','🐱','🍟','✨'].map((x,i) => `<button class="food" data-key="${i}" type="button">${x}</button>`).join('')}</div><p class="hint" id="key-hint">password: _ _ _</p>`;
  else if (s.type === 'coupon') ui += `<div class="options">${['Make James plan an absurdly cute date','Force Jam Jam to make an elite itinerary','James plans a date, but make it Pinterest-coded','Assign Nerd boyfriend date-planning duty','🔒 Lil picks it: James takes her wherever she wants'].map((x,i) => button(x, `coupon coupon-${i}`)).join('')}</div>`;
  else ui += button(s.button);
  challenge.innerHTML = ui;
  bind(s);
}
function scratchUi() {
  const losingBoard = ['🍟','🧋','🍕','🧋','🍕','🍟','🍟','🍟','🧋'];
  const winningBoard = ['🍟','🍟','🍟','🧋','🍕','🧋','🍕','🧋','🍕'];
  const snacks = scratchAttempts === 0 ? losingBoard : winningBoard;
  return `<div class="scratch-grid">${snacks.map((x,i) => `<div class="scratch-slot"><span aria-hidden="true">${x}</span><button class="scratch-cell" data-scratch="${x}" data-index="${i}" type="button" aria-label="Scratch tile ${i + 1}"></button></div>`).join('')}</div><p class="hint">reveal all tiles — match a row, column, or diagonal</p>`;
}
function bind(s) {
  if (s.choices) document.querySelectorAll('.choice').forEach((b,i) => b.onclick = () => i === s.correct ? unlock() : tell('Wrong answer. Very Lil behavior. Try again.'));
  else if (s.type === 'food') {
    let seq = [];
    document.querySelectorAll('[data-food]').forEach(b => b.onclick = () => { seq.push(+b.dataset.food); document.querySelector('#food-hint').textContent = `snack sequence: ${seq.map(() => '✓').join(' ')}`; if (seq.join() === '0,1,2') unlock(); else if (seq.length === 3) { seq = []; tell('Korilakkuma looked confused. Reset and try again.'); } });
  } else if (s.type === 'heart') evasiveHeart();
  else if (s.type === 'paw') cornerPaw();
  else if (s.type === 'scratch') scratchGame();
  else if (s.type === 'triple') { let n = 0; document.querySelector('.triple').onclick = () => { n++; document.querySelector('.triple').textContent = `${3-n} more press${3-n === 1 ? '' : 'es'}...`; if (n === 3) unlock(); }; }
  else if (s.type === 'meme') comboGame('[data-meme]', 'meme-hint', '0,1,2', 'Incorrect hand sign. Begin the ritual again.');
  else if (s.type === 'hold') longPress(document.querySelector('.hold-image'));
  else if (s.type === 'blue') document.querySelector('.blue-image').onclick = unlock;
  else if (s.type === 'league') document.querySelector('.league-image').onclick = unlock;
  else if (s.type === 'bell') {
    const bell = document.querySelector('.bell-button');
    bell.onclick = () => { bell.classList.add('rang'); bell.addEventListener('animationend', unlock, { once:true }); };
  }
  else if (s.type === 'password') comboGame('[data-key]', 'key-hint', '2,1,0', 'Close! Sprigatito, drink, heart.');
  else if (s.type === 'coupon') document.querySelectorAll('.coupon').forEach((b,i) => b.onclick = () => { if (i === 4) return tell('That coupon is locked. Make James do his duty first.'); tell('Coupon printed: James has been assigned date-planning duty.'); unlock(); });
  else document.querySelector('.challenge button').onclick = unlock;
}
function evasiveHeart() {
  const heart = document.querySelector('.heart-runner'); let bounces = 0;
  const move = () => { const maxX = challenge.clientWidth - 85, maxY = challenge.clientHeight - 85; heart.style.left = `${10 + Math.random() * Math.max(1,maxX - 10)}px`; heart.style.top = `${92 + Math.random() * Math.max(1,maxY - 92)}px`; };
  move();
  heart.onclick = () => { bounces++; if (bounces < 6) { move(); tell('It bounced away!'); } else unlock(); };
}
function cornerPaw() {
  const paw = document.querySelector('.paw-runner');
  const place = () => { const right = Math.max(10, challenge.clientWidth - 86), bottom = Math.max(150, challenge.clientHeight - 85); const corners = [[10,90],[right,90],[10,bottom],[right,bottom]]; const [x,y] = corners[Math.floor(Math.random() * corners.length)]; paw.style.left = `${x}px`; paw.style.top = `${y}px`; };
  place(); paw.onclick = unlock;
}
function scratchGame() {
  const revealed = [];
  document.querySelectorAll('[data-scratch]').forEach(b => b.onclick = () => { if (b.classList.contains('revealed')) return; b.classList.add('revealed'); revealed[+b.dataset.index] = b.dataset.scratch; if (revealed.filter(Boolean).length !== 9) return; const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]; if (lines.some(line => line.every(i => revealed[i] === revealed[line[0]]))) { scratchAttempts = 0; setTimeout(unlock, 700); } else { scratchAttempts = 1; tell('No three-in-a-row. This machine is rigged. Re-dealing...'); setTimeout(render,1800); } });
}
function comboGame(selector, hintId, correct, failure) { let combo = []; document.querySelectorAll(selector).forEach(b => b.onclick = () => { combo.push(+b.dataset[selector.includes('meme') ? 'meme' : 'key']); document.querySelector(`#${hintId}`).textContent = `${hintId === 'meme-hint' ? 'combo' : 'password'}: ${combo.map(() => '✦').join(' ')}`; if (combo.join() === correct) unlock(); else if (combo.length === 3) { combo = []; tell(failure); } }); }
function longPress(el) { let timer; el.onpointerdown = () => timer = setTimeout(unlock,900); el.onpointerup = el.onpointerleave = () => clearTimeout(timer); }
function unlock() { const s = secrets[level]; document.querySelector(`#s${level}`).classList.add('unlocked'); document.querySelector(`#s${level}`).textContent = icons[level]; level++; localStorage.setItem(storageKey, String(level)); count.textContent = `${level} / 21`; confetti(); tell(s.reward); if (level === 21) { setTimeout(showLetter,800); return; } setTimeout(render,900); }
function tell(msg) { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tell.timeout); tell.timeout = setTimeout(() => toast.classList.remove('show'),10000); }
toast.onclick = () => toast.classList.remove('show');
function confetti() { for (let i = 0; i < 28; i++) { const x = document.createElement('i'); x.textContent = ['✦','♥','✧'][i % 3]; x.style.cssText = `position:fixed;z-index:9;left:${Math.random()*100}vw;top:-25px;color:${['#ff76ad','#a88ade','#e6b83f'][i%3]};font-size:${12+Math.random()*15}px;animation:fall ${1.7+Math.random()}s linear forwards;`; document.body.append(x); setTimeout(() => x.remove(),3000); } }
function showLetter() { progress.textContent = 'vault complete: 21 / 21'; challenge.innerHTML = '<h2>Vault Complete ♡</h2><p>Lil, you collected every secret. There is one last thing waiting below.</p><button class="action" id="reset" type="button">Reset the vault</button>'; document.querySelector('#reset').onclick = () => { localStorage.removeItem(storageKey); level = 0; document.querySelector('#letter').classList.add('hidden'); init(); }; const box = document.querySelector('#letter'); box.classList.remove('hidden'); box.innerHTML = '<h2>For my Lil,</h2>'; box.scrollIntoView({behavior:'smooth', block:'start'}); const lines = ["Happy 21st birthday, girly. I wanted to make you something a little silly and a little cute because you deserve things that were made with you in mind.","I think about you every day. Even when things are rough, I miss you and I want to make you happy. My life would feel very different without you in it.","I admire how you reach out to people, try things that might feel embarrassing, and how you try to understand the things I care about—even when it means enduring nerd activities.","I think you are beautiful when you dress up, beautiful in pajamas, and beautiful in every version you try to argue with me about. You are genuinely so important to me.","I appreciate how hard you are trying—for yourself and for us. I love you very much, Lil. If my entire life was simply us together, loving each other and making memories, that would be all I’d ever want. Happy birthday. Love, James."]; let i = 0; const next = () => { if (i >= lines.length) return; const p = document.createElement('p'); p.className = 'letter-line'; p.textContent = lines[i++]; box.append(p); requestAnimationFrame(() => p.classList.add('shown')); setTimeout(next, Math.max(3200, lines[i-1].length * 35)); }; next(); }
document.addEventListener('pointerdown', event => { toast.classList.remove('show'); const face = document.querySelector('.face'); if (!face) return; const r = face.getBoundingClientRect(); face.style.setProperty('--look-x', `${Math.max(-5, Math.min(5, event.clientX - (r.left + r.width / 2))) / 3}px`); face.style.setProperty('--look-y', `${Math.max(-4, Math.min(4, event.clientY - (r.top + r.height / 2))) / 3}px`); face.classList.add('looking'); clearTimeout(document.lookTimer); document.lookTimer = setTimeout(() => face.classList.remove('looking'),750); });
function cycleMascotExpression() {
  const face = document.querySelector('.face');
  if (!face) return;
  const expressions = ['expression-neutral', 'expression-suspicious', 'expression-happy'];
  if (!cycleMascotExpression.queue || cycleMascotExpression.queue.length === 0) {
    cycleMascotExpression.queue = [...expressions].sort(() => Math.random() - .5);
  }
  const expression = cycleMascotExpression.queue.pop();
  face.classList.remove(...expressions);
  setTimeout(() => {
    face.classList.add(expression);
    setTimeout(() => {
      face.classList.remove(expression);
      setTimeout(cycleMascotExpression, 1150);
    }, 3500);
  }, 850);
}
setTimeout(cycleMascotExpression, 1550);
init();
