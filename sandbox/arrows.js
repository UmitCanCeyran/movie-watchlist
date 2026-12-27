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