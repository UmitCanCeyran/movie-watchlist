// Drei Filme in einem Array

const movies = [
    { id: 1, title: "Doomsday", watched: true, rating: 3 },
    { id: 2, title: "DuneIII", watched: false, rating: 4 },
    { id: 3, title: "Home alone", watched: true, rating: 5 },
];

const getUnwatched = movies => movies.filter(movie => movie.watched === false);
console.log(getUnwatched(movies));

const getTitles = movies => movies.map(movie => movie.title);
console.log(getTitles(movies));

const summarize = movie => `${movie.title} (${movie.rating})`;
console.log(summarize(movies[1]));