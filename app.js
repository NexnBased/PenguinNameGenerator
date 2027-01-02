const ADJECTIVES = [
  "Waddling",
  "Frosty",
  "Tuxedo",
  "Chilly",
  "Fluffy",
  "Slippery",
  "Pebbly",
  "Snowy",
  "Wobbly",
  "Dapper",
  "Plump",
  "Icy",
  "Squawky",
  "Huddling",
  "Antarctic",
  "Glacier",
  "Flippery",
  "Munching",
  "Stubby",
  "Shivering",
  "Pudgy",
  "Blustery",
  "Crisp",
  "Drifting",
  "Frostbitten",
  "Gliding",
  "Grizzled",
  "Hunched",
  "Jolly",
  "Nimble",
  "Pattering",
  "Perky",
  "Plucky",
  "Polar",
  "Roly-Poly",
  "Scruffy",
  "Skidding",
  "Slushy",
  "Snug",
  "Snow-Capped",
  "Spry",
  "Tumbling",
  "Velvety",
  "Whiskered",
  "Windswept",
  "Yawning",
  "Icebound",
  "Flipper-Floppy",
  "Wintry",
  "Squishy",
];

const NOUNS = [
  "Pebble",
  "Biscuit",
  "Noodle",
  "Button",
  "Sardine",
  "Floe",
  "Tundra",
  "Icicle",
  "Snowball",
  "Krill",
  "Gumboot",
  "Puddle",
  "Zipper",
  "Morsel",
  "Tuft",
  "Bob",
  "Pingu",
  "Frost",
  "Waddle",
  "Squawk",
  "Barnacle",
  "Blubber",
  "Cobble",
  "Crumble",
  "Drift",
  "Dumpling",
  "Flipper",
  "Gale",
  "Glimmer",
  "Huddle",
  "Kipper",
  "Mitten",
  "Nugget",
  "Pebbleton",
  "Polaris",
  "Puffin",
  "Rime",
  "Scarf",
  "Shiver",
  "Sleet",
  "Smore",
  "Snorkel",
  "Sprat",
  "Toboggan",
  "Truffle",
  "Waddleworth",
  "Whisker",
  "Woolly",
  "Yarn",
  "Ziggy",
];

const TITLES = [
  "Waddler of the Ice",
  "Keeper of the Krill",
  "Lord of the Floe",
  "Baron of the Blizzard",
  "Chief Snowball Officer",
  "Pebble Enthusiast",
  "Sliding Champion",
  "Huddle Captain",
  "Frosty Fiend",
  "Squawk of the South",
  "Tuxedo Inspector",
  "Glacier Guide",
  "Puddle Admiral",
  "Morsel Thief",
  "Iceberg Architect",
  "Fluff Marshal",
  "Windswept Wanderer",
  "Snack Collector",
  "Ruler of the Rookery",
  "The Unflappable",
  "The Chilly",
  "The Persistent",
  "The Peculiar",
  "The Plump",
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function sharesRoot(a, b) {
  const A = a.toLowerCase();
  const B = b.toLowerCase();
  if (A.startsWith(B) || B.startsWith(A)) return true;
  return A.slice(0, 3) === B.slice(0, 3);
}

function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

let lastBase = "";
let lastName = "";
let currentName = "";
let favorites = [];
let hall = [];

const FAV_KEY = "penguin-generator-favorites";
function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  } catch {}
}

const HALL_KEY = "penguin-generator-hall";
function loadHall() {
  try {
    const raw = localStorage.getItem(HALL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHall() {
  try {
    localStorage.setItem(HALL_KEY, JSON.stringify(hall));
  } catch {}
}

function display(name, animate = true) {
  currentName = name;
  const nameEl = document.getElementById("name");
  nameEl.textContent = name;
  if (animate) {
    replay(nameEl, "pop");
    replay(document.getElementById("penguin"), "wiggle");
  }
  updateFavButton();
}

function updateFavButton() {
  const btn = document.getElementById("fav");
  const isFav = favorites.includes(currentName);
  btn.classList.toggle("active", isFav);
  btn.setAttribute("aria-pressed", String(isFav));
}

function renderFavorites() {
  const wrap = document.getElementById("favs-wrap");
  const chips = document.getElementById("favs");
  chips.innerHTML = "";
  wrap.hidden = favorites.length === 0;
  for (const name of favorites) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip fav";
    b.textContent = name;
    b.addEventListener("click", () => {
      display(name);
      lastName = name;
    });
    chips.appendChild(b);
  }
}

function renderHall() {
  const wrap = document.getElementById("hall-wrap");
  const chips = document.getElementById("hall");
  chips.innerHTML = "";
  wrap.hidden = hall.length === 0;
  const sorted = [...hall].sort((a, b) => b.times - a.times);
  for (const entry of sorted) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent =
      entry.times > 1 ? entry.name + " ×" + entry.times : entry.name;
    b.addEventListener("click", () => {
      display(entry.name);
      lastName = entry.name;
    });
    chips.appendChild(b);
  }
}

function recordHall(name) {
  const entry = hall.find((item) => item.name === name);
  if (entry) entry.times++;
  else hall.push({ name, times: 1 });
  saveHall();
  renderHall();
}

function generate() {
  let base = "";
  let guard = 0;
  do {
    const adj = pick(ADJECTIVES);
    const noun = pick(NOUNS);
    guard++;
    if (sharesRoot(adj, noun)) continue;
    base = adj + " " + noun;
  } while (base === lastBase && guard < 15);

  let name = base;
  if (Math.random() < 0.5) name += ", " + pick(TITLES);
  if (name === lastName) name = base;

  lastBase = base;
  lastName = name;
  display(name);
  recordHall(name);
}

function toggleFavorite() {
  if (!currentName) return;
  const i = favorites.indexOf(currentName);
  if (i === -1) favorites.push(currentName);
  else favorites.splice(i, 1);
  saveFavorites();
  updateFavButton();
  renderFavorites();
}

function readNameFromURL() {
  const name = new URLSearchParams(location.search).get("name");
  if (!name) return null;
  const trimmed = name.trim();
  return trimmed ? trimmed.slice(0, 120) : null;
}

document.getElementById("go").addEventListener("click", generate);
document.getElementById("fav").addEventListener("click", toggleFavorite);

favorites = loadFavorites();
hall = loadHall();
for (const name of favorites) {
  if (!hall.some((entry) => entry.name === name)) hall.push({ name, times: 1 });
}
saveHall();
renderFavorites();
renderHall();

const fromURL = readNameFromURL();
if (fromURL) {
  display(fromURL, false);
  lastName = fromURL;
} else generate();
