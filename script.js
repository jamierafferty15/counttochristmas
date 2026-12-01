const weeksEl = document.getElementById("weeks");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const targetDateEl = document.getElementById("target-date");
const sleepsHeroEl = document.getElementById("sleeps-hero");

const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const snowToggle = document.getElementById("snow-toggle");
const snowLabel = document.getElementById("snow-label");
const shareButton = document.getElementById("share-button");
const shareLabel = document.getElementById("share-label");
const factTextEl = document.getElementById("fact-text");
const sleepsNumberEl = document.getElementById("sleeps-number");
const sleepsLabelEl = document.getElementById("sleeps-label");
const seasonalLineEl = document.getElementById("seasonal-line");
const adventGridEl = document.getElementById("advent-grid");
const adventStatusEl = document.getElementById("advent-status");
const adventBadgeEl = document.getElementById("advent-badge");
const adventRevealEl = document.getElementById("advent-reveal");
const adventRevealKickerEl = document.getElementById("advent-reveal-kicker");
const adventRevealTitleEl = document.getElementById("advent-reveal-title");
const adventRevealTextEl = document.getElementById("advent-reveal-text");

function pad(value) {
  return String(value).padStart(2, "0");
}

function getChristmasTarget(now) {
  let year = now.getFullYear();
  const endOfChristmasDay = new Date(year, 11, 26, 0, 0, 0, 0);

  if (now >= endOfChristmasDay) {
    year += 1;
  }

  return new Date(year, 11, 25, 0, 0, 0, 0);
}


function updateBrowserTitle(now, christmas) {
  const msDay = 1000 * 60 * 60 * 24;
  const remainingMs = Math.max(0, christmas.getTime() - now.getTime());
  const daysRemaining = Math.ceil(remainingMs / msDay);

  const christmasEnd = new Date(
    christmas.getFullYear(),
    11,
    26,
    0,
    0,
    0,
    0
  );

  if (now >= christmas && now < christmasEnd) {
    document.title = "Merry Christmas! · Christmas Countdown";
    return;
  }

  const dayWord = daysRemaining === 1 ? "day" : "days";
  document.title = `${daysRemaining} ${dayWord} · Countdown to Christmas`;
}


function countSaturdaysUntilChristmas(now, christmas) {
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(christmas.getFullYear(), christmas.getMonth(), christmas.getDate());
  let count = 0;

  while (cursor < end) {
    if (cursor.getDay() === 6) count += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

function updatePersonalCountdown(now, christmas) {
  if (!sleepsNumberEl || !seasonalLineEl) return;

  const msDay = 1000 * 60 * 60 * 24;
  const christmasEnd = new Date(christmas.getFullYear(), 11, 26, 0, 0, 0, 0);

  if (now >= christmas && now < christmasEnd) {
    sleepsNumberEl.textContent = "0";
    sleepsLabelEl.textContent = "sleeps — Christmas is here";
    seasonalLineEl.textContent = "Merry Christmas! 🎄";
    return;
  }

  const sleeps = Math.max(0, Math.ceil((christmas.getTime() - now.getTime()) / msDay));
  const saturdays = countSaturdaysUntilChristmas(now, christmas);

  sleepsNumberEl.textContent = sleeps;
  sleepsLabelEl.textContent = sleeps === 1 ? "sleep until Christmas" : "sleeps until Christmas";

  let message;
  if (sleeps > 60) {
    message = "Plenty of time for plans, lists and a little festive anticipation.";
  } else if (sleeps > 30) {
    message = "The festive season is getting closer — the countdown is properly underway.";
  } else if (sleeps > 14) {
    message = "Christmas is within touching distance now.";
  } else if (sleeps > 7) {
    message = "Two weeks or less — the lights, music and festive plans are taking over.";
  } else if (sleeps > 1) {
    message = "This is the final festive stretch.";
  } else if (sleeps === 1) {
    message = "One more sleep. That’s it.";
  } else {
    message = "Christmas is here.";
  }

  const saturdayText =
    saturdays === 1 ? "1 Saturday left" : `${saturdays} Saturdays left`;
  seasonalLineEl.textContent = `${saturdayText} · ${message}`;
}

function updateCountdown() {
  const now = new Date();
  const christmas = getChristmasTarget(now);
  const christmasEnd = new Date(christmas.getFullYear(), 11, 26, 0, 0, 0, 0);

  updateBrowserTitle(now, christmas);
  updatePersonalCountdown(now, christmas);

  targetDateEl.textContent = `25 December ${christmas.getFullYear()}`;

  if (now >= christmas && now < christmasEnd) {
    weeksEl.textContent = "0";
    daysEl.textContent = "0";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  let remaining = Math.max(0, christmas.getTime() - now.getTime());

  const msSecond = 1000;
  const msMinute = msSecond * 60;
  const msHour = msMinute * 60;
  const msDay = msHour * 24;

  const totalDays = Math.floor(remaining / msDay);
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;

  remaining %= msDay;
  const hours = Math.floor(remaining / msHour);

  remaining %= msHour;
  const minutes = Math.floor(remaining / msMinute);

  remaining %= msMinute;
  const seconds = Math.floor(remaining / msSecond);

  weeksEl.textContent = weeks;
  daysEl.textContent = days;
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

}

updateCountdown();
setInterval(updateCountdown, 1000);

/* Christmas fact of the day */
const christmasFacts = [
  "The first commercial Christmas card was commissioned in London in 1843.",
  "Christmas crackers were invented in Victorian London by confectioner Tom Smith.",
  "The song Jingle Bells was first published in 1857.",
  "Silent Night was first performed in Austria on Christmas Eve in 1818.",
  "Tinsel was originally made from strands of real silver.",
  "The first electric Christmas tree lights were displayed in the 1880s.",
  "The twelve days of Christmas traditionally begin on Christmas Day.",
  "Mince pies once contained minced meat as well as fruit and spices.",
  "The robin became strongly associated with British Christmas cards during the Victorian era.",
  "The abbreviation Xmas has a long history: the X comes from the Greek letter chi.",
  "The Nutcracker ballet premiered in Saint Petersburg in 1892.",
  "Christmas stockings may be linked to legends about Saint Nicholas leaving secret gifts.",
  "Both male and female reindeer can grow antlers.",
  "Reindeer have specialised noses that help warm the cold air they breathe.",
  "Snowflakes form when water vapour freezes into ice crystals inside clouds.",
  "Holly has been used as a winter decoration for hundreds of years.",
  "A star is often placed on top of a Christmas tree to represent the Star of Bethlehem.",
  "An angel is another traditional Christmas tree topper.",
  "Father Christmas was originally more associated with festive cheer than delivering presents.",
  "Candy canes became associated with Christmas partly because their shape resembles a shepherd's crook.",
  "Some early artificial Christmas trees in Germany were made from dyed goose feathers.",
  "Boxing Day is celebrated on 26 December in the UK and several Commonwealth countries.",
  "The modern image of Santa Claus draws on traditions including Saint Nicholas and Father Christmas.",
  "In Sweden, Saint Lucia's Day on 13 December is an important part of the festive season.",
  "The large Christmas tree in Trafalgar Square is traditionally a gift from Oslo.",
  "Christmas markets in parts of Europe have traditions stretching back several centuries.",
  "A traditional British Christmas pudding is often made weeks before Christmas.",
  "The poinsettia is named after Joel Roberts Poinsett.",
  "The word Christmas comes from an Old English expression meaning Christ's Mass.",
  "Evergreen plants became winter symbols because they stay green when many other plants lose their leaves.",
  "Gingerbread houses became especially popular after the story Hansel and Gretel.",
  "In parts of Europe, Saint Nicholas Day is celebrated on 6 December.",
  "The phrase Merry Christmas has been used in English for hundreds of years.",
  "No two snowflakes are likely to have exactly the same detailed structure.",
  "Christmas wreaths are usually circular, a shape often associated with continuity."
];

function showFactOfTheDay() {
  if (!factTextEl) return;
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayNumber = Math.floor((now - start) / 86400000);
  factTextEl.textContent = christmasFacts[dayNumber % christmasFacts.length];
}
showFactOfTheDay();

/* Snow toggle */
let snowEnabled = true;

snowToggle.addEventListener("click", () => {
  snowEnabled = !snowEnabled;
  document.body.classList.toggle("snow-disabled", !snowEnabled);
  snowToggle.setAttribute("aria-pressed", String(snowEnabled));
  snowLabel.textContent = snowEnabled ? "Snow: On" : "Snow: Off";
  if (typeof createConfettiBurst === "function") createConfettiBurst(snowToggle, 32);
});

/* Music control: fuller Jingle Bells arrangement */
let audioContext = null;
let masterGain = null;
let musicEnabled = false;
let musicTimer = null;
let musicPos = 0;

// iPhone fallback: normal media playback is not muted by the Ring/Silent switch
// when started directly by a user gesture.
const isIPhone = /iPhone/i.test(navigator.userAgent);
let iphoneMusic = null;

function ensureIPhoneMusic() {
  if (!isIPhone) return null;
  if (!iphoneMusic) {
    iphoneMusic = new Audio("jingle-bells-iphone.wav");
    iphoneMusic.loop = true;
    iphoneMusic.preload = "auto";
    iphoneMusic.volume = 0.72;
  }
  return iphoneMusic;
}

const NOTES = {
  C3:130.81, D3:146.83, E3:164.81, F3:174.61, G3:196.00,
  C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00
};

const tune = [
  ["E4",1,"C3"],["E4",1,"C3"],["E4",2,"C3"],
  ["E4",1,"C3"],["E4",1,"C3"],["E4",2,"C3"],
  ["E4",1,"C3"],["G4",1,"G3"],["C4",1,"C3"],["D4",1,"G3"],["E4",4,"C3"],
  ["F4",1,"F3"],["F4",1,"F3"],["F4",1,"F3"],["F4",1,"F3"],
  ["F4",1,"F3"],["E4",1,"C3"],["E4",1,"C3"],["E4",0.5,"C3"],["E4",0.5,"C3"],
  ["E4",1,"C3"],["D4",1,"G3"],["D4",1,"G3"],["E4",1,"C3"],["D4",2,"G3"],["G4",2,"G3"],
  ["E4",1,"C3"],["E4",1,"C3"],["E4",2,"C3"],
  ["E4",1,"C3"],["E4",1,"C3"],["E4",2,"C3"],
  ["E4",1,"C3"],["G4",1,"G3"],["C4",1,"C3"],["D4",1,"G3"],["E4",4,"C3"],
  ["F4",1,"F3"],["F4",1,"F3"],["F4",1,"F3"],["F4",1,"F3"],
  ["F4",1,"F3"],["E4",1,"C3"],["E4",1,"C3"],["E4",0.5,"C3"],["E4",0.5,"C3"],
  ["G4",1,"G3"],["G4",1,"G3"],["F4",1,"F3"],["D4",1,"G3"],["C4",4,"C3"]
];
const beat = 285;

function ensureAudio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;

  // iOS may close the context when Safari / a Home Screen app is backgrounded.
  // Recreate it rather than trying to reuse a closed context.
  if (!audioContext || audioContext.state === "closed") {
    audioContext = new AC();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.11;

    const comp = audioContext.createDynamicsCompressor();
    masterGain.connect(comp);
    comp.connect(audioContext.destination);
  }

  return true;
}

function unlockAudioForIOS() {
  if (!audioContext) return;

  // Start a tiny silent buffer while we are still directly inside the user's tap.
  // This is a common way to unlock Web Audio on iPhone/iPad Safari and
  // Home Screen web apps without autoplaying audible sound.
  try {
    const buffer = audioContext.createBuffer(1, 1, 22050);
    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audioContext.destination);
    source.start(0);
  } catch (error) {
    // If the silent unlock is not needed/supported, normal resume still follows.
  }
}

function tone(freq, dur, type="triangle", vol=.18, cutoff=1400, detune=0) {
  if (!freq || !audioContext) return;
  const now = audioContext.currentTime;
  const o = audioContext.createOscillator();
  const g = audioContext.createGain();
  const f = audioContext.createBiquadFilter();
  o.type = type;
  o.frequency.value = freq;
  o.detune.value = detune;
  f.type = "lowpass";
  f.frequency.value = cutoff;
  g.gain.setValueAtTime(.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now+.025);
  g.gain.exponentialRampToValueAtTime(.0001, now+dur);
  o.connect(f); f.connect(g); g.connect(masterGain);
  o.start(now); o.stop(now+dur+.03);
}

function playStep() {
  if (!musicEnabled) return;
  const [n,b,root] = tune[musicPos];
  const d = beat*b/1000;

  tone(NOTES[n], d*.9, "triangle", .23, 1700);
  tone(NOTES[n]*2, d*.82, "sine", .045, 2400);
  tone(NOTES[n], d*.9, "sine", .035, 1800, 4);

  const r = NOTES[root];
  tone(r, d*.78, "triangle", .09, 550);
  tone(r*1.25, d*.78, "sine", .04, 850);
  tone(r*1.5, d*.78, "sine", .04, 850);

  musicPos = (musicPos+1) % tune.length;
  musicTimer = setTimeout(playStep, beat*b);
}

async function startMusic() {
  // iPhone uses an ordinary HTML media element because iOS mutes Web Audio
  // when the Ring/Silent switch is on. This path is still user-initiated.
  if (isIPhone) {
    const media = ensureIPhoneMusic();
    try {
      media.currentTime = media.currentTime || 0;
      await media.play();
      musicEnabled = true;
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Music: On";
    } catch (error) {
      musicLabel.textContent = "Tap Music again";
    }
    return;
  }

  if (!ensureAudio()) {
    musicLabel.textContent = "Music unavailable";
    musicToggle.disabled = true;
    return;
  }

  unlockAudioForIOS();

  try {
    if (audioContext.state === "suspended" || audioContext.state === "interrupted") {
      await audioContext.resume();
    }
  } catch (error) {
    musicLabel.textContent = "Tap Music again";
    return;
  }

  if (audioContext.state !== "running") {
    try {
      await audioContext.resume();
    } catch (error) {}
  }

  if (audioContext.state !== "running") {
    musicLabel.textContent = "Tap Music again";
    return;
  }

  musicEnabled = true;
  musicToggle.setAttribute("aria-pressed","true");
  musicLabel.textContent = "Music: On";
  playStep();
}

function stopMusic() {
  musicEnabled = false;

  if (isIPhone && iphoneMusic) {
    iphoneMusic.pause();
    iphoneMusic.currentTime = 0;
  }

  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = null;
  musicPos = 0;
  musicToggle.setAttribute("aria-pressed","false");
  musicLabel.textContent = "Music: Off";
}

musicToggle.addEventListener("click", async () => {
  musicEnabled ? stopMusic() : await startMusic();
  createConfettiBurst(musicToggle, 32);
});

window.addEventListener("pagehide", () => {
  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = null;
  musicEnabled = false;
});

// If an iPhone/iPad returns to the page after being backgrounded, keep the
// control state truthful. The next tap will resume/unlock audio again.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && musicEnabled) {
    stopMusic();
  }
});


/* Confetti burst */
const confettiColours = [
  "#f7d23e",
  "#e5484d",
  "#3aa76d",
  "#59a5ff",
  "#ffffff",
  "#ff8ac6"
];

function createConfettiBurst(targetEl = sleepsHeroEl, pieceCount = 54) {
  if (!targetEl) return;

  const rect = targetEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  for (let i = 0; i < pieceCount; i += 1) {
    const piece = document.createElement("span");
    const angle = (-Math.PI / 2) + ((Math.random() - 0.5) * 2.0);
    const distance = 110 + Math.random() * 190;
    const driftX = Math.cos(angle) * distance;
    const driftY = Math.sin(angle) * distance + 170 + Math.random() * 70;
    const rotation = (Math.random() * 720 - 360).toFixed(0) + "deg";

    const shapeRoll = Math.random();
    if (shapeRoll < 0.33) {
      piece.className = "confetti-piece shape-circle";
    } else if (shapeRoll < 0.5) {
      piece.className = "confetti-piece shape-triangle";
    } else {
      piece.className = "confetti-piece";
    }

    const colour = confettiColours[Math.floor(Math.random() * confettiColours.length)];

    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.setProperty("--dx", `${driftX.toFixed(1)}px`);
    piece.style.setProperty("--dy", `${driftY.toFixed(1)}px`);
    piece.style.setProperty("--rot", rotation);

    if (piece.classList.contains("shape-triangle")) {
      piece.style.color = colour;
    } else {
      piece.style.background = colour;
    }

    piece.style.animationDuration = `${1200 + Math.random() * 500}ms`;

    document.body.appendChild(piece);

    piece.addEventListener("animationend", () => {
      piece.remove();
    });
  }
}

if (sleepsHeroEl) {
  sleepsHeroEl.addEventListener("click", () => createConfettiBurst(sleepsHeroEl, 54));

  sleepsHeroEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      createConfettiBurst(sleepsHeroEl, 54);
    }
  });
}




/* v49 Advent calendar */
const adventItems = [
  {
    "title": "A little Christmas kindness",
    "type": "Story",
    "text": "A Christmas card can be a tiny bridge between two people. Imagine the delight of finding a handwritten note among the ordinary post: someone stopped for a moment and thought of you.",
    "prompt": "Send a thoughtful Christmas message to someone you haven’t spoken to recently."
  },
  {
    "title": "A window full of wonder",
    "type": "Moment",
    "text": "A little warm light against a dark winter evening can change the feeling of an entire room. The simplest decorations are often the ones we remember.",
    "prompt": "Switch on your festive lights, put your phone away and enjoy a quiet hot drink."
  },
  {
    "title": "The snowman’s secret",
    "type": "Riddle",
    "text": "What has a carrot for a nose, never feels the cold, and disappears when spring arrives? A snowman, of course!",
    "prompt": "Draw a snowman with the most ridiculous hat you can imagine."
  },
  {
    "title": "A sleigh full of music",
    "type": "Tradition",
    "text": "Jingle Bells tells a story about riding in a one-horse sleigh. Its lively rhythm makes it a perfect soundtrack for the excitement of December.",
    "prompt": "Choose a festive song and sing the chorus together."
  },
  {
    "title": "A star for the tree",
    "type": "Make",
    "text": "A handmade decoration need not be perfect. A folded paper star can become a treasured ornament simply because someone made it.",
    "prompt": "Fold or cut a paper star and hang it somewhere you will see it tomorrow."
  },
  {
    "title": "A small secret gift",
    "type": "Kindness",
    "text": "In parts of Europe, Saint Nicholas Day on 6 December is associated with little gifts and treats. The best surprise is often the smallest one.",
    "prompt": "Leave a little surprise or a kind note for someone at home."
  },
  {
    "title": "The woodland post",
    "type": "Story",
    "text": "Picture a robin perched beside a snowy path, its red breast bright against the winter branches. It looks like a tiny Christmas messenger.",
    "prompt": "Look out for a winter bird today, or sketch one from memory."
  },
  {
    "title": "The evergreen promise",
    "type": "Tradition",
    "text": "Evergreen branches keep their colour through winter. Bringing greenery indoors is a lovely reminder that the darkest season is not the end of the story.",
    "prompt": "Find something green on a winter walk and enjoy the colour."
  },
  {
    "title": "A cracker-worthy joke",
    "type": "Joke",
    "text": "Why was the Christmas tree bad at knitting? It kept dropping its needles!",
    "prompt": "Invent your own festive joke and see if you can make someone laugh."
  },
  {
    "title": "The silver sparkle",
    "type": "Wonder",
    "text": "Early tinsel was made using real silver. It must have looked extraordinary catching the glow of candlelight, even if it was rather impractical.",
    "prompt": "Choose your favourite decoration and tell someone why you like it."
  },
  {
    "title": "A cup of winter warmth",
    "type": "Moment",
    "text": "The sound of a kettle, a warm mug between your hands and a favourite chair can make an ordinary evening feel like a holiday.",
    "prompt": "Make a hot chocolate or your favourite warm drink, with an optional festive topping."
  },
  {
    "title": "Twelve days of joy",
    "type": "Tradition",
    "text": "The traditional Twelve Days of Christmas begin on Christmas Day. There is no need for all the festivities to finish as soon as the presents are opened.",
    "prompt": "Think of something lovely to do in the days after Christmas."
  },
  {
    "title": "A crown of light",
    "type": "Tradition",
    "text": "Saint Lucia’s Day in Sweden is celebrated on 13 December with songs and light. It is a beautiful reminder of the comfort of brightness in winter.",
    "prompt": "Enjoy the glow of a battery candle or a string of lights this evening."
  },
  {
    "title": "A night at the movies",
    "type": "Moment",
    "text": "Some Christmas films become part of a family’s traditions. We know the ending, but watching together is what makes them special.",
    "prompt": "Pick a favourite festive film and arrange a cosy film night."
  },
  {
    "title": "The elf’s earmuffs",
    "type": "Joke",
    "text": "What do you call an elf wearing earmuffs? Anything you like — they can’t hear you!",
    "prompt": "Make a silly festive hat out of paper, or wear your favourite winter hat."
  },
  {
    "title": "A tree from a friend",
    "type": "Tradition",
    "text": "The Christmas tree in Trafalgar Square is traditionally a gift from Oslo, a lasting gesture of friendship and gratitude for British support during the Second World War.",
    "prompt": "Thank someone who has helped you this year."
  },
  {
    "title": "Five festive favourites",
    "type": "Music",
    "text": "A playlist is a little time capsule. The songs we hear together can bring us back to a particular winter, room or memory.",
    "prompt": "Choose five songs for a Christmas playlist: a classic, a calm one, a silly one and two favourites."
  },
  {
    "title": "The toy soldier",
    "type": "Story",
    "text": "In The Nutcracker, an ordinary toy becomes the centre of a magical adventure. Imagine what your own favourite childhood toy might do after midnight.",
    "prompt": "Invent a tiny Christmas adventure starring a toy or decoration."
  },
  {
    "title": "A parcel with a bow",
    "type": "Make",
    "text": "A present wrapped with care can be a delight before it is even opened. A little note or ribbon can be as memorable as the gift.",
    "prompt": "Wrap a gift, or create a homemade gift tag from spare paper."
  },
  {
    "title": "The gingerbread house",
    "type": "Make",
    "text": "A gingerbread house can be a whole little winter world: icing for snow, sweets for windows and a crooked roof that makes it yours.",
    "prompt": "Design a gingerbread house on paper, or decorate a biscuit."
  },
  {
    "title": "Santa’s favourite music",
    "type": "Joke",
    "text": "What is Santa’s favourite type of music? Wrap!",
    "prompt": "Put on a festive song while you finish a small Christmas task."
  },
  {
    "title": "Three bright moments",
    "type": "Reflection",
    "text": "December can be busy, but the little good moments count. A laugh, a walk or a shared meal can be worth remembering.",
    "prompt": "Write down three small things that made this year brighter."
  },
  {
    "title": "The quiet winter village",
    "type": "Moment",
    "text": "Imagine the village settling for the night, warm windows glowing under a sky full of stars. Christmas does not have to be busy every minute.",
    "prompt": "Make tomorrow a little calmer by finishing one small task today."
  },
  {
    "title": "The night before Christmas",
    "type": "Christmas Eve",
    "text": "All the little doors have led here. The lights are shining, the anticipation is almost over, and tomorrow is Christmas Day. Enjoy this small moment before the celebrations begin.",
    "prompt": "Share a Christmas Eve wish with someone you love. Merry Christmas!"
  }
];
const adventDialog = document.getElementById("advent-reveal");
let adventDateKey = "";
let adventLastDoor = null;
let adventMemory = {};
function getAdventUnlockCount(now) { return now.getMonth() === 11 ? Math.min(24, now.getDate()) : 0; }
function getOpenedAdventDays(year) {
  try { const days=JSON.parse(localStorage.getItem(`counttochristmas-advent-${year}`)||"[]"); return Array.isArray(days) ? days.filter(d=>Number.isInteger(d)&&d>=1&&d<=24) : []; }
  catch { return adventMemory[year] || []; }
}
function saveOpenedAdventDays(year,days) { adventMemory[year]=days; try {localStorage.setItem(`counttochristmas-advent-${year}`,JSON.stringify(days));} catch {} }
function revealAdventDay(day,button,year) {
  const now=new Date();
  if(now.getFullYear()!==year || day>getAdventUnlockCount(now)) {renderAdventCalendar(true);return;}
  const item=adventItems[day-1]; if(!item||!adventDialog)return;
  adventLastDoor=button;
  adventRevealKickerEl.textContent=`${day} December · ${item.type}`;
  adventRevealTitleEl.textContent=item.title;
  adventRevealTextEl.textContent=item.text;
  document.getElementById("advent-challenge-text").textContent=item.prompt;
  document.getElementById("advent-art").src=`advent-art/day-${String(day).padStart(2,"0")}.svg`;
  const opened=getOpenedAdventDays(year); const fresh=!opened.includes(day);
  if(fresh){opened.push(day);saveOpenedAdventDays(year,opened);}
  button.classList.add("is-open");
  button.querySelector(".advent-door-state").textContent="Revisit";
  button.setAttribute("aria-label",`Revisit ${day} December`);
  adventDialog.showModal();
  if(fresh && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    const spark=document.createElement("div");spark.className="advent-sparks";spark.setAttribute("aria-hidden","true");
    for(let i=0;i<12;i++){const s=document.createElement("span");s.textContent="✦";s.style.setProperty("--x",`${Math.cos(i*Math.PI/6)*125}px`);s.style.setProperty("--y",`${Math.sin(i*Math.PI/6)*95}px`);spark.append(s);}
    adventDialog.append(spark);setTimeout(()=>spark.remove(),1000);
  }
}
function renderAdventCalendar(force=false) {
  if(!adventGridEl)return;
  const now=new Date(), year=now.getFullYear(), n=getAdventUnlockCount(now), key=`${year}-${now.getMonth()}-${now.getDate()}`;
  if(!force && key===adventDateKey)return;
  if(adventDialog?.open)return;
  adventDateKey=key;
  const opened=getOpenedAdventDays(year);
  adventStatusEl.textContent=n===0?"The magic begins on 1 December. Return each day for a surprise.":n===1?"Your first surprise is ready. Open door 1!":n===24?"All 24 surprises are ready to explore.":`Open today’s door, or revisit any of the first ${n} surprises.`;
  adventBadgeEl.textContent=n===0?"Opens 1 December":`${opened.filter(d=>d<=n).length} of 24 opened`;
  adventGridEl.replaceChildren();
  const symbols=["✦","❋","❄","✧","✷","❅"];
  for(let day=1;day<=24;day++){
    const unlocked=day<=n, seen=opened.includes(day)&&unlocked;
    const button=document.createElement("button");button.type="button";button.className=`advent-door palette-${(day+Math.floor((day-1)/6))%4}`;button.dataset.day=day;
    if(!unlocked){button.disabled=true;button.classList.add("is-locked");}
    else {button.setAttribute("aria-haspopup","dialog");button.addEventListener("click",()=>{revealAdventDay(day,button,year);adventBadgeEl.textContent=`${getOpenedAdventDays(year).filter(d=>d<=n).length} of 24 opened`;});}
    if(seen)button.classList.add("is-open");if(unlocked&&day===n&&n<24)button.classList.add("is-today");
    button.setAttribute("aria-label",unlocked?`${seen?"Revisit":"Open"} ${day} December`:`${day} December, not yet available`);
    const ornament=document.createElement("span");ornament.className="advent-door-icon";ornament.setAttribute("aria-hidden","true");ornament.textContent=symbols[(day-1)%6];
    const number=document.createElement("span");number.className="advent-door-number";number.textContent=day;
    const state=document.createElement("span");state.className="advent-door-state";state.textContent=seen?"Revisit":!unlocked?"December":day===n?"Open today":"Open door";
    button.append(ornament,number,state);adventGridEl.append(button);
  }
}
if(adventDialog){
  document.getElementById("advent-close").addEventListener("click",()=>adventDialog.close());
  document.getElementById("advent-return").addEventListener("click",()=>adventDialog.close());
  adventDialog.addEventListener("click",e=>{if(e.target===adventDialog)adventDialog.close();});
  adventDialog.addEventListener("close",()=>{adventLastDoor?.focus({preventScroll:true});renderAdventCalendar();});
}
renderAdventCalendar();
setInterval(renderAdventCalendar,15000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderAdventCalendar();});

/* Share the countdown exactly as it appears when the button is pressed */
function getCurrentCountdownShareText() {
  const weeks = weeksEl.textContent.trim();
  const days = daysEl.textContent.trim();
  const hours = hoursEl.textContent.trim();
  const minutes = minutesEl.textContent.trim();
  const seconds = secondsEl.textContent.trim();
  const targetDate = targetDateEl.textContent.trim();

  return `🎄 Christmas Countdown 🎄

${weeks} weeks · ${days} days · ${hours} hours · ${minutes} minutes · ${seconds} seconds until Christmas!

🎅 ${targetDate}`;
}

function getShareUrl() {
  /*
    When hosted, this is the live webpage URL.
    When opened directly from a desktop file, sharing a file:// URL is not
    useful, so only the countdown text is shared.
  */
  return window.location.protocol === "http:" || window.location.protocol === "https:"
    ? window.location.href
    : "";
}

function setShareFeedback(text, stateClass = "") {
  if (!shareButton || !shareLabel) return;

  shareLabel.textContent = text;
  shareButton.classList.remove("share-success", "share-error");

  if (stateClass) {
    shareButton.classList.add(stateClass);
  }

  window.setTimeout(() => {
    shareLabel.textContent = "Share";
    shareButton.classList.remove("share-success", "share-error");
  }, 1800);
}

async function shareCountdown() {
  if (!shareButton) return;

  const text = getCurrentCountdownShareText();
  const url = getShareUrl();

  const shareData = {
    title: "Christmas Countdown",
    text: text
  };

  if (url) {
    shareData.url = url;
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      setShareFeedback("Shared!", "share-success");
    } else if (navigator.clipboard && window.isSecureContext) {
      const clipboardText = url ? `${text}\n\n${url}` : text;
      await navigator.clipboard.writeText(clipboardText);
      setShareFeedback("Copied!", "share-success");
    } else {
      /*
        Local index.html files are commonly tested outside a secure context,
        where Clipboard API may be unavailable. This fallback still lets the
        user copy the exact countdown.
      */
      const clipboardText = url ? `${text}\n\n${url}` : text;
      const textArea = document.createElement("textarea");
      textArea.value = clipboardText;
      textArea.setAttribute("readonly", "");
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
      setShareFeedback("Copied!", "share-success");
    }

    if (typeof createConfettiBurst === "function") {
      createConfettiBurst(shareButton, 32);
    }
  } catch (error) {
    /*
      AbortError normally means the user simply closed the native share sheet,
      so don't present that as a failure.
    */
    if (error && error.name === "AbortError") {
      return;
    }

    setShareFeedback("Try again", "share-error");
  }
}

if (shareButton) {
  shareButton.addEventListener("click", shareCountdown);
}


/* v48: practical milestone, based on the same local clock as the countdown. */
function updateHubMilestone() {
  const el = document.getElementById('hub-milestone');
  if (!el) return;
  const now = new Date();
  const target = getChristmasTarget(now);
  const days = Math.round((Date.UTC(target.getFullYear(),11,25)-Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()))/86400000);
  let text;
  if (days === 0) text = 'Christmas Day is here! Enjoy a moment with the people and traditions that matter to you.';
  else if (days === 1) text = 'It’s Christmas Eve. Set aside a little time for your favourite festive ritual.';
  else if (days <= 7) text = `Just ${days} sleeps left. Make a short list of anything still to do, then leave some time to enjoy the season.`;
  else if (days <= 14) text = `Only ${days} sleeps left. Check your gift wrapping, travel plans and Christmas Day arrangements.`;
  else if (now.getMonth() === 11) text = `There are ${days} sleeps left. Open today’s Advent door and pick one small festive activity for this week.`;
  else text = `There are ${days} sleeps until Christmas. The Advent calendar opens on 1 December; meanwhile, explore our guides and plan at your own pace.`;
  if (el.textContent !== text) el.textContent = text;
}
updateHubMilestone();
setInterval(updateHubMilestone, 60000);
