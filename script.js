const movies = {
  foreign: [
    "Pan's Labyrinth",
    "Spirited Away",
    "Slumdog Millionaire",
    "Crouching Tiger Hidden Dragon",
    "Parasite",
    "Animal",
    "City of God",
    "Kabhi Khushi Kabhie Gham"
  ],
  horror: [
    "The Shining",
    "Saw",
    "The Ring",
    "IT",
    "A Nightmare on Elm Street",
    "The Others",
    "Carrie",
    "The Exorcist",
    "Scream"
  ],
  comedy: [
    "Mrs. Doubtfire",
    "Liar Liar",
    "Napoleon Dynamite",
    "White Chicks",
    "Friday",
    "Bad Boys",
    "American Pie",
    "Beetlejuice",
    "Rush Hour"
  ],
  romance: [
    "The Notebook",
    "Titanic",
    "Dirty Dancing",
    "Ghost",
    "Cry Baby",
    "Casablanca",
    "Jerry Maguire",
    "Pretty Woman",
    "My Girl"
  ],
  action: [
    "The Matrix",
    "Gladiator",
    "Fast and the Furious",
    "Scarface",
    "Lord of the Rings",
    "Star Wars",
    "Saving Private Ryan",
    "X-Men",
    "Men in Black"
  ],
  drama: [
    "The Green Mile",
    "The Shawshank Redemption",
    "The Godfather",
    "Schindler's List",
    "Catch Me If You Can",
    "A Beautiful Mind",
    "Dead Poets Society",
    "American History X"
  ]
};

const genreButtons = document.querySelectorAll("button[data-genre]");
const movieCard = document.getElementById("movie-card");
const title = document.getElementById("movie-title");
const description = document.getElementById("movie-description"); // Optional
const image = document.getElementById("movie-image"); // Optional

genreButtons.forEach(button => {
  button.addEventListener("click", () => {
    const genre = button.dataset.genre;
    const genreList = movies[genre];
    const randomMovie = genreList[Math.floor(Math.random() * genreList.length)];

    title.textContent = randomMovie;
    image.src = ""; // Add image logic later if desired
    description.textContent = ""; // Add description logic later if desired
    movieCard.classList.remove("hidden");
  });
});

document.getElementById("surprise-btn").addEventListener("click", () => {
  const allMovies = Object.values(movies).flat();
  const randomMovie = allMovies[Math.floor(Math.random() * allMovies.length)];

  title.textContent = randomMovie;
  image.src = "";
  description.textContent = "";
  movieCard.classList.remove("hidden");
});

const movieCard = document.getElementById("movie-card");