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

function generate() {
  let name = "";
  let guard = 0;

  do {
    name = pick(ADJECTIVES) + " " + pick(NOUNS);
    guard++;
  } while (name === lastName && guard < 10);

  lastName = name;
  document.getElementById("name").textContent = name;
}

document.getElementById("go").addEventListener("click", generate);
