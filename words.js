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
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

let lastName = "";

function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function generate() {
  let name = "";
  let guard = 0;

  do {
    name = pick(ADJECTIVES) + " " + pick(NOUNS);
    guard++;
  } while (name === lastName && guard < 10);

  lastName = name;
  const nameEl = document.getElementById("name");
  nameEl.textContent = name;
  replay(nameEl, "pop");
  replay(document.getElementById("penguin"), "wiggle");
}

document.getElementById("go").addEventListener("click", generate);
