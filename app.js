/* RenaeFlix — app logic
   Plain JavaScript, no build step, no server.
   Films play in full from the Internet Archive; trailers play from YouTube.
   My List + free accounts live only in this browser (localStorage). */

"use strict";

/* ================= Catalog =================
   FILMS: 15 public-domain classics, full movies via archive.org embeds.
   TRAILERS: 24 newer titles, YouTube trailer embeds only.
   Every embed URL below was verified before shipping. */

const FILMS = [
  {
    id: "night-of-the-living-dead",
    title: "Night of the Living Dead",
    year: 1968,
    runtime: 96,
    genre: "Horror",
    row: "horror",
    director: "George A. Romero",
    cast: "Duane Jones, Judith O’Dea, Karl Hardman",
    synopsis:
      "Seven strangers barricade themselves in a farmhouse while the dead rise outside. The film that invented the modern zombie movie.",
    archiveId: "Night.Of.The.Living.Dead_1080p",
    poster: "assets/night-of-the-living-dead.jpg",
  },
  {
    id: "nosferatu",
    title: "Nosferatu",
    year: 1922,
    runtime: 92,
    genre: "Horror",
    row: "horror",
    director: "F. W. Murnau",
    cast: "Max Schreck, Greta Schröder, Gustav von Wangenheim",
    synopsis:
      "Count Orlok, a Transylvanian vampire, brings plague and terror to a German town. A silent horror landmark.",
    archiveId: "Nosferatu1922",
    poster: "assets/nosferatu.jpg",
  },
  {
    id: "the-cabinet-of-dr-caligari",
    title: "The Cabinet of Dr. Caligari",
    year: 1920,
    runtime: 72,
    genre: "Horror",
    row: "horror",
    director: "Robert Wiene",
    cast: "Werner Krauss, Conrad Veidt, Friedrich Fehér",
    synopsis:
      "A mad doctor uses a sleepwalker to commit murders. A landmark of German Expressionist cinema.",
    archiveId: "thecabinetofdrcaligari",
    poster: "assets/the-cabinet-of-dr-caligari.jpg",
  },
  {
    id: "the-phantom-of-the-opera",
    title: "The Phantom of the Opera",
    year: 1925,
    runtime: 106,
    genre: "Horror",
    row: "horror",
    director: "Rupert Julian",
    cast: "Lon Chaney, Mary Philbin, Norman Kerry",
    synopsis:
      "A disfigured composer haunts the Paris Opera House, obsessed with a young singer.",
    archiveId: "ThePhantomoftheOpera",
    poster: "assets/the-phantom-of-the-opera.jpg",
  },
  {
    id: "the-general",
    title: "The General",
    year: 1926,
    runtime: 79,
    genre: "Silent Comedy",
    row: "silent-comedy",
    director: "Buster Keaton, Clyde Bruckman",
    cast: "Buster Keaton, Marion Mack",
    synopsis:
      "A train engineer chases Union spies who stole his beloved locomotive — Keaton’s silent masterpiece.",
    archiveId: "The_General_Buster_Keaton",
    poster: "assets/the-general.jpg",
  },
  {
    id: "sherlock-jr",
    title: "Sherlock Jr.",
    year: 1924,
    runtime: 45,
    genre: "Silent Comedy",
    row: "silent-comedy",
    director: "Buster Keaton",
    cast: "Buster Keaton, Kathryn McGuire",
    synopsis:
      "A projectionist dreams himself into the movie on screen to solve a mystery.",
    archiveId: "sherlock-jr.-1924",
    poster: "assets/sherlock-jr.jpg",
  },
  {
    id: "the-kid",
    title: "The Kid",
    year: 1921,
    runtime: 68,
    genre: "Silent Comedy",
    row: "silent-comedy",
    director: "Charlie Chaplin",
    cast: "Charlie Chaplin, Jackie Coogan",
    synopsis:
      "The Tramp raises an abandoned child — Chaplin’s first feature, funny and tender.",
    archiveId: "Brzdac1921",
    poster: "assets/the-kid.jpg",
  },
  {
    id: "steamboat-bill-jr",
    title: "Steamboat Bill Jr.",
    year: 1928,
    runtime: 69,
    genre: "Silent Comedy",
    row: "silent-comedy",
    director: "Buster Keaton, Charles Reisner",
    cast: "Buster Keaton, Ernest Torrence",
    synopsis:
      "A scrawny college boy tries to impress his steamboat-captain father, ending in a legendary cyclone scene.",
    archiveId: "SteamboatBillJr",
    poster: "assets/steamboat-bill-jr.jpg",
  },
  {
    id: "metropolis",
    title: "Metropolis",
    year: 1927,
    runtime: 60,
    genre: "Sci-Fi",
    row: "scifi-cult",
    director: "Fritz Lang",
    cast: "Brigitte Helm, Alfred Abel, Gustav Fröhlich",
    synopsis:
      "In a futuristic city, a worker uprising and a robot double threaten the order. Pathescope abridged cut (about 60 min).",
    archiveId: "youtube-bmNn-hKND4A",
    poster: "assets/metropolis.jpg",
  },
  {
    id: "plan-9-from-outer-space",
    title: "Plan 9 from Outer Space",
    year: 1959,
    runtime: 78,
    genre: "Cult",
    row: "scifi-cult",
    director: "Ed Wood",
    cast: "Bela Lugosi, Vampira, Lyle Talbot",
    synopsis:
      "Aliens resurrect the dead to stop humanity — famously “the worst movie ever made,” shown here in the colorized version.",
    archiveId: "plan-94-k",
    poster: "assets/plan-9-from-outer-space.jpg",
  },
  {
    id: "a-trip-to-the-moon",
    title: "A Trip to the Moon",
    year: 1902,
    runtime: 13,
    genre: "Sci-Fi",
    row: "scifi-cult",
    director: "Georges Méliès",
    cast: "Georges Méliès, Jeanne d’Alcy",
    synopsis:
      "Astronomers blast off to the moon in a capsule and meet its strange inhabitants — cinema’s first sci-fi classic.",
    archiveId: "ATripToTheMoonGeorgeMelies",
    poster: "assets/a-trip-to-the-moon.jpg",
  },
  {
    id: "reefer-madness",
    title: "Reefer Madness",
    year: 1936,
    runtime: 68,
    genre: "Cult",
    row: "scifi-cult",
    director: "Louis J. Gasnier",
    cast: "Dorothy Short, Kenneth Craig",
    synopsis:
      "A melodramatic warning about marijuana that became a beloved camp classic.",
    archiveId: "ReeferMadness_479",
    poster: "assets/reefer-madness.jpg",
  },
  {
    id: "his-girl-friday",
    title: "His Girl Friday",
    year: 1940,
    runtime: 92,
    genre: "Comedy",
    row: "golden-age",
    director: "Howard Hawks",
    cast: "Cary Grant, Rosalind Russell",
    synopsis:
      "A newspaper editor tries to stop his star reporter — and ex-wife — from quitting. The fastest-talking comedy of the Golden Age.",
    archiveId: "his_girl_friday",
    poster: "assets/his-girl-friday.jpg",
  },
  {
    id: "detour",
    title: "Detour",
    year: 1945,
    runtime: 68,
    genre: "Film Noir",
    row: "golden-age",
    director: "Edgar G. Ulmer",
    cast: "Tom Neal, Ann Savage",
    synopsis:
      "A hitchhiking pianist’s bad luck spirals into murder and fate — a lean, haunting noir classic.",
    archiveId: "Detour",
    poster: "assets/detour.jpg",
  },
  {
    id: "charade",
    title: "Charade",
    year: 1963,
    runtime: 113,
    genre: "Comedy / Mystery",
    row: "golden-age",
    director: "Stanley Donen",
    cast: "Cary Grant, Audrey Hepburn",
    synopsis:
      "A widow in Paris is chased by men hunting her husband’s fortune — Hitchcock-style suspense with sparkling wit.",
    archiveId:
      "charade-1963-cary-grant-audrey-hepburn-comedy-mystery-romance-thriller-full-movie",
    poster: "assets/charade.jpg",
  },
];

const TRAILERS = [
  {
    id: "star-wars",
    title: "Star Wars",
    year: 1977,
    genre: "Action",
    section: "70s Action",
    youtubeId: "vZ734NWnAHA",
    poster: "assets/trailer-star-wars.jpg",
  },
  {
    id: "jaws",
    title: "Jaws",
    year: 1975,
    genre: "Action",
    section: "70s Action",
    youtubeId: "U1fu_sA7XhE",
    poster: "assets/trailer-jaws.jpg",
  },
  {
    id: "rocky",
    title: "Rocky",
    year: 1976,
    genre: "Action",
    section: "70s Action",
    youtubeId: "-Hk-LYcavrw",
    poster: "assets/trailer-rocky.jpg",
  },
  {
    id: "grease",
    title: "Grease",
    year: 1978,
    genre: "Rom-Com",
    section: "70s & 80s Rom-Coms",
    youtubeId: "THd96gHV7Tg",
    poster: "assets/trailer-grease.jpg",
  },
  {
    id: "when-harry-met-sally",
    title: "When Harry Met Sally",
    year: 1989,
    genre: "Rom-Com",
    section: "70s & 80s Rom-Coms",
    youtubeId: "-E10AcydCuk",
    poster: "assets/trailer-when-harry-met-sally.jpg",
  },
  {
    id: "die-hard",
    title: "Die Hard",
    year: 1988,
    genre: "Action",
    section: "80s Action",
    youtubeId: "jaJuwKCmJbY",
    poster: "assets/trailer-die-hard.jpg",
  },
  {
    id: "back-to-the-future",
    title: "Back to the Future",
    year: 1985,
    genre: "Action",
    section: "80s Action",
    youtubeId: "WRrCVyT09ow",
    poster: "assets/trailer-back-to-the-future.jpg",
  },
  {
    id: "ghostbusters",
    title: "Ghostbusters",
    year: 1984,
    genre: "Action",
    section: "80s Action",
    youtubeId: "wQAljlSmjC8",
    poster: "assets/trailer-ghostbusters.jpg",
  },
  {
    id: "the-matrix",
    title: "The Matrix",
    year: 1999,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "tGgCqGm_6Hs",
    poster: "assets/trailer-the-matrix.jpg",
  },
  {
    id: "gladiator",
    title: "Gladiator",
    year: 2000,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "P5ieIbInFpg",
    poster: "assets/trailer-gladiator.jpg",
  },
  {
    id: "independence-day",
    title: "Independence Day",
    year: 1996,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "B1E7h3SeMDk",
    poster: "assets/trailer-independence-day.jpg",
  },
  {
    id: "men-in-black",
    title: "Men in Black",
    year: 1997,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "UxUTTrU6PA4",
    poster: "assets/trailer-men-in-black.jpg",
  },
  {
    id: "the-mummy",
    title: "The Mummy",
    year: 1999,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "f7oKxlaUBac",
    poster: "assets/trailer-the-mummy.jpg",
  },
  {
    id: "spider-man",
    title: "Spider-Man",
    year: 2002,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "t06RUxPbp_c",
    poster: "assets/trailer-spider-man.jpg",
  },
  {
    id: "rush-hour",
    title: "Rush Hour",
    year: 1998,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "JMiFsFQcFLE",
    poster: "assets/trailer-rush-hour.jpg",
  },
  {
    id: "mission-impossible-2",
    title: "Mission: Impossible 2",
    year: 2000,
    genre: "Action",
    section: "90s & 2000s Action",
    youtubeId: "hSPtsCQq52k",
    poster: "assets/trailer-mission-impossible-2.jpg",
  },
  {
    id: "my-best-friends-wedding",
    title: "My Best Friend's Wedding",
    year: 1997,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "7gRQFgdtAXs",
    poster: "assets/trailer-my-best-friends-wedding.jpg",
  },
  {
    id: "notting-hill",
    title: "Notting Hill",
    year: 1999,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "4RI0QvaGoiI",
    poster: "assets/trailer-notting-hill.jpg",
  },
  {
    id: "10-things-i-hate-about-you",
    title: "10 Things I Hate About You",
    year: 1999,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "uE7qjQlfoRs",
    poster: "assets/trailer-10-things-i-hate-about-you.jpg",
  },
  {
    id: "bridget-joness-diary",
    title: "Bridget Jones's Diary",
    year: 2001,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "xjlKnDWZYzc",
    poster: "assets/trailer-bridget-joness-diary.jpg",
  },
  {
    id: "legally-blonde",
    title: "Legally Blonde",
    year: 2001,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "vWOHwI_FgAo",
    poster: "assets/trailer-legally-blonde.jpg",
  },
  {
    id: "how-to-lose-a-guy-in-10-days",
    title: "How to Lose a Guy in 10 Days",
    year: 2003,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "2ZMGk_Ml1fc",
    poster: "assets/trailer-how-to-lose-a-guy-in-10-days.jpg",
  },
  {
    id: "13-going-on-30",
    title: "13 Going on 30",
    year: 2004,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "_pmFp2W65Fs",
    poster: "assets/trailer-13-going-on-30.jpg",
  },
  {
    id: "50-first-dates",
    title: "50 First Dates",
    year: 2004,
    genre: "Rom-Com",
    section: "90s & 2000s Rom-Coms",
    youtubeId: "17KJk3ErIx0",
    poster: "assets/trailer-50-first-dates.jpg",
  },
];

const ROWS = [
  { title: "Horror Classics", row: "horror" },
  { title: "Silent Comedy Classics", row: "silent-comedy" },
  { title: "Sci-Fi & Cult", row: "scifi-cult" },
  { title: "Golden Age Classics", row: "golden-age" },
];

const REEL_SECTIONS = [
  "70s Action",
  "70s & 80s Rom-Coms",
  "80s Action",
  "90s & 2000s Action",
  "90s & 2000s Rom-Coms",
];

/* Item keys look like "film:night-of-the-living-dead" or "trailer:jaws". */
function itemKey(item) {
  return (item.archiveId ? "film:" : "trailer:") + item.id;
}

function findItem(key) {
  const parts = key.split(":");
  const list = parts[0] === "film" ? FILMS : TRAILERS;
  return (
    list.find(function (it) {
      return it.id === parts[1];
    }) || null
  );
}

/* ================= Small helpers ================= */

function $(sel) {
  return document.querySelector(sel);
}

/* Images are stored beside index.html in this project folder. */
function assetUrl(path) {
  return path.replace(/^assets\//, "");
}

function h(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

let toastTimer = null;
function toast(msg) {
  const box = $("#toast");
  box.textContent = msg;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    box.classList.remove("show");
  }, 2600);
}

/* ================= Storage: My List + accounts =================
   Everything is localStorage only — nothing leaves this browser. */

function currentUser() {
  try {
    return localStorage.getItem("renaeflix_user") || null;
  } catch (e) {
    return null;
  }
}

function myListKey() {
  const user = currentUser();
  return "renaeflix_mylist_" + (user || "guest");
}

function getMyList() {
  try {
    const raw = localStorage.getItem(myListKey());
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}

function saveMyList(list) {
  try {
    localStorage.setItem(myListKey(), JSON.stringify(list));
  } catch (e) {
    /* storage unavailable */
  }
}

function isInList(key) {
  return getMyList().indexOf(key) !== -1;
}

function toggleMyList(key) {
  const list = getMyList();
  const at = list.indexOf(key);
  const item = findItem(key);
  if (at === -1) {
    list.push(key);
    saveMyList(list);
    toast("Added to My List: " + (item ? item.title : ""));
  } else {
    list.splice(at, 1);
    saveMyList(list);
    toast("Removed from My List: " + (item ? item.title : ""));
  }
  updateMyListBadge();
  refreshListButtons();
  if ($("#view-mylist").classList.contains("active")) renderMyList();
}

function getUsers() {
  try {
    const raw = localStorage.getItem("renaeflix_users");
    const users = raw ? JSON.parse(raw) : {};
    return users && typeof users === "object" ? users : {};
  } catch (e) {
    return {};
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem("renaeflix_users", JSON.stringify(users));
  } catch (e) {
    /* storage unavailable */
  }
}

/* ================= Cards ================= */

function myListButton(item) {
  const key = itemKey(item);
  const btn = h(
    "button",
    "mini-btn" + (isInList(key) ? " in-list" : ""),
    isInList(key) ? "✓ In List" : "+ My List",
  );
  btn.type = "button";
  btn.dataset.key = key;
  btn.addEventListener("click", function (ev) {
    ev.stopPropagation();
    toggleMyList(key);
  });
  return btn;
}

function refreshListButtons() {
  document.querySelectorAll(".mini-btn[data-key]").forEach(function (btn) {
    const inList = isInList(btn.dataset.key);
    btn.classList.toggle("in-list", inList);
    btn.textContent = inList ? "✓ In List" : "+ My List";
  });
}

function posterImg(item, cls) {
  const wrap = h("div", "card-poster-wrap");
  const img = document.createElement("img");
  img.className = cls || "card-poster";
  img.src = assetUrl(item.poster);
  img.alt = item.title + " poster";
  img.loading = "lazy";
  img.addEventListener("error", function () {
    const card = wrap.closest(".card, .reel-card");
    if (card) card.classList.add("no-poster");
    const fallback = h("div", "card-poster-fallback", item.title);
    wrap.innerHTML = "";
    wrap.appendChild(fallback);
  });
  wrap.appendChild(img);
  return wrap;
}

function filmCard(film) {
  const card = h("article", "card");
  card.appendChild(posterImg(film));

  const body = h("div", "card-body");
  body.appendChild(h("h3", "card-title", film.title));
  body.appendChild(
    h("p", "card-meta", film.year + " · " + film.runtime + " min"),
  );

  const actions = h("div", "card-actions");
  const play = h("button", "mini-btn", "▶ Play");
  play.type = "button";
  play.addEventListener("click", function () {
    openPlayer(film);
  });
  const info = h("button", "mini-btn", "Details");
  info.type = "button";
  info.addEventListener("click", function () {
    openDetails(film);
  });
  actions.appendChild(play);
  actions.appendChild(info);
  actions.appendChild(myListButton(film));
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

function trailerCard(trailer) {
  const card = h("article", "reel-card");
  const wrap = h("div", "reel-poster-wrap");
  const img = document.createElement("img");
  img.className = "reel-poster";
  img.src = assetUrl(trailer.poster);
  img.alt = trailer.title + " trailer thumbnail";
  img.loading = "lazy";
  img.addEventListener("error", function () {
    card.classList.add("no-poster");
    wrap.innerHTML = "";
    wrap.appendChild(h("div", "card-poster-fallback", trailer.title));
  });
  wrap.appendChild(img);
  const overlay = h("div", "reel-play-overlay");
  const playBtn = h("button", "reel-play-btn", "▶");
  playBtn.type = "button";
  playBtn.setAttribute("aria-label", "Play trailer for " + trailer.title);
  playBtn.addEventListener("click", function () {
    openPlayer(trailer);
  });
  overlay.appendChild(playBtn);
  wrap.appendChild(overlay);
  card.appendChild(wrap);

  const badge = h("span", "badge-trailer", "TRAILER");
  card.appendChild(badge);

  const body = h("div", "reel-body");
  body.appendChild(h("h3", "reel-title", trailer.title));
  body.appendChild(
    h(
      "p",
      "reel-meta",
      trailer.year + " · " + trailer.genre + " · Trailer only",
    ),
  );
  const actions = h("div", "reel-actions");
  const play = h("button", "btn btn-play", "▶ Play Trailer");
  play.type = "button";
  play.addEventListener("click", function () {
    openPlayer(trailer);
  });
  actions.appendChild(play);
  actions.appendChild(myListButton(trailer));
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

/* ================= Render: Browse / Reels / My List / Search ================= */

function renderBrowse() {
  const host = $("#browse-rows");
  host.innerHTML = "";
  ROWS.forEach(function (rowDef) {
    const films = FILMS.filter(function (f) {
      return f.row === rowDef.row;
    });
    if (!films.length) return;
    const section = h("section", "row");
    section.appendChild(h("h2", "row-title", rowDef.title));
    const rail = h("div", "rail");
    films.forEach(function (film) {
      rail.appendChild(filmCard(film));
    });
    section.appendChild(rail);
    host.appendChild(section);
  });
}

function renderReels() {
  const host = $("#reels-feed");
  host.innerHTML = "";
  REEL_SECTIONS.forEach(function (sectionName) {
    const items = TRAILERS.filter(function (t) {
      return t.section === sectionName;
    });
    if (!items.length) return;
    host.appendChild(h("h3", "reel-section-title", sectionName));
    items.forEach(function (trailer) {
      host.appendChild(trailerCard(trailer));
    });
  });
}

function renderMyList() {
  const grid = $("#mylist-grid");
  const empty = $("#mylist-empty");
  const sub = $("#mylist-sub");
  grid.innerHTML = "";
  const keys = getMyList();
  const items = keys.map(findItem).filter(Boolean);
  const user = currentUser();
  sub.textContent = user
    ? "Saved to your account (" + user + ")."
    : "Saved on this browser as a guest — create a free account to keep it with you.";
  if (!items.length) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  items.forEach(function (item) {
    if (item.archiveId) grid.appendChild(filmCard(item));
    else grid.appendChild(trailerCard(item));
  });
}

function renderSearch(query) {
  const q = query.trim().toLowerCase();
  const box = $("#search-results");
  const grid = $("#search-results-grid");
  const rowsHost = $("#browse-rows");
  const hero = $("#hero");
  if (!q) {
    box.hidden = true;
    rowsHost.hidden = false;
    hero.hidden = false;
    return;
  }
  const all = FILMS.concat(TRAILERS);
  const hits = all.filter(function (it) {
    const hay = (
      it.title +
      " " +
      (it.director || "") +
      " " +
      it.genre
    ).toLowerCase();
    return hay.indexOf(q) !== -1;
  });
  $("#search-results-sub").textContent = hits.length
    ? hits.length +
      " result" +
      (hits.length === 1 ? "" : "s") +
      ' for "' +
      query.trim() +
      '"'
    : 'No matches for "' + query.trim() + '". Try another title.';
  grid.innerHTML = "";
  hits.forEach(function (item) {
    grid.appendChild(item.archiveId ? filmCard(item) : trailerCard(item));
  });
  box.hidden = false;
  rowsHost.hidden = true;
  hero.hidden = true;
}

function updateMyListBadge() {
  const n = getMyList().length;
  $("#mylist-count").textContent = n ? "(" + n + ")" : "";
}

/* ================= Views / tabs ================= */

function showView(name) {
  document.querySelectorAll(".view").forEach(function (v) {
    v.classList.remove("active");
  });
  document.querySelectorAll(".nav-tab").forEach(function (t) {
    t.classList.toggle("active", t.dataset.view === name);
  });
  const view = $("#view-" + name);
  if (view) view.classList.add("active");
  if (name === "mylist") renderMyList();
  if (name === "browse") renderSearch($("#search-input").value);
  try {
    if (typeof window.scrollTo === "function") window.scrollTo({ top: 0 });
  } catch (e) {
    /* scrolling not supported in this environment */
  }
}

/* ================= Player + details ================= */

function embedUrl(item) {
  if (item.archiveId) return "https://archive.org/embed/" + item.archiveId;
  return (
    "https://www.youtube.com/embed/" + item.youtubeId + "?autoplay=1&rel=0"
  );
}

function openPlayer(item) {
  const wrap = $("#player-frame-wrap");
  wrap.innerHTML = "";
  const frame = document.createElement("iframe");
  frame.src = embedUrl(item);
  frame.title = (item.archiveId ? "Watch " : "Trailer: ") + item.title;
  frame.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.allowFullscreen = true;
  wrap.appendChild(frame);
  $("#player-title").textContent = item.title + " (" + item.year + ")";
  $("#player-note").textContent = item.archiveId
    ? "Full movie — streaming free from the Internet Archive."
    : "Official trailer — YouTube. Full movies for newer titles are not free to stream.";
  $("#player-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePlayer() {
  $("#player-frame-wrap").innerHTML = "";
  $("#player-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

function openDetails(film) {
  const body = $("#details-body");
  body.innerHTML = "";
  const img = document.createElement("img");
  img.className = "details-poster";
  img.src = assetUrl(film.poster);
  img.alt = film.title + " poster";
  img.addEventListener("error", function () {
    img.style.display = "none";
  });
  body.appendChild(img);
  body.appendChild(h("h2", null, film.title + " (" + film.year + ")"));
  const meta = h("p", "details-meta");
  meta.innerHTML = "";
  const b1 = h("b", null, film.runtime + " min");
  meta.appendChild(b1);
  meta.appendChild(
    document.createTextNode(
      " · Directed by " + film.director + " · " + film.genre,
    ),
  );
  body.appendChild(meta);
  const cast = h("p", null, "Starring: " + film.cast);
  body.appendChild(cast);
  const syn = h("p", null, film.synopsis);
  body.appendChild(syn);
  const actions = h("div", "details-actions");
  const play = h("button", "btn btn-play", "▶ Play Movie");
  play.type = "button";
  play.addEventListener("click", function () {
    closeDetails();
    openPlayer(film);
  });
  actions.appendChild(play);
  actions.appendChild(myListButton(film));
  body.appendChild(actions);
  $("#details-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeDetails() {
  $("#details-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

/* ================= Account ================= */

let accountMode = "login";

function setAccountMode(mode) {
  accountMode = mode;
  document.querySelectorAll(".account-tab").forEach(function (tab) {
    tab.classList.toggle("active", tab.dataset.mode === mode);
  });
  $("#account-submit").textContent =
    mode === "create" ? "Create free account" : "Log in";
  $("#account-error").textContent = "";
}

function refreshAccountUI() {
  const user = currentUser();
  const btn = $("#account-btn");
  if (user) {
    btn.textContent = user;
    btn.classList.add("logged-in");
    $("#account-forms").hidden = true;
    $("#account-logged-in").hidden = false;
    $("#account-welcome").textContent =
      "Logged in as " + user + ". Your My List is saved to this account.";
    $("#account-title").textContent = "Your RenaeFlix account";
  } else {
    btn.textContent = "Log in";
    btn.classList.remove("logged-in");
    $("#account-forms").hidden = false;
    $("#account-logged-in").hidden = true;
    $("#account-title").textContent = "Your free RenaeFlix account";
  }
  updateMyListBadge();
}

function openAccount() {
  refreshAccountUI();
  $("#account-backdrop").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeAccount() {
  $("#account-backdrop").classList.remove("open");
  document.body.style.overflow = "";
}

function handleAccountSubmit(ev) {
  ev.preventDefault();
  const email = $("#account-email").value.trim().toLowerCase();
  const password = $("#account-password").value;
  const err = $("#account-error");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    err.textContent = "Enter a valid email address.";
    return;
  }
  if (password.length < 4) {
    err.textContent = "Password needs at least 4 characters.";
    return;
  }
  const users = getUsers();
  if (accountMode === "create") {
    if (users[email]) {
      err.textContent =
        "An account with that email already exists — try logging in.";
      return;
    }
    users[email] =
      password; /* demo storage only; never a real password store */
    saveUsers(users);
    logInAs(email);
    toast("Welcome to RenaeFlix, " + email + "!");
  } else {
    if (!users[email] || users[email] !== password) {
      err.textContent =
        "Email or password does not match. Try again or create a free account.";
      return;
    }
    logInAs(email);
    toast("Welcome back, " + email + "!");
  }
  closeAccount();
}

function logInAs(email) {
  /* Merge anything saved as a guest into the new account list. */
  const guestKey = "renaeflix_mylist_guest";
  let guest = [];
  try {
    const raw = localStorage.getItem(guestKey);
    guest = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(guest)) guest = [];
  } catch (e) {
    guest = [];
  }
  try {
    localStorage.setItem("renaeflix_user", email);
  } catch (e) {
    /* storage unavailable */
  }
  if (guest.length) {
    const merged = getMyList();
    guest.forEach(function (key) {
      if (merged.indexOf(key) === -1) merged.push(key);
    });
    saveMyList(merged);
    try {
      localStorage.removeItem(guestKey);
    } catch (e) {
      /* ignore */
    }
  }
  refreshAccountUI();
  renderMyList();
  refreshListButtons();
}

function logOut() {
  try {
    localStorage.removeItem("renaeflix_user");
  } catch (e) {
    /* ignore */
  }
  refreshAccountUI();
  renderMyList();
  refreshListButtons();
  toast("Logged out. Your guest list is separate from your account list.");
  closeAccount();
}

/* ================= Wire up ================= */

function init() {
  renderBrowse();
  renderReels();
  renderMyList();
  updateMyListBadge();
  refreshAccountUI();

  document.querySelectorAll(".nav-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      showView(tab.dataset.view);
    });
  });

  $("#logo-home").addEventListener("click", function (ev) {
    ev.preventDefault();
    $("#search-input").value = "";
    renderSearch("");
    showView("browse");
  });

  $("#search-input").addEventListener("input", function (ev) {
    showView("browse");
    renderSearch(ev.target.value);
  });

  const heroFilm = FILMS.find(function (f) {
    return f.id === "night-of-the-living-dead";
  });
  $("#hero-play").addEventListener("click", function () {
    if (heroFilm) openPlayer(heroFilm);
  });
  $("#hero-info").addEventListener("click", function () {
    if (heroFilm) openDetails(heroFilm);
  });

  $("#player-close").addEventListener("click", closePlayer);
  $("#player-close-btn").addEventListener("click", closePlayer);
  $("#player-backdrop").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) closePlayer();
  });

  $("#details-close").addEventListener("click", closeDetails);
  $("#details-backdrop").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) closeDetails();
  });

  $("#account-btn").addEventListener("click", openAccount);
  $("#account-close").addEventListener("click", closeAccount);
  $("#account-backdrop").addEventListener("click", function (ev) {
    if (ev.target === ev.currentTarget) closeAccount();
  });
  document.querySelectorAll(".account-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      setAccountMode(tab.dataset.mode);
    });
  });
  $("#account-form").addEventListener("submit", handleAccountSubmit);
  $("#logout-btn").addEventListener("click", logOut);

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      closePlayer();
      closeDetails();
      closeAccount();
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
