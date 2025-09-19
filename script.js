const movieDetails = {
  foreign: {
    "Spirited Away": {
      image: "images/spirited-away.png",
      description: "A young girl enters a magical world of spirits and must find her way back."
    },
    "Slumdog Millionaire": {
      image: "images/slumdog-millionaire.png",
      description: "An orphan from Mumbai surprises everyone on a game show, revealing his life story."
    },
    "Crouching Tiger Hidden Dragon": {
      image: "images/crouching-tiger-hidden-dragon.png",
      description: "Two warriors chase a stolen sword and confront their past in a world of martial arts and mysticism."
    },
    "Parasite": {
      image: "images/parasite.png",
      description: "A poor family schemes their way into a wealthy household, leading to unexpected consequences."
    },
    "Animal": {
      image: "images/animal.png",
      description: "A gritty tale of survival and vengeance in the underbelly of society."
    },
    "City of God": {
      image: "images/city-of-god.png",
      description: "Two boys grow up in a violent Brazilian neighborhood and take different paths."
    },
    "Kabhi Khushi Kabhie Gham": {
      image: "images/kabi-kushi-kabi-gam.png",
      description: "A family saga of love, tradition, and reconciliation across generations."
    },
    "Pan's Labyrinth": {
      image: "images/pans-labyrinth.jpg",
      description: "A young girl escapes into a dark fantasy world during the Spanish Civil War."
    }
  },

  horror: {
    "The Shining": {
      image: "images/the-shining.png",
      description: "A haunted hotel drives a man into madness while his family fights to survive."
    },
    "Saw": {
      image: "images/saw.png",
      description: "Strangers wake up in a deadly trap and must solve twisted puzzles to escape."
    },
    "The Ring": {
      image: "images/the-ring.png",
      description: "A cursed videotape brings death to anyone who watches it unless they solve its mystery."
    },
    "IT": {
      image: "images/IT.png",
      description: "A shape-shifting clown terrorizes children in a small town, feeding on their fears."
    },
    "A Nightmare on Elm Street": {
      image: "images/anightmareonelmstreet.png",
      description: "Teens are hunted in their dreams by a vengeful spirit with a bladed glove."
    },
    "The Others": {
      image: "images/the-others.png",
      description: "A woman and her children live in a dark mansion with secrets lurking in the shadows."
    },
    "Carrie": {
      image: "images/carrie.png",
      description: "A bullied teen with telekinetic powers unleashes terror at prom."
    },
    "The Exorcist": {
      image: "images/the-exorcist.png",
      description: "A young girl is possessed by a demon, and two priests attempt a harrowing exorcism."
    },
    "Scream": {
      image: "images/scream.png",
      description: "A masked killer stalks teens in a meta-horror whodunit."
    }
  },

  comedy: {
    "Mrs. Doubtfire": {
      image: "images/mrs-doubtfire.png",
      description: "A father disguises himself as a nanny to stay close to his children after divorce."
    },
    "Liar Liar": {
      image: "images/liar-liar.png",
      description: "A lawyer is cursed to tell the truth for 24 hours, turning his life upside down."
    },
    "Napoleon Dynamite": {
      image: "images/napoleon-dynamite.png",
      description: "An awkward teen navigates high school with quirky charm and dance moves."
    },
    "White Chicks": {
      image: "images/white-chicks.png",
      description: "Two FBI agents go undercover as socialites in a wild comedy of mistaken identity."
    },
    "Friday": {
      image: "images/friday.png",
      description: "Two friends spend a chaotic day in their neighborhood dealing with trouble and laughs."
    },
    "Bad Boys": {
      image: "images/bad-boys.png",
      description: "Miami detectives take on drug lords with explosive action and witty banter."
    },
    "American Pie": {
      image: "images/american-pie.png",
      description: "High school seniors make a pact to lose their virginity before graduation."
    },
    "Beetlejuice": {
      image: "images/beetlejuice.png",
      description: "A mischievous ghost helps a dead couple haunt their former home."
    },
    "Rush Hour": {
      image: "images/rush-hour.png",
      description: "A Hong Kong detective and an LA cop team up to solve a kidnapping case."
    }
  },

  romance: {
    "The Notebook": {
      image: "images/the-notebook.png",
      description: "A timeless love story unfolds between a poor boy and a rich girl in the 1940s."
    },
    "Titanic": {
      image: "images/titanic.png",
      description: "A romance blossoms aboard the doomed RMS Titanic."
    },
    "Dirty Dancing": {
      image: "images/dirty-dancing.png",
      description: "A young woman falls for her dance instructor during a summer retreat."
    },
    "Ghost": {
      image: "images/ghost.png",
      description: "A murdered man returns as a ghost to protect his beloved from danger."
    },
    "Cry Baby": {
      image: "images/cry-baby.png",
      description: "A rebellious teen with a heart of gold falls for a good girl in a musical romance."
    },
    "Casablanca": {
      image: "images/casablanca.png",
      description: "A nightclub owner must choose between love and resistance during WWII."
    },
    "Jerry Maguire": {
      image: "images/jerry-maguire.png",
      description: "A sports agent finds redemption through integrity, love, and one loyal client."
    },
    "Pretty Woman": {
      image: "images/pretty-woman.png",
      description: "A businessman falls for a spirited escort in a modern Cinderella story."
    },
    "My Girl": {
      image: "images/my-girl.png",
      description: "A young girl navigates friendship, loss, and growing up in the early '70s."
    }
  },

  action: {
    "The Matrix": {
      image:"images/the-matrix.png",
      description: "A hacker discovers reality is a simulation and joins a rebellion against machines."
    },
    "Gladiator": {
      image: "images/gladiator.png",
      description: "A betrayed Roman general seeks vengeance in the arena."
    },
    "Fast and the Furious": {
      image: "images/the-fast-and-furious.png",
      description: "Street racers get tangled in heists, loyalty, and high-octane action."
    },
    "Scarface": {
      image: "images/scarface.png",
      description: "An ambitious Cuban immigrant rises to power in Miami's drug underworld."
    },
    "Lord of the Rings": {
      image: "images/lord-of-the-rings.png",
      description: "A hobbit must destroy a powerful ring to save Middle-earth from darkness."
    },
    "Star Wars": {
      image: "images/star-wars.png",
      description: "A farm boy joins a rebellion to defeat an evil empire in a galaxy far, far away."
    },
    "Saving Private Ryan": {
      image: "images/saving-private-ryan.png",
      description: "A WWII squad searches for a missing soldier behind enemy lines."
    },
    "X-Men": {
      image: "images/xmen.png",
      description: "Mutants with extraordinary powers fight for acceptance in a divided world."
    },
    "Men in Black": {
      image: "images/men-in-black.png",
      description: "Agents protect Earth from alien threats while keeping their existence secret."
    }
  },

  drama: {
    "The Green Mile": {
      image: "images/the-green-mile.png",
      description: "A death row inmate possesses miraculous powers that change lives forever."
    },
    "The Shawshank Redemption": {
      image: "images/the-shawshank-redemption.png",
      description: "A banker wrongly imprisoned forms a life-changing friendship behind bars."
    },
    "The Godfather": {
      image: "images/the-godfather.png",
      description: "A mafia family navigates power, loyalty, and legacy in a criminal empire."
    },
    "Schindler's List": {
      image: "images/schindlers-list.png",
      description: "A businessman saves hundreds of Jews during the Holocaust by employing them."
    },
    "Catch Me If You Can": {
      image: "images/catch-me-if-you-can.png",
      description: "A teenage con artist eludes the FBI while impersonating professionals."
    },
    "A Beautiful Mind": {
      image: "images/a-beautiful-mind.png",
      description: "A brilliant mathematician battles schizophrenia while making groundbreaking discoveries."
    }
  }
}

// Cache elements
const genreButtons = document.querySelectorAll("button[data-genre]");
const movieCard = document.getElementById("movie-card");
const title = document.getElementById("movie-title");
const image = document.getElementById("movie-image");
const description = document.getElementById("movie-description");
const surpriseBtn = document.getElementById("surprise-btn");
const suggestionList = document.getElementById("suggestions");
const template = document.getElementById("movie-template");
const movieDisplay = document.getElementById("movie-display");
const form = document.getElementById("movie-quiz");

// Movie titles grouped by genre
const movies = {
  foreign: ["Spirited Away", "Slumdog Millionaire", "Crouching Tiger Hidden Dragon", "Parasite", "Animal", "City of God", "Kabhi Khushi Kabhie Gham", "Pan's Labyrinth"],
  horror: ["The Shining", "Saw", "The Ring", "IT", "A Nightmare on Elm Street", "The Others", "Carrie", "The Exorcist", "Scream"],
  comedy: ["Mrs. Doubtfire", "Liar Liar", "Napoleon Dynamite", "White Chicks", "Friday", "Bad Boys", "American Pie", "Beetlejuice", "Rush Hour"],
  romance: ["The Notebook", "Titanic", "Dirty Dancing", "Ghost", "Cry Baby", "Casablanca", "Jerry Maguire", "Pretty Woman", "My Girl"],
  action: ["The Matrix", "Gladiator", "Fast and the Furious", "Scarface", "Lord of the Rings", "Star Wars", "Saving Private Ryan", "X-Men", "Men in Black"],
  drama: ["The Green Mile", "The Shawshank Redemption", "The Godfather", "Schindler's List", "Catch Me If You Can", "A Beautiful Mind"]
};

// Genre button logic
genreButtons.forEach(button => {
  button.addEventListener("click", () => {
    const genre = button.dataset.genre;
    const genreList = movies[genre];
    const randomMovie = genreList[Math.floor(Math.random() * genreList.length)];
    const details = movieDetails[genre]?.[randomMovie];

    title.textContent = randomMovie;
    image.setAttribute("src", details?.image || "images/default.jpg");
    image.alt = `${randomMovie} Poster`;
    description.textContent = details?.description || "No description available.";
    movieCard.className = `genre-${genre}`;
    movieCard.classList.remove("hidden");

    // Append to suggestion list
    const newItem = document.createElement("li");
    newItem.textContent = randomMovie;
    suggestionList.appendChild(newItem);

    // Clone template
    const clone = template.content.cloneNode(true);
    clone.querySelector(".title").textContent = randomMovie;
    if (details?.description) {
      clone.querySelector(".description").textContent = details.description;
    }
    movieDisplay.appendChild(clone);
  });
});

// Surprise button logic
surpriseBtn.addEventListener("click", () => {
  const allMovies = Object.values(movies).flat();
  const randomMovie = allMovies[Math.floor(Math.random() * allMovies.length)];
  const genre = Object.keys(movies).find(key => movies[key].includes(randomMovie));
  const details = movieDetails[genre]?.[randomMovie];

  title.textContent = randomMovie;
  image.setAttribute("src", details?.image || "images/default.jpg");
  image.alt = `${randomMovie} Poster`;
  description.textContent = details?.description || "No description available.";
  movieCard.className = `genre-${genre || "surprise"}`;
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

  let genre = mood === "chill" ? "foreign" :
              mood === "intense" ? "drama" :
              mood === "romantic" ? "romance" : "drama";

  const genreList = movies[genre];
  const randomMovie = genreList[Math.floor(Math.random() * genreList.length)];
  const details = movieDetails[genre]?.[randomMovie];

  title.textContent = randomMovie;
  image.setAttribute("src", details?.image || "images/default.jpg");
  image.alt = `${randomMovie} Poster`;
  description.textContent = details?.description || "No description available.";
  movieCard.className = `genre-${genre}`;
  movieCard.classList.remove("hidden");
});
