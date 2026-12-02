// Savol, toʻgʻri javob, 3 ta notoʻgʻri javob
const Q = [
 ["Reyting nimani koʻrsatadi?", "Davlatning oʻrnini", "Davlatning ballini", "Aholi sonini", "Poytaxt nomini"],
 ["Indeks nimani koʻrsatadi?", "Hisoblangan umumiy ballni", "Davlatning oʻrnini", "Chegara uzunligini", "Valyuta kursini"],
 ["Korrupsiya indeksini kim eʼlon qiladi?", "Transparency International", "WIPO", "Jahon banki", "FIFA"],
 ["Inson taraqqiyoti indeksini qaysi tashkilot hisoblaydi?", "BMT Taraqqiyot dasturi (UNDP)", "WIPO", "Jahon iqtisodiy forumi", "S&P Global"],
 ["Global innovatsion indeksni qaysi tashkilot eʼlon qiladi?", "WIPO", "Transparency International", "UNDP", "Iqtisodiyot va tinchlik instituti"],
 ["Harakatlar strategiyasi qaysi yillarni qamragan?", "2017–2021", "2010–2014", "2022–2026", "2030–2035"],
 ["Taraqqiyot strategiyasi qaysi yillarga moʻljallangan?", "2022–2026", "2017–2021", "2000–2005", "2027–2030"],
 ["Taraqqiyot strategiyasida nechta ustuvor yoʻnalish bor?", "7 ta", "3 ta", "12 ta", "20 ta"],
 ["“Oʻzbekiston — 2030” strategiyasining asosiy maqsadi nima?", "Daromadi yuqori oʻrtacha davlatlar qatoriga kirish", "Valyutani almashtirish", "Chegaralarni yopish", "Aholini kamaytirish"],
 ["2020-yilda Biznes yuritish reytingida Oʻzbekiston nechanchi oʻrinni egalladi?", "69-oʻrin", "10-oʻrin", "122-oʻrin", "156-oʻrin"],
 ["Jahon banki Biznes yuritish reytingini qaysi yildan eʼlon qilmaydi?", "2021-yildan", "2010-yildan", "2016-yildan", "2030-yildan"],
 ["2026-yilda Global tinchlik indeksida Oʻzbekiston nechanchi oʻrinda?", "37-oʻrin", "7-oʻrin", "67-oʻrin", "107-oʻrin"],
 ["Tinchlik indeksida Markaziy Osiyoda Oʻzbekiston nechanchi oʻrinda?", "1-oʻrinda", "3-oʻrinda", "4-oʻrinda", "5-oʻrinda"],
 ["2026-yilda Global innovatsion indeksda Oʻzbekiston nechanchi oʻrinda?", "77-oʻrin", "17-oʻrin", "93-oʻrin", "122-oʻrin"],
 ["2025-yilda YaIM oʻsishi qancha boʻldi?", "7,7%", "1,2%", "15%", "30%"],
 ["2025-yilda jalb qilingan xorijiy investitsiya qancha?", "43,1 mlrd dollar", "4,3 mlrd dollar", "1 mlrd dollar", "400 mlrd dollar"],
 ["S&P Oʻzbekistonga qanday kredit reytingi berdi?", "BB-", "AAA", "D", "CCC"],
 ["Qashshoqlik darajasi qanday oʻzgardi?", "8,9% dan 5,8% gacha kamaydi", "5,8% dan 8,9% gacha oshdi", "Oʻzgarmadi", "Butunlay yoʻqoldi"],
 ["Inson taraqqiyoti indeksida (2025) Oʻzbekiston nechanchi oʻrinda?", "107-oʻrin", "7-oʻrin", "60-oʻrin", "148-oʻrin"],
 ["Elektron hukumat indeksida (2024) Oʻzbekiston nechanchi oʻrinda?", "63-oʻrin", "3-oʻrin", "110-oʻrin", "193-oʻrin"],
 ["Korrupsiya indeksida (2025) Oʻzbekiston nechanchi oʻrinda?", "124-oʻrin", "24-oʻrin", "148-oʻrin", "182-oʻrin"],
 ["Matbuot erkinligi indeksida (2025) Oʻzbekiston nechanchi oʻrinda?", "148-oʻrin", "48-oʻrin", "77-oʻrin", "180-oʻrin"],
 ["Gender tafovut indeksida (2026) Oʻzbekiston nechanchi oʻrinda?", "110-oʻrin", "10-oʻrin", "52-oʻrin", "145-oʻrin"],
 ["2016-yilgacha korrupsiya indeksida Oʻzbekiston nechanchi oʻrinda edi?", "156-oʻrin", "56-oʻrin", "124-oʻrin", "21-oʻrin"],
 ["Barqaror rivojlanish indeksida (2025) Oʻzbekiston nechanchi oʻrinda?", "62-oʻrin", "19-oʻrin", "110-oʻrin", "167-oʻrin"],
 ["Barqaror rivojlanish indeksida Oʻzbekiston bir yilda necha pogʻona koʻtarildi?", "19 pogʻona", "6 pogʻona", "30 pogʻona", "51 pogʻona"],
 ["Tinchlik indeksida Oʻzbekiston 67-oʻrindan 37-oʻringa chiqdi. Necha pogʻona koʻtarildi?", "30 pogʻona", "19 pogʻona", "6 pogʻona", "51 pogʻona"],
 ["Elektron hukumat indeksida Oʻzbekiston bir yilda necha pogʻona koʻtarildi?", "6 pogʻona", "19 pogʻona", "30 pogʻona", "51 pogʻona"],
 ["Harakatlar strategiyasi qachon qabul qilingan?", "2017-yil 7-fevral", "2022-yil 28-yanvar", "2023-yil sentabr", "1991-yil 1-sentabr"],
 ["Taraqqiyot strategiyasi qachon qabul qilingan?", "2022-yil 28-yanvar", "2017-yil 7-fevral", "2023-yil sentabr", "2030-yil 1-yanvar"],
 ["“Oʻzbekiston — 2030” strategiyasida nechta ustuvor yoʻnalish bor?", "5 ta", "3 ta", "7 ta", "10 ta"],
 ["Taraqqiyot strategiyasida nechta aniq maqsad belgilangan?", "100 ta", "7 ta", "20 ta", "500 ta"],
 ["2020-yilda Global innovatsion indeksda Oʻzbekiston nechanchi oʻrinda edi?", "93-oʻrin", "77-oʻrin", "82-oʻrin", "122-oʻrin"],
 ["Fan va muhandislik bitiruvchilari ulushi boʻyicha Oʻzbekiston nechanchi oʻrinda?", "2-oʻrin", "1-oʻrin", "10-oʻrin", "50-oʻrin"],
 ["Elektron hukumat indeksida Oʻzbekiston qaysi guruhga kirdi?", "Juda yuqori guruh", "Past guruh", "Oʻrta guruh", "Hech qaysi guruhga kirmadi"],
 ["Inson taraqqiyoti indeksida Markaziy Osiyoda eng yuqori oʻrindagi davlat qaysi?", "Qozogʻiston", "Tojikiston", "Qirgʻiziston", "Afgʻoniston"],
 ["2024-yilda Oʻzbekistonga qancha xorijiy turist keldi?", "10,2 mln", "1 mln", "3,5 mln", "50 mln"],
 ["2024-yilda turizmdan qancha daromad olindi?", "3,5 mlrd dollar", "0,5 mlrd dollar", "10,2 mlrd dollar", "35 mlrd dollar"],
 ["Soʻnggi 9 yilda jami qancha xorijiy investitsiya jalb qilindi?", "Taxminan 130 mlrd dollar", "Taxminan 13 mlrd dollar", "Taxminan 43 mlrd dollar", "Taxminan 1300 mlrd dollar"],
 ["2025-yilda Oʻzbekiston YaIM hajmi qancha boʻldi?", "Taxminan 152 mlrd dollar", "Taxminan 15 mlrd dollar", "Taxminan 52 mlrd dollar", "Taxminan 1520 mlrd dollar"]
];
const TEAMS = [
  {n:"1-jamoa", e:"1️⃣", c:"#1b8a9a", t:"#fff"}, {n:"2-jamoa", e:"2️⃣", c:"#e0b04a", t:"#12283a"},
  {n:"3-jamoa", e:"3️⃣", c:"#d9623b", t:"#fff"}, {n:"4-jamoa", e:"4️⃣", c:"#7b5ea7", t:"#fff"}, {n:"5-jamoa", e:"5️⃣", c:"#4c9a5f", t:"#12283a"}
];
const SCENES = ["Buxoro, tong", "Samarqand, kun", "Xiva, kechqurun", "Toshkent, tun"];
const ORB = [["12%","58%","#ffd27a","0 0 60px #ffb35a"], ["48%","8%","#fff3b0","0 0 80px #fff3b0"], ["78%","52%","#ff9b5e","0 0 70px #ff7a3c"], ["76%","10%","#e8eefc","0 0 50px #b8c8ff"]];
const TIME = 45;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let teams, order, total, i, locked, deadline, timer;

const shuffle = a => { for (let k = a.length - 1; k > 0; k--) { const j = Math.random() * (k + 1) | 0; [a[k], a[j]] = [a[j], a[k]]; } return a; };
const show = id => ["start", "game", "end"].forEach(s => $("#" + s).hidden = s !== id);
const tint = t => `--c:${t.c};--t:${t.t}`;

function scene(s) {
  $$(".l").forEach((l, k) => l.classList.toggle("on", k === s));
  $$(".sc").forEach((l, k) => l.classList.toggle("on", k === s));
  $(".stars").classList.toggle("on", s === 3);
  const [x, y, c, g] = ORB[s], o = $("#orb");
  o.style.left = x; o.style.top = y; o.style.background = c; o.style.boxShadow = g;
}

function begin(n) {
  teams = TEAMS.slice(0, n).map(t => ({...t, s: 0}));
  total = Math.floor(Q.length / n) * n;            // har bir jamoaga teng savol
  order = shuffle(Q.slice()).slice(0, total);
  i = 0; show("game"); turn();
}

function board(pop = -1) {
  $("#teams").innerHTML = teams.map((t, k) =>
    `<div class="chip${k === i % teams.length ? " on" : ""}${k === pop ? " pop" : ""}" style="${tint(t)}">${t.e} ${t.n} <b>${t.s}</b></div>`).join("");
}

function turn() {
  locked = true; clearInterval(timer);
  const s = Math.floor(i / total * 4), t = teams[i % teams.length];
  scene(s); board();
  $("#count").textContent = `Savol ${i + 1} / ${total}`;
  $("#place").textContent = "📍 " + SCENES[s];
  $("#card").style.visibility = "hidden";
  const tn = $("#turn"); tn.hidden = false;
  tn.innerHTML = `<div><span>${t.e}</span><div style="${tint(t)}">${t.n} navbati</div></div>`;
  setTimeout(ask, 1600);
}

function ask() {
  $("#turn").hidden = true;
  const t = teams[i % teams.length], [q, right, ...wrong] = order[i], card = $("#card");
  $("#who").setAttribute("style", tint(t)); $("#who").textContent = `${t.e} ${t.n} javob beradi`;
  $("#q").textContent = q; $("#note").textContent = ""; $("#next").hidden = true;
  card.style.visibility = "visible"; card.classList.remove("in", "shake"); void card.offsetWidth; card.classList.add("in");
  const box = $("#opts"); box.innerHTML = "";
  shuffle([right, ...wrong]).forEach(text => {
    const b = document.createElement("button");
    b.className = "opt"; b.textContent = text;
    b.onclick = () => resolve(b, text === right);
    box.appendChild(b);
  });
  locked = false; deadline = Date.now() + TIME * 1000;
  timer = setInterval(tick, 100); tick();
}

function tick() {
  const left = Math.max(0, deadline - Date.now()), sec = Math.ceil(left / 1000);
  $("#sec").textContent = sec;
  $("#fill").style.width = left / (TIME * 10) + "%";
  $(".timer").classList.toggle("low", sec <= 10);
  if (left <= 0) resolve(null, false);
}

function resolve(btn, correct) {
  if (locked) return; locked = true; clearInterval(timer);
  const right = order[i][1], k = i % teams.length;
  $$(".opt").forEach(b => {
    b.disabled = true;
    if (b.textContent === right) b.classList.add("ok"); else if (b !== btn) b.classList.add("dim");
  });
  const note = $("#note");
  if (correct) { teams[k].s += 10; burst(btn); note.textContent = "Barakalla! +10 ball"; }
  else {
    if (btn) btn.classList.add("bad");
    note.textContent = btn ? "Afsus, notoʻgʻri." : "Vaqt tugadi!";
    const c = $("#card"); c.classList.remove("in"); void c.offsetWidth; c.classList.add("shake");
  }
  board(correct ? k : -1);
  const last = i === total - 1;
  $("#next").textContent = last ? "Natijalarni koʻrish" : `Keyingi: ${teams[(i + 1) % teams.length].n}`;
  $("#next").hidden = false; $("#next").focus();
}

function burst(el) {
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let k = 0; k < 18; k++) {
    const s = document.createElement("i"), a = Math.PI * 2 * k / 18, d = 50 + Math.random() * 60;
    s.className = "spark"; s.style.left = x + "px"; s.style.top = y + "px";
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d + "px");
    s.onanimationend = () => s.remove(); document.body.appendChild(s);
  }
}

function finish() {
  scene(3); show("end");
  const r = teams.slice().sort((a, b) => b.s - a.s), top = r[0].s, max = Math.max(top, 1);
  const winners = r.filter(t => t.s === top).map(t => t.n);
  $("#win").textContent = winners.length > 1 ? `Durang: ${winners.join(" va ")}!` : `Gʻolib: ${winners[0]}!`;
  const medal = ["🥇", "🥈", "🥉", "4", "5"];
  $("#rows").innerHTML = r.map(t => `<div class="row"><span>${medal[r.findIndex(x => x.s === t.s)]} ${t.n}</span><div class="rb"><i style="--w:${t.s / max * 100}%;background:${t.c}"></i></div><b>${t.s}</b></div>`).join("");
  for (let k = 0; k < 40; k++) {
    const c = document.createElement("i");
    c.className = "coin"; c.style.left = Math.random() * 98 + "vw";
    c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s"; c.style.animationDelay = Math.random() * 1.5 + "s";
    c.onanimationend = () => c.remove(); document.body.appendChild(c);
  }
}

$$("[data-n]").forEach(b => b.onclick = () => begin(+b.dataset.n));
$("#again").onclick = () => { scene(0); show("start"); };
$("#next").onclick = () => { if (i === total - 1) finish(); else { i++; turn(); } };
scene(0);
