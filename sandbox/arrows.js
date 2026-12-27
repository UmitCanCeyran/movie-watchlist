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
