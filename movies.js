// ============================================
// Movies Data (Hardcoded for Demo)
// ============================================


// ============================================
// Latest movies — updated 2 Jan 2027
// Daily update process runs until Sunday 3 Jan 2027.
// Banner/poster use the official YouTube trailer thumbnail;
// trailer links point to the official studio channels.
// ============================================
const latestMovies = [
    {
        id: 'king-2026', title: 'King',
        poster: 'https://i.ytimg.com/vi/ICA0FzFn1eE/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/ICA0FzFn1eE/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/ICA0FzFn1eE/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Thriller'], duration: 197, year: 2026,
        language: ['Hindi', 'Tamil', 'Telugu'],
        synopsis: 'In the world of King, everyone has a game to play. Shah Rukh Khan leads Siddharth Anand\u2019s action thriller about vengeance, with Suhana Khan in her theatrical debut.',
        cast: ['Shah Rukh Khan', 'Suhana Khan', 'Deepika Padukone', 'Abhishek Bachchan'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/ICA0FzFn1eE',
        trailerUrl: 'https://www.youtube.com/watch?v=ICA0FzFn1eE',
        trailerEmbeddable: false, // Red Chillies disabled embedding; open on YouTube
        releaseDate: '24 Dec 2026'
    },
    {
        id: 'avengers-doomsday', title: 'Avengers: Doomsday',
        poster: 'https://i.ytimg.com/vi/Wb8Tq_HD4E8/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/Wb8Tq_HD4E8/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/Wb8Tq_HD4E8/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Adventure', 'Sci-Fi'], duration: 150, year: 2026,
        language: ['English', 'Hindi', 'Tamil', 'Telugu'],
        synopsis: 'The Avengers, Fantastic Four and X-Men collide as Robert Downey Jr.\u2019s Doctor Doom threatens every world they have fought to save.',
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Pedro Pascal'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/Wb8Tq_HD4E8',
        trailerUrl: 'https://www.youtube.com/watch?v=Wb8Tq_HD4E8',
        releaseDate: '17 Dec 2026'
    },
    {
        id: 'dune-part-three', title: 'Dune: Part Three',
        poster: 'https://i.ytimg.com/vi/uJqaGLmZpGo/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/uJqaGLmZpGo/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/uJqaGLmZpGo/maxresdefault.jpg',
        rating: null, genres: ['Sci-Fi', 'Adventure', 'Drama'], duration: 150, year: 2026,
        language: ['English', 'Hindi'],
        synopsis: 'Nearly two decades after seizing the Imperium, Paul Atreides faces the reckoning of a galaxy-wide holy war in Denis Villeneuve\u2019s trilogy finale.',
        cast: ['Timoth\u00e9e Chalamet', 'Zendaya', 'Jason Momoa', 'Robert Pattinson'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/uJqaGLmZpGo',
        trailerUrl: 'https://www.youtube.com/watch?v=uJqaGLmZpGo',
        releaseDate: '18 Dec 2026'
    },
    {
        id: 'jumanji-open-world', title: 'Jumanji: Open World',
        poster: 'https://i.ytimg.com/vi/SLiWA0DIMQw/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/SLiWA0DIMQw/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/SLiWA0DIMQw/maxresdefault.jpg',
        rating: null, genres: ['Adventure', 'Comedy', 'Action'], duration: 0, year: 2026,
        language: ['English', 'Hindi', 'Tamil', 'Telugu'],
        synopsis: 'The game escapes into the real world for one last, no-reset mission with Bravestone and the gang.',
        cast: ['Dwayne Johnson', 'Kevin Hart', 'Jack Black', 'Karen Gillan'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/SLiWA0DIMQw',
        trailerUrl: 'https://www.youtube.com/watch?v=SLiWA0DIMQw',
        releaseDate: '31 Dec 2026'
    },
    {
        id: 'mysaa', title: 'Mysaa',
        poster: 'https://i.ytimg.com/vi/gEAcPM_d3kw/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/gEAcPM_d3kw/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/gEAcPM_d3kw/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Drama', 'Thriller'], duration: 149, year: 2027,
        language: ['Hindi', 'Telugu', 'Tamil', 'Kannada', 'Malayalam'],
        synopsis: 'Rashmika Mandanna plays a Gond tribal woman who will go to any length to find her missing father.',
        cast: ['Rashmika Mandanna', 'Samuthirakani', 'Shiva Kandukuri', 'Easwari Rao', 'Rao Ramesh'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/gEAcPM_d3kw',
        trailerUrl: 'https://www.youtube.com/watch?v=gEAcPM_d3kw',
        releaseDate: '1 Jan 2027'
    },
    {
        id: 'jhimma-3', title: 'Jhimma 3',
        poster: 'https://i.ytimg.com/vi/S8wV2RQeNJ0/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/S8wV2RQeNJ0/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/S8wV2RQeNJ0/maxresdefault.jpg',
        rating: null, genres: ['Comedy', 'Drama'], duration: 163, year: 2027,
        language: ['Marathi'],
        synopsis: 'Hemant Dhome flips the franchise: this time eight men head off on a Sri Lanka trip, with the familiar Jhimma women joining the journey.',
        cast: ['Siddharth Chandekar', 'Amey Wagh', 'Hemant Dhome', 'Suhas Joshi', 'Sayali Sanjeev', 'Kshitee Jog'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/S8wV2RQeNJ0',
        trailerUrl: 'https://www.youtube.com/watch?v=S8wV2RQeNJ0',
        releaseDate: '1 Jan 2027'
    },
    {
        id: 'father-2027', title: 'Father',
        poster: 'https://i.ytimg.com/vi/OsJoF2_Kvfk/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/OsJoF2_Kvfk/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/OsJoF2_Kvfk/maxresdefault.jpg',
        rating: null, genres: ['Drama', 'Family'], duration: 131, year: 2027,
        language: ['Kannada', 'Hindi', 'Tamil', 'Telugu', 'Malayalam'],
        synopsis: 'A Kannada family drama about a father and son, and the generational differences and emotional bond between them.',
        cast: ['Darling Krishna', 'Prakash Raj', 'Amrutha Iyengar', 'Nagabhushana'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/OsJoF2_Kvfk',
        trailerUrl: 'https://www.youtube.com/watch?v=OsJoF2_Kvfk',
        releaseDate: '1 Jan 2027'
    },
    {
        id: 'golmaal-5', title: 'Golmaal 5',
        poster: 'https://i.ytimg.com/vi/lb8FebGKTIg/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/lb8FebGKTIg/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/lb8FebGKTIg/maxresdefault.jpg',
        rating: null, genres: ['Comedy', 'Action'], duration: 160, year: 2027,
        language: ['Hindi'],
        synopsis: 'Rohit Shetty\u2019s gang returns with Akshay Kumar joining the madness in a horror-comedy twist.',
        cast: ['Ajay Devgn', 'Akshay Kumar', 'Arshad Warsi', 'Tusshar Kapoor', 'Kunal Kemmu'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/lb8FebGKTIg',
        trailerUrl: 'https://www.youtube.com/watch?v=lb8FebGKTIg',
        releaseDate: '8 Jan 2027'
    },
    {
        id: 'angry-birds-movie-3', title: 'The Angry Birds Movie 3',
        poster: 'https://i.ytimg.com/vi/NqsjtaBtVPg/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/NqsjtaBtVPg/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/NqsjtaBtVPg/maxresdefault.jpg',
        rating: null, genres: ['Animation', 'Comedy', 'Family'], duration: 0, year: 2027,
        language: ['English', 'Hindi'],
        synopsis: 'Red and Silver are now parents of three kids, and parenthood turns out to be the real game-changer when the flock is pulled back into action.',
        cast: ['Jason Sudeikis', 'Josh Gad', 'Rachel Bloom', 'Danny McBride'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/NqsjtaBtVPg',
        trailerUrl: 'https://www.youtube.com/watch?v=NqsjtaBtVPg',
        releaseDate: '8 Jan 2027'
    },
    {
        id: 'kaaka', title: 'Kaaka',
        poster: 'https://i.ytimg.com/vi/qJQU9mZugZM/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/qJQU9mZugZM/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/qJQU9mZugZM/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Drama'], duration: 0, year: 2027,
        language: ['Telugu'],
        synopsis: 'Megastar Chiranjeevi plays K. Satyam in Bobby Kolli\u2019s Sankranthi action drama, facing Anurag Kashyap as Anwar Malik. Official title glimpse out; full trailer awaited.',
        cast: ['Chiranjeevi', 'Anurag Kashyap', 'Anaswara Rajan', 'Nivetha Pethuraj', 'Sunil'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/qJQU9mZugZM',
        trailerUrl: 'https://www.youtube.com/watch?v=qJQU9mZugZM',
        releaseDate: '13 Jan 2027'
    },
    {
        id: 'tairaki', title: 'Tairaki',
        poster: 'https://i.ytimg.com/vi/KLq5gQtpurw/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/KLq5gQtpurw/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/KLq5gQtpurw/maxresdefault.jpg',
        rating: null, genres: ['Sports', 'Drama'], duration: 0, year: 2027,
        language: ['Hindi'],
        synopsis: 'A Hindi swimming sports drama about the discipline, setbacks and grit behind chasing a place in the pool.',
        cast: ['Ankur Agrawal', 'Sanya Sagar', 'Vihan Vyas'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/KLq5gQtpurw',
        trailerUrl: 'https://www.youtube.com/watch?v=KLq5gQtpurw',
        releaseDate: '15 Jan 2027'
    },
    {
        id: 'children-of-blood-and-bone', title: 'Children of Blood and Bone',
        poster: 'https://i.ytimg.com/vi/HnWvg90lQt8/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/HnWvg90lQt8/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/HnWvg90lQt8/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Adventure', 'Drama'], duration: 0, year: 2027,
        language: ['English'],
        synopsis: 'In Orisha, where magic was stolen from the maji, Zelie fights to restore it and free her people in Gina Prince-Bythewood\u2019s adaptation of Tomi Adeyemi\u2019s bestselling novel.',
        cast: ['Thuso Mbedu', 'Damson Idris', 'Amandla Stenberg', 'Idris Elba', 'Viola Davis'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/HnWvg90lQt8',
        trailerUrl: 'https://www.youtube.com/watch?v=HnWvg90lQt8',
        releaseDate: '15 Jan 2027'
    },
    {
        id: 'the-beekeeper-2', title: 'The Beekeeper 2',
        poster: 'https://i.ytimg.com/vi/5HK3wimDxBI/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/5HK3wimDxBI/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/5HK3wimDxBI/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Thriller'], duration: 0, year: 2027,
        language: ['English'],
        synopsis: 'Adam Clay is pulled back into action against rogue Beekeepers from his own former organisation in Timo Tjahjanto\u2019s sequel.',
        cast: ['Jason Statham', 'Jeremy Irons', 'Yara Shahidi', 'Emmy Raver-Lampman'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/5HK3wimDxBI',
        trailerUrl: 'https://www.youtube.com/watch?v=5HK3wimDxBI',
        releaseDate: '15 Jan 2027'
    },
    {
        id: 'love-and-war', title: 'Love & War',
        poster: 'https://i.ytimg.com/vi/Tu2Akm0mWTM/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/Tu2Akm0mWTM/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/Tu2Akm0mWTM/maxresdefault.jpg',
        rating: null, genres: ['Romance', 'Drama', 'War'], duration: 165, year: 2027,
        language: ['Hindi', 'Tamil', 'Telugu'],
        synopsis: 'Sanjay Leela Bhansali\u2019s epic saga of romance, friendship, betrayal and war with Ranbir Kapoor, Alia Bhatt and Vicky Kaushal.',
        cast: ['Ranbir Kapoor', 'Alia Bhatt', 'Vicky Kaushal'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/Tu2Akm0mWTM',
        trailerUrl: 'https://www.youtube.com/watch?v=Tu2Akm0mWTM',
        releaseDate: '21 Jan 2027'
    },
    {
        id: 'operation-tral', title: 'Operation Tral',
        poster: 'https://i.ytimg.com/vi/9eCj5bM2KAk/maxresdefault.jpg',
        thumbnail: 'https://i.ytimg.com/vi/9eCj5bM2KAk/maxresdefault.jpg',
        banner: 'https://i.ytimg.com/vi/9eCj5bM2KAk/maxresdefault.jpg',
        rating: null, genres: ['Action', 'Thriller', 'Drama'], duration: 0, year: 2027,
        language: ['Hindi', 'Malayalam', 'Tamil', 'Telugu', 'Kannada'],
        synopsis: 'NIA officer Harshavardhan IPS investigates a devastating convoy attack in Tral, Kashmir, hunting who recruited, financed and protected the attackers.',
        cast: ['Jayasurya', 'Ritika Singh', 'Murali Sharma', 'Vinay Rai'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/9eCj5bM2KAk',
        trailerUrl: 'https://www.youtube.com/watch?v=9eCj5bM2KAk',
        releaseDate: '22 Jan 2027'
    }
];

const moviesData = [...latestMovies, ...[
    {
        id: 'dark-knight',
        title: 'The Dark Knight',
        poster: 'https://i.pinimg.com/1200x/5f/fe/79/5ffe79003530da912a82acac80be1426.jpg',
        thumbnail: 'https://i.pinimg.com/1200x/5f/fe/79/5ffe79003530da912a82acac80be1426.jpg',
        rating: 4.8,
        genres: ['Action', 'Crime', 'Drama'],
        duration: 152,
        year: 2008,
        language: ['English', 'Hindi'],
        synopsis: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/EXeTwQWrcwY',
        releaseDate: '2008-07-18'
    },
    {
        id: 'inception',
        title: 'Inception',
        poster: 'https://i.pinimg.com/1200x/5c/e3/5a/5ce35a87a0a4e2682eb622fceaef503e.jpg',
        thumbnail: 'https://i.pinimg.com/1200x/5c/e3/5a/5ce35a87a0a4e2682eb622fceaef503e.jpg',
        rating: 4.7,
        genres: ['Action', 'Sci-Fi', 'Thriller'],
        duration: 148,
        year: 2010,
        language: ['English', 'Hindi'],
        synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/YoHD9XEInc0',
        releaseDate: '2010-07-16'
    },
    {
        id: 'interstellar',
        title: 'Interstellar',
        poster: 'https://i.pinimg.com/736x/13/77/12/137712139f096d4112acc6275f8e1f47.jpg',
        thumbnail: 'https://i.pinimg.com/736x/13/77/12/137712139f096d4112acc6275f8e1f47.jpg',
        rating: 4.9,
        genres: ['Adventure', 'Drama', 'Sci-Fi'],
        duration: 169,
        year: 2014,
        language: ['English', 'Hindi'],
        synopsis: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
        status: 'now-showing',
        trailer: 'https://www.youtube.com/embed/zSWdZVtXT7E',
        releaseDate: '2014-11-07'
    },
    {
        id: 'ramayana',
        title: 'Ramayana: The Epic',
        poster: 'https://i.pinimg.com/1200x/95/ed/12/95ed12e62bf63bf5bbe9c9fc815cd87c.jpg',
        thumbnail: 'https://i.pinimg.com/1200x/95/ed/12/95ed12e62bf63bf5bbe9c9fc815cd87c.jpg',
        rating: null,
        genres: ['Animation', 'Action', 'Adventure'],
        duration: 100,
        year: 2025,
        language: ['Hindi', 'Tamil', 'Telugu'],
        synopsis: 'An upcoming epic retelling of the Ramayana.',
        cast: ['Ranbir Kapoor', 'Sai Pallavi', 'Yash'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/8HiWKbDTc7w',
        releaseDate: '8 November 2026'
    },
    {
        id: 'toxic',
        title: 'Toxic',
        poster: 'https://i.pinimg.com/736x/a5/c4/6c/a5c46c99152650189452c6e23fb1311c.jpg',
        thumbnail: 'https://i.pinimg.com/736x/a5/c4/6c/a5c46c99152650189452c6e23fb1311c.jpg',
        rating: null,
        genres: ['Action', 'Drama'],
        duration: 0,
        year: 2025,
        language: ['Kannada', 'Hindi', 'Tamil'],
        synopsis: 'A fairytale for grown-ups.',
        cast: ['Yash'],
        status: 'upcoming',
        trailer: 'https://www.youtube.com/embed/aF08WVSvCok',
        releaseDate: '19 March 2026'
    }
]];

const theatersData = [
    {
        id: 'pvr-icon',
        name: 'PVR ICON: Pavilion',
        address: 'The Pavilion Mall, SB Road, Pune',
        amenities: ['Recliner', 'Food Court', 'Parking', 'Dolby Atmos'],
        pricing: { regular: 250, premium: 450 },
        screens: [
            { id: 'screen1', name: 'Screen 1', showtimes: ['10:00 AM', '01:30 PM', '05:00 PM', '09:00 PM'] }
        ]
    },
    {
        id: 'cinepolis',
        name: 'Cinepolis: WestEnd',
        address: 'WestEnd Mall, Aundh, Pune',
        amenities: ['Recliner', 'WiFi', 'Parking', 'IMAX'],
        pricing: { regular: 220, premium: 400 },
        screens: [
            { id: 'screen1', name: 'Audi 1', showtimes: ['11:00 AM', '02:30 PM', '06:00 PM', '10:00 PM'] }
        ]
    },
    {
        id: 'inox',
        name: 'INOX: Bund Garden',
        address: 'Bund Garden Road, Pune',
        amenities: ['Food Court', 'Parking'],
        pricing: { regular: 180, premium: 350 },
        screens: [
            { id: 'screen1', name: 'Screen 1', showtimes: ['09:30 AM', '12:30 PM', '04:00 PM', '08:00 PM'] }
        ]
    }
];

// ============================================
// Helper Functions (Mocking Async)
// ============================================

async function fetchMovies() {
    return new Promise(resolve => {
        setTimeout(() => {
            const storedMovies = JSON.parse(localStorage.getItem('custom_movies') || '[]');
            const deletedIds = JSON.parse(localStorage.getItem('deleted_movie_ids') || '[]');

            // Built-in latest data wins over stale localStorage copies of the same movie.
            const builtInIds = new Set(moviesData.map(m => m.id));
            const allMovies = [...moviesData, ...storedMovies.filter(m => !builtInIds.has(m.id))];
            const activeMovies = allMovies.filter(m => !deletedIds.includes(m.id));

            resolve(activeMovies);
        }, 100);
    });
}

async function fetchMovieById(id) {
    return new Promise(resolve => {
        setTimeout(() => {
            const storedMovies = JSON.parse(localStorage.getItem('custom_movies') || '[]');
            const deletedIds = JSON.parse(localStorage.getItem('deleted_movie_ids') || '[]');

            // Built-in latest data wins over stale localStorage copies of the same movie.
            const builtInIds = new Set(moviesData.map(m => m.id));
            const allMovies = [...moviesData, ...storedMovies.filter(m => !builtInIds.has(m.id))];
            // Even if we fetch by ID, check if it's deleted (optional, but good for direct links)
            if (deletedIds.includes(id)) {
                resolve(null);
                return;
            }

            const movie = allMovies.find(m => m.id === id);
            resolve(movie || moviesData[0]); // Fallback for safety
        }, 100);
    });
}

async function fetchTheaters() {
    return new Promise(resolve => {
        setTimeout(() => resolve(theatersData), 100);
    });
}

// Global wrappers expected by index.html / script.js
async function getMovieById(id) {
    return await fetchMovieById(id);
}

async function getAllMovies() {
    return await fetchMovies();
}

async function getNowShowingMovies() {
    const movies = await fetchMovies();
    return movies.filter(movie => movie.status === 'now-showing');
}

async function getUpcomingMovies() {
    const movies = await fetchMovies();
    return movies.filter(movie => movie.status === 'upcoming');
}

async function getTheaterById(id) {
    const theaters = await fetchTheaters();
    return theaters.find(theater => theater.id === id) || theaters[0];
}

async function getAllTheaters() {
    return await fetchTheaters();
}
