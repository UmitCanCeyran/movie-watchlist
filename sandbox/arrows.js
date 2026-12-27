console.log("Sandbox läuft!");

// 1. Original
function isWatchedOld(movie) {
    return movie.watched === true;
}

// 1. Arrow-Version
const isWatchedNew = (movie) => movie.watched === true;

// Test
const inception = { title: "Inception", watched: true };
const dune = { title: "Dune", watched: false };

console.log(isWatchedOld(inception), isWatchedOld(dune)); // true false
console.log(isWatchedNew(inception), isWatchedNew(dune)); // true false

console.log(isWatchedOld(inception), isWatchedOld(dune)); // true false
console.log(isWatchedNew(inception), isWatchedNew(dune)); // soll auch: true false


// 2. Original
function formatEntryOld(title, year) { return title + " (" + year + ")"; }

// 2. Deine Arrow-Version:
//const formatEntryNew = (title, year) => title + " (" + year + ")";

//oder modern:
const formatEntryModern = (title, year) => `${title} (${year})`;



console.log(formatEntryOld("Dune", 2021)); // Dune (2021)
//console.log(formatEntryNew("Dune", 2021)); // Dune (2021)
console.log(formatEntryModern("Dune", 2021)); // soll auch: Dune (2021)

// 3. Original
function clampOld(val, min, max) { if (val < min) return min; if (val > max) return max; return val; }

// 3. Deine Arrow-Version:
const clampNew = (val, min, max) => Math.max(min, Math.min(val, max));

console.log(clampOld(15, 1, 10), clampOld(-3, 1, 10), clampOld(5, 1, 10)); // 10 1 5
console.log(clampNew(15, 1, 10), clampNew(-3, 1, 10), clampNew(5, 1, 10)); // soll auch: 10 1 5

const clampBlock = (val, min, max) => {
  if (val < min) return min;
  if (val > max) return max;
  return val;
};
console.log(clampBlock(15, 1, 10), clampBlock(-3, 1, 10), clampBlock(5, 1, 10)); // 10 1 5

/* // 4. Original
function getIdsOld(items) { return items.map(function(item) { return item.id; }); }

// 4. Deine Arrow-Version:
const getIdsNew = (items) => items.map(function(item) { 
    return item.id; 
}); 

const list = [{ id: 1 }, { id: 2 }, { id: 3 }];
console.log(getIdsOld(list)); // [ 1, 2, 3 ]
console.log(getIdsNew(list));    // soll auch: [ 1, 2, 3 ] */


// 4. Original
function getIdsOld(items) { return items.map(function(item) { return item.id; }); }

// 4. Deine Arrow-Version:
const getIds = items => items.map(item => item.id);

const list = [{ id: 1 }, { id: 2 }, { id: 3 }];
console.log(getIdsOld(list)); // [ 1, 2, 3 ]
console.log(getIds(list));    // soll auch: [ 1, 2, 3 ]

// 5. Original
function buildMovieOld(title) { return { title: title, watched: false, rating: null }; }

// 5. Deine Arrow-Version:
const buildMovieNew = (title) => ({ title: title, watched: false, rating: null });  

console.log(buildMovieOld("Dune")); // { title: 'Dune', watched: false, rating: null }
console.log(buildMovieNew("Dune"));    // soll auch: dasselbe


// ============================================================
//  Lektion 2 — Sandbox: Arrow Functions & Scope
//  Ausführen mit:  node sandbox/arrows.js
// ============================================================
//
//  DAS GROSSE BILD
//  Eine Arrow Function ist dieselbe Funktion in kürzerer Form.
//  Die 4 Schritte, um eine normale Funktion umzubauen:
//    1. "function" weg
//    2. In eine const packen (gibt der Funktion einen Namen)
//    3. "=>" zwischen Parameter und Body
//    4. Nur EIN Ausdruck? → { } und return weg (Concise Body)
//
//  Merksätze für die Klammern:
//    x => ...        1 Parameter   → keine () nötig
//    (a, b) => ...   0 oder 2+     → () Pflicht
//    x => ({ ... })  Objekt zurück → in () wickeln!
// ============================================================

console.log("Sandbox läuft!");


// ------------------------------------------------------------
// 1. isWatched — der einfachste Fall
//    1 Parameter + 1 Ausdruck → alles darf weg
// ------------------------------------------------------------
function isWatchedOld(movie) {
  return movie.watched === true;
}

const isWatched = movie => movie.watched === true;

const inception = { title: "Inception", watched: true };
const dune = { title: "Dune", watched: false };

console.log(isWatchedOld(inception), isWatchedOld(dune)); // true false
console.log(isWatched(inception), isWatched(dune));       // true false


// ------------------------------------------------------------
// 2. formatEntry — zwei Parameter
//    2 Parameter → die () müssen bleiben
// ------------------------------------------------------------
function formatEntryOld(title, year) {
  return title + " (" + year + ")";
}

// Klassisch mit + verkettet:
// const formatEntry = (title, year) => title + " (" + year + ")";

// Modern mit Template Literal — liest sich wie ein fertiger Satz:
const formatEntry = (title, year) => `${title} (${year})`;

console.log(formatEntryOld("Dune", 2021)); // Dune (2021)
console.log(formatEntry("Dune", 2021));    // Dune (2021)


// ------------------------------------------------------------
// 3. clamp — mehrere Anweisungen
//    Schritt 4 ist eine PRÜFUNG, kein Automatismus:
//    3 Anweisungen ≠ 1 Ausdruck → Block Body bleibt
// ------------------------------------------------------------
function clampOld(val, min, max) {
  if (val < min) return min;
  if (val > max) return max;
  return val;
}

// Die Lösung, die die Aufgabe will: Block Body mit { } und return
const clampBlock = (val, min, max) => {
  if (val < min) return min;
  if (val > max) return max;
  return val;
};

// Bonus-Trick: mit Math wird daraus EIN Ausdruck → Concise Body geht
// Math.min deckelt nach oben, Math.max hebt nach unten an
const clamp = (val, min, max) => Math.max(min, Math.min(val, max));

console.log(clampOld(15, 1, 10), clampOld(-3, 1, 10), clampOld(5, 1, 10));       // 10 1 5
console.log(clampBlock(15, 1, 10), clampBlock(-3, 1, 10), clampBlock(5, 1, 10)); // 10 1 5
console.log(clamp(15, 1, 10), clamp(-3, 1, 10), clamp(5, 1, 10));                // 10 1 5


// ------------------------------------------------------------
// 4. getIds — Funktion IN einer Funktion (russische Puppen)
//    Erst jede Puppe einzeln reduzieren, dann ineinanderstecken.
//
//    Äussere Funktion → wird AUFGERUFEN → braucht einen Namen (const)
//    Innerer Callback → wird nur ÜBERGEBEN → braucht keinen Namen
//
//    Beim Reduzieren fällt weg: function, { }, return
//    Es BLEIBT immer stehen:   Parameter + Pfeil  (item =>)
// ------------------------------------------------------------
function getIdsOld(items) {
  return items.map(function (item) { return item.id; });
}

// Innen:  function(item) { return item.id; }  →  item => item.id
// Aussen: const getIds = items => items.map( ...hier rein... )
const getIds = items => items.map(item => item.id);

const list = [{ id: 1 }, { id: 2 }, { id: 3 }];
console.log(getIdsOld(list)); // [ 1, 2, 3 ]
console.log(getIds(list));    // [ 1, 2, 3 ]


// ------------------------------------------------------------
// 5. buildMovie — die Objekt-Falle
//    { direkt nach => liest JavaScript als Block Body, nicht als Objekt.
//    Die ( ) sagen: "Achtung, das ist ein Wert!"
// ------------------------------------------------------------
function buildMovieOld(title) {
  return { title: title, watched: false, rating: null };
}

// ✗ const buildMovie = title => { title: title, ... };   → SyntaxError
const buildMovie = title => ({ title: title, watched: false, rating: null });

// Shorthand: heissen Schlüssel und Variable gleich, reicht "title"
// const buildMovie = title => ({ title, watched: false, rating: null });

console.log(buildMovieOld("Dune")); // { title: 'Dune', watched: false, rating: null }
console.log(buildMovie("Dune"));    // { title: 'Dune', watched: false, rating: null }


// ============================================================
//  AUFGABE 2 — Scope vorhersagen
//  Bild: Der Code ist ein Haus.
//    var        gehört dem ganzen Stockwerk (der Funktion)
//    let/const  gehören nur dem Zimmer { }
// ============================================================

// ------------------------------------------------------------
// Snippet 1 — Shadowing
// Mein Tipp: inner, dann outer  ✓
// Das innere let x ist eine EIGENE Variable, die das äussere x
// im Zimmer verdeckt wie ein Schatten. Nach dem } ist sie weg.
// ------------------------------------------------------------
let x = "outer";
{
  let x = "inner";
  console.log(x); // inner
}
console.log(x);   // outer


// ------------------------------------------------------------
// Snippet 2 — var leakt aus der Schleife
// Mein Tipp: undefined  ✗  → richtig: 3
// Mein Satz: (hier in eigenen Worten, was ich falsch verstanden habe)
//
// Ablauf: i = 0, 1, 2 laufen durch → i++ macht 3 → 3 < 3? nein → Ende.
// var gehört dem Stockwerk → i ist NACH der Schleife noch da.
// Mit let wäre es ein ReferenceError.
// (undefined gibt's bei var nur, wenn man VOR der Zuweisung liest → Hoisting)
// ------------------------------------------------------------
for (var i = 0; i < 3; i++) {}
console.log(i); // 3


// ------------------------------------------------------------
// Snippet 3 — const: Schild fix, Inhalt nicht
// Mein Tipp: 4 ✓ / letzte Zeile überschreibt das Array ✗
// Mein Satz: (hier in eigenen Worten, was ich falsch verstanden habe)
//
// Bild: const ist ein Namensschild, das an EINER Box festklebt.
//   arr.push(4)    → etwas IN die Box legen      → erlaubt
//   arr = [5,6,7]  → Schild an NEUE Box hängen   → TypeError
// ------------------------------------------------------------
const arr = [1, 2, 3];
arr.push(4);
console.log(arr.length); // 4
// arr = [5, 6, 7];      // TypeError: Assignment to constant variable.