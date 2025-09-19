🎬 Movie Night Picker

**Movie Night Picker** is a dynamic, genre-based web app that helps users discover the perfect film based on mood, preferences, and a touch of randomness. Built with HTML, CSS, and JavaScript, this project showcases DOM manipulation, event handling, and user-centered design—all wrapped in a cinematic experience.


🌟 Features

- 🎭 **Genre Selection**: Choose from Foreign, Horror, Comedy, Romance, Action, or Drama.
- 🎲 **Surprise Me**: Let the app pick a random movie from all genres.
- 🧠 **Mood Quiz**: Answer three questions to get a curated recommendation:
  - What's your mood tonight? (Chill, Intense, Romantic)
  - Do you want subtitles?
  - What kind of ending do you want? (Happy, Bittersweet, Twist)
- 🎨 **Genre-Based Styling**: Each genre has its own color theme for immersive UX.
- 🧩 **DOM Mastery**: Includes caching, traversal, templating, dynamic styling, and validation.


🛠️ Technologies Used

- **HTML5**: Semantic structure and form elements
- **CSS3**: Responsive design and genre-specific themes
- **JavaScript**:
  - `getElementById`, `querySelector`, `querySelectorAll`
  - DOM traversal: `parentNode`, `firstChild`, `nextElementSibling`
  - Dynamic content: `appendChild`, `cloneNode`, `classList`, `setAttribute`
  - Event listeners and handlers
  - BOM methods: `alert()`, `window.open()`
  - Form validation: HTML attributes + JS-based logic

 📦 File Structure
 DOM/
├── index.html                 # Main HTML file with genre buttons, quiz form, and movie card
├── style.css                 # All your genre-based styling and layout rules
├── script.js                # JavaScript logic for DOM manipulation, event handling, and quiz
├── README.md                 # Project overview, features, and instructions
├── assets/                   # Folder for images, icons, or future media
│   └── posters/              # Optional: movie poster images (add later)
├── templates/                # Optional: reusable HTML templates
│   └── movie-template.html   # <template> for cloning movie cards
└── components/               # Optional: modular JS files if you split logic later
    └── quiz.js               # Handles quiz form logic and filtering


 🚀 How to Use

1. Clone the repo and open `index.html` in your browser.
2. Choose a genre or take the mood quiz.
3. Get a movie recommendation and enjoy your night!
4. Optionally, explore the code to see how DOM features are implemented.


✨ Future Enhancements

- Add movie posters and descriptions
- Filter movies based on quiz answers
- Save favorites using `localStorage`
- Add trailer links or streaming availability

 🧠 Author

**Emily Van Tries**  
Creative Technologist & Full-Stack Developer  
Blending storytelling, branding, and modular code to build immersive web experiences.

• 	✅ Known issue:  and  images not loading despite correct paths.
• 	🔍 Troubleshooting steps taken: confirmed file names, extensions, folder structure, and DevTools inspection.
• 	🧠 Hypothesis: Possible encoding or browser caching issue—worth revisiting later.
• 	💡 Future fix ideas: Refactor image loading logic to include fallback checks or use  to validate asset presence before rendering.


📬 Feedback & Collaboration

Open to suggestions, contributions, and cinematic banter.  
Feel free to fork, star, or submit a pull request!