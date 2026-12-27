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

let lastName = "";

function replay(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function soundsClunky(a, b) {
  const sameStart = a[0].toLowerCase() === b[0].toLowerCase();
  const bothShort = a.length <= 5 && b.length <= 5;
  return sameStart && bothShort;
}

function generate() {
  let name = "";
  let guard = 0;

  do {
    const adjectives = pick(ADJECTIVES);
    const nouns = pick(NOUNS);

    if (soundsClunky(adjectives, nouns)) {
      guard++;
      continue;
    }

    name = adjectives + " " + nouns;
    guard++;
  } while (name === lastName && guard < 10);

  if (Math.random() < 0.5) {
    name += ", " + pick(TITLES);
  }

  lastName = name;
  const nameEl = document.getElementById("name");
  nameEl.textContent = name;
  replay(nameEl, "pop");
  replay(document.getElementById("penguin"), "wiggle");
}

document.getElementById("go").addEventListener("click", generate);
