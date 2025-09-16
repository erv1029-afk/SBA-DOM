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

// Cache elements
const genreButtons = document.querySelectorAll("button[data-genre]");
const movieCard = document.getElementById("movie-card");
const title = document.getElementById("movie-title");
const image = document.getElementById("movie-image");
const description = document.getElementById("movie-description"); // Optional
const surpriseBtn = document.getElementById("surprise-btn");
const suggestionList = document.getElementById("suggestions");
const template = document.getElementById("movie-template");
const movieDisplay = document.getElementById("movie-display");
const form = document.getElementById("movie-quiz");

// DOM navigation example
const firstGenre = genreButtons[0].parentNode.firstChild;
const lastGenre = genreButtons[0].parentNode.lastChild;
const nextGenre = genreButtons[0].nextElementSibling;


// Genre button logic
genreButtons.forEach(button => {
  button.addEventListener("click", () => {
    const genre = button.dataset.genre;
    const genreList = movies[genre];
    const randomMovie = genreList[Math.floor(Math.random() * genreList.length)];

    title.textContent = randomMovie;
    image.setAttribute("src", "poster.jpg"); // Placeholder
    description.textContent = ""; // Add later
    movieCard.className = `genre-${genre}`;
    movieCard.classList.remove("hidden");

    // Append to suggestion list
    const newItem = document.createElement("li");
    newItem.textContent = randomMovie;
    suggestionList.appendChild(newItem);

    // Clone template
    const clone = template.content.cloneNode(true);
    clone.querySelector(".title").textContent = randomMovie;
    movieDisplay.appendChild(clone);
  });
});

// Surprise button logic
surpriseBtn.addEventListener("click", () => {
  const allMovies = Object.values(movies).flat();
  const randomMovie = allMovies[Math.floor(Math.random() * allMovies.length)];

  title.textContent = randomMovie;
  image.setAttribute("src", "poster.jpg");
  description.textContent = "";
  movieCard.className = "genre-surprise";
  movieCard.classList.remove("hidden");

  alert("Enjoy your movie!");
});

// Quiz form logic
form.addEventListener("submit", e => {
  e.preventDefault();

  const mood = document.getElementById("mood").value;
  const subtitles = document.getElementById("subtitles").value;
  const ending = document.getElementById("ending").value;

  if (!mood || !subtitles || !ending) {
    alert("Please answer all questions.");
    return;
  }

  // Placeholder logic — you can filter movies based on these later
  alert(`You're in a ${mood} mood, want subtitles: ${subtitles}, and prefer a ${ending} ending.`);
});

