// Sample movie data
const moviesData = {
  nowShowing: [
    {
      id: 1,
      title: "Dune: Part Two",
      genre: "Sci-Fi, Adventure",
      duration: "2h 46m",
      rating: "8.5",
      description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.",
      poster: "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["10:30 AM", "1:45 PM", "5:15 PM", "8:45 PM"]
    },
    {
      id: 2,
      title: "Interstellar",
      genre: "Sci-Fi, Drama",
      duration: "2h 49m",
      rating: "8.7",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"]
    },
    {
      id: 3,
      title: "The Batman",
      genre: "Action, Crime, Drama",
      duration: "2h 56m",
      rating: "7.8",
      description: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
      poster: "https://images.pexels.com/photos/2526105/pexels-photo-2526105.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["12:00 PM", "3:30 PM", "7:00 PM", "10:15 PM"]
    },
    {
      id: 4,
      title: "Spider-Man: Across the Spider-Verse",
      genre: "Animation, Action, Adventure",
      duration: "2h 20m",
      rating: "8.7",
      description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
      poster: "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["10:00 AM", "1:00 PM", "4:00 PM", "7:30 PM"]
    },
    {
      id: 5,
      title: "Oppenheimer",
      genre: "Biography, Drama, History",
      duration: "3h 00m",
      rating: "8.9",
      description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
      poster: "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["1:15 PM", "5:00 PM", "8:30 PM"]
    },
    {
      id: 6,
      title: "Gladiator II",
      genre: "Action, Adventure, Drama",
      duration: "2h 28m",
      rating: "6.5",
      description: "After his home is conquered by the tyrannical emperors, Lucius is forced to enter the Colosseum and must look to his past to find strength.",
      poster: "https://images.pexels.com/photos/1701201/pexels-photo-1701201.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["11:15 AM", "2:45 PM", "6:15 PM", "9:45 PM"]
    },
    {
      id: 7,
      title: "Inside Out 2",
      genre: "Animation, Adventure, Comedy",
      duration: "1h 36m",
      rating: "7.6",
      description: "A teenager's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions!",
      poster: "https://images.pexels.com/photos/3662630/pexels-photo-3662630.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      showtimes: ["10:15 AM", "12:30 PM", "3:15 PM", "5:45 PM"]
    }
  ],
  comingSoon: [
    {
      id: 8,
      title: "Avatar: Fire and Ash",
      genre: "Sci-Fi, Adventure, Fantasy",
      duration: "3h 10m",
      rating: "TBD",
      description: "The next chapter in the epic Pandora saga, exploring new biomes and clans across the alien moon.",
      poster: "https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "December 18, 2025"
    },
    {
      id: 9,
      title: "Mission: Impossible - The Final Reckoning",
      genre: "Action, Thriller",
      duration: "2h 49m",
      rating: "TBD",
      description: "Ethan Hunt and his IMF team face their most dangerous mission yet involving a rogue AI known as the Entity.",
      poster: "https://images.pexels.com/photos/3052361/pexels-photo-3052361.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "May 23, 2026"
    },
    {
      id: 10,
      title: "Superman",
      genre: "Action, Adventure, Sci-Fi",
      duration: "2h 25m",
      rating: "TBD",
      description: "The journey of Superman reconciling his Kryptonian heritage with his human upbringing as Clark Kent in Smallville.",
      poster: "https://images.pexels.com/photos/618833/pexels-photo-618833.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "July 11, 2025"
    },
    {
      id: 11,
      title: "Jurassic World Rebirth",
      genre: "Action, Adventure, Sci-Fi",
      duration: "2h 15m",
      rating: "TBD",
      description: "A covert team races to secure genetic material from the planet's three most colossal dinosaur remnants.",
      poster: "https://images.pexels.com/photos/1231265/pexels-photo-1231265.jpeg?auto=compress&cs=tinysrgb&w=500&h=750&fit=crop",
      releaseDate: "July 2, 2025"
    }
  ]
};

// global variable 
const ticketprice = 10.25
let selectedmovie;
let selectedseats;
let selectedshowtime = {};

const hamburger = document.querySelector('.menu-icon')
const navmenu = document.querySelector('.nav-menu')
const moviemodal = document.querySelector('.movie-modal')
const bookingmodal = document.querySelector('.booking-modal')
const moviesearch = document.querySelector('.movie-search')

document.addEventListener('DOMoCntentloaded', () => {
  setupnavigation()
  loadmovies()

})

function setupnavigation() {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active')
    navmenu.classList.toggle('active')
  })

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (a) => {
      a.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }

      hamburger.classList.remove('active')
      navmenu.classList.remove('active')
    })
  })

}

function loadmovies() {
  const nowshowinggrid = document.querySelector('#nowshowinggrid')
  const comingsoongrid = document.querySelector('#comingsoongrid')

  nowshowinggrid.innerHTML = moviesData.nowShowing.map(movie => { })
  comingsoongrid.innerHTML = moviesData.comingSoon.map(movie => { })
}

function createmoviecard(movie) {
  const starnum = number(movie.rating)
  const stars = '&starf;'.repeat(Math.floor(starnum / 2)) + '&star;'.repeat(5 - Math.floor(starnum) / 2)
  return `
  
  <div class="movie-card" onclick="openMovieModal(${movie.id})">
    <div class="movie-poster">
      <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-overlay"></div>
    </div>
    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <p class="movie-genre">${movie.genre}</p>
      <div class="movie-rating">
        <span class="rating-stars">${stars}</span>
        <span class="rating-text">${movie.rating}</span>
      </div>
      <p class="movie-description">${movie.description}</p>
    </div>
  </div>
  `
}

function createcomingsooncard(movie) {
  const starnum = number(movie.rating)
  const stars = '&starf;'.repeat(Math.floor(starnum / 2)) + '&star;'.repeat(5 - Math.floor(starnum) / 2)
  return `
  
  <div class="movie-card">
    <div class="movie-poster">
      <img src="${movie.poster}" alt="${movie.title}">
        <div class="movie-overlay"></div>
    </div>
    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <p class="movie-genre">${movie.genre}</p>
      <div class="movie-rating">
        <span class="rating-text">${movie.releaseDate}</span>
      </div>
      <p class="movie-description">${movie.description}</p>
    </div>
  </div>
  `
}

function openmoviemodal(movieid) {
  const movie = moviesData.nowshowing.find(m => m.id === movieid)

  if (!movie) return
  selectedmovie = movie;

  document.querySelector('#modalPoster').src = movie.poster
  document.querySelector('#modalTitle').innerText = movie.title
  document.querySelector('#modalGenre').innerText = movie.genre
  document.querySelector('#modalDescription').innerText = movie.description
  document.querySelector('#modalDuration').innerText = movie.duration
  document.querySelector('#modalRating').innerText = movie.rating

  const showtimeButton = document.querySelector('.showtimeButtons');
  showtimeButton.innerHTML = movie.showtimes.map(time =>
    `<button class="showtime-btn" onclick="selectShowtime(${time})">${time}</button>`).join('')


  moviemodal.style.display = 'block'
}