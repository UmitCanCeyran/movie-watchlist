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