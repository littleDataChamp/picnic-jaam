// Data Structures
const picnicSpots = [
    {
        id: "bus",
        title: "THE JOURNEY BEGINS",
        location: "Bus Journey",
        description: "Where the chaos began",
        image: "assets/images/bus.jpg"
    },
    {
        id: "waterpark",
        title: "WE NEVER STAYED DRY",
        location: "Water Park",
        description: "Everybody got soaked",
        image: "assets/images/waterpark.jpg"
    },
    {
        id: "amusement",
        title: "SCREAMS, LAUGHTER & CHAOS",
        location: "Amusement Park",
        description: "Screams + laughter",
        image: "assets/images/imagica.jpg"
    },
    {
        id: "entrance",
        title: "THE DAY WE WAITED FOR",
        location: "Picnic Entrance",
        description: "Gathering before the fun",
        image: "assets/images/entrance.jpg"
    },
    {
        id: "group",
        title: "FRIENDS WHO MADE THE DAY",
        location: "Group Memories",
        description: "Smile for the camera",
        image: "assets/images/group.jpg"
    }
];

const tracks = [
    // BUS DANCE
    { title: "All Izz Well", artist: "3 Idiots", year: "2009", category: "BUS DANCE", artwork: "assets/images/all-izz-well.jpg", audio: "assets/audio/all-izz-well.mp3", spotifyUrl: "https://open.spotify.com/search/All%20Izz%20Well" },
    { title: "Mauja Hi Mauja", artist: "Jab We Met", year: "2007", category: "BUS DANCE", artwork: "assets/images/mauja.jpg", audio: "assets/audio/mauja.mp3", spotifyUrl: "https://open.spotify.com/search/Mauja%20Hi%20Mauja" },
    { title: "Twist", artist: "Love Aaj Kal", year: "2009", category: "BUS DANCE", artwork: "assets/images/twist.jpg", audio: "assets/audio/twist.mp3", spotifyUrl: "https://open.spotify.com/search/Twist%20Love%20Aaj%20Kal" },
    { title: "Desi Girl", artist: "Dostana", year: "2008", category: "BUS DANCE", artwork: "assets/images/desi-girl.jpg", audio: "assets/audio/desi-girl.mp3", spotifyUrl: "https://open.spotify.com/search/Desi%20Girl" },
    { title: "Gal Mitthi Mitthi", artist: "Aisha", year: "2010", category: "BUS DANCE", artwork: "assets/images/gal.jpg", audio: "assets/audio/gal.mp3", spotifyUrl: "https://open.spotify.com/search/Gal%20Mitthi%20Mitthi" },
    { title: "Chammak Challo", artist: "Ra.One", year: "2011", category: "BUS DANCE", artwork: "assets/images/chammak.jpg", audio: "assets/audio/chammak.mp3", spotifyUrl: "https://open.spotify.com/search/Chammak%20Challo" },
    { title: "Subah Hone Na De", artist: "Desi Boyz", year: "2011", category: "BUS DANCE", artwork: "assets/images/subah.jpg", audio: "assets/audio/subah.mp3", spotifyUrl: "https://open.spotify.com/search/Subah%20Hone%20Na%20De" },
    { title: "Character Dheela", artist: "Ready", year: "2011", category: "BUS DANCE", artwork: "assets/images/character.jpg", audio: "assets/audio/character.mp3", spotifyUrl: "https://open.spotify.com/search/Character%20Dheela" },

    // EMOTIONAL
    { title: "Kabhi Kabhi Aditi", artist: "Jaane Tu... Ya Jaane Na", year: "2008", category: "EMOTIONAL", artwork: "assets/images/aditi.jpg", audio: "assets/audio/aditi.mp3", spotifyUrl: "https://open.spotify.com/search/Kabhi%20Kabhi%20Aditi" },
    { title: "Give Me Some Sunshine", artist: "3 Idiots", year: "2009", category: "EMOTIONAL", artwork: "assets/images/sunshine.jpg", audio: "assets/audio/sunshine.mp3", spotifyUrl: "https://open.spotify.com/search/Give%20Me%20Some%20Sunshine" },
    { title: "Iktara", artist: "Wake Up Sid", year: "2009", category: "EMOTIONAL", artwork: "assets/images/iktara.jpg", audio: "assets/audio/iktara.mp3", spotifyUrl: "https://open.spotify.com/search/Iktara" },
    { title: "Hairat", artist: "Anjaana Anjaani", year: "2010", category: "EMOTIONAL", artwork: "assets/images/hairat.jpg", audio: "assets/audio/hairat.mp3", spotifyUrl: "https://open.spotify.com/search/Hairat" },

    // POP & DANCE
    { title: "Tik Tok", artist: "Kesha", year: "2009", category: "POP & DANCE", artwork: "assets/images/tiktok.jpg", audio: "assets/audio/tiktok.mp3", spotifyUrl: "https://open.spotify.com/search/Tik%20Tok%20Kesha" },
    { title: "Party Rock Anthem", artist: "LMFAO", year: "2011", category: "POP & DANCE", artwork: "assets/images/party.jpg", audio: "assets/audio/party.mp3", spotifyUrl: "https://open.spotify.com/search/Party%20Rock%20Anthem" },
    { title: "Waka Waka (This Time for Africa)", artist: "Shakira", year: "2010", category: "POP & DANCE", artwork: "assets/images/waka.jpg", audio: "assets/audio/waka.mp3", spotifyUrl: "https://open.spotify.com/search/Waka%20Waka" },
    { title: "Dynamite", artist: "Taio Cruz", year: "2010", category: "POP & DANCE", artwork: "assets/images/dynamite.jpg", audio: "assets/audio/dynamite.mp3", spotifyUrl: "https://open.spotify.com/search/Dynamite%20Taio%20Cruz" },
    { title: "Bad Romance", artist: "Lady Gaga", year: "2009", category: "POP & DANCE", artwork: "assets/images/badromance.jpg", audio: "assets/audio/badromance.mp3", spotifyUrl: "https://open.spotify.com/search/Bad%20Romance" },
    { title: "DJ Got Us Fallin' In Love", artist: "Usher ft. Pitbull", year: "2010", category: "POP & DANCE", artwork: "assets/images/djgotus.jpg", audio: "assets/audio/djgotus.mp3", spotifyUrl: "https://open.spotify.com/search/DJ%20Got%20Us%20Fallin%20In%20Love" },
    { title: "Right Now (Na Na Na)", artist: "Akon", year: "2008", category: "POP & DANCE", artwork: "assets/images/rightnow.jpg", audio: "assets/audio/rightnow.mp3", spotifyUrl: "https://open.spotify.com/search/Right%20Now%20Akon" },
    { title: "Hot N Cold", artist: "Katy Perry", year: "2008", category: "POP & DANCE", artwork: "assets/images/hotncold.jpg", audio: "assets/audio/hotncold.mp3", spotifyUrl: "https://open.spotify.com/search/Hot%20N%20Cold" },

    // FEEL GOOD
    { title: "Just The Way You Are", artist: "Bruno Mars", year: "2010", category: "FEEL GOOD", artwork: "assets/images/justtheway.jpg", audio: "assets/audio/justtheway.mp3", spotifyUrl: "https://open.spotify.com/search/Just%20The%20Way%20You%20Are" },
    { title: "Beautiful Girls", artist: "Sean Kingston", year: "2007", category: "FEEL GOOD", artwork: "assets/images/beautiful.jpg", audio: "assets/audio/beautiful.mp3", spotifyUrl: "https://open.spotify.com/search/Beautiful%20Girls%20Sean" },
    { title: "Replay", artist: "Iyaz", year: "2009", category: "FEEL GOOD", artwork: "assets/images/replay.jpg", audio: "assets/audio/replay.mp3", spotifyUrl: "https://open.spotify.com/search/Replay%20Iyaz" },
    { title: "Airplanes", artist: "B.o.B ft. Hayley Williams", year: "2010", category: "FEEL GOOD", artwork: "assets/images/airplanes.jpg", audio: "assets/audio/airplanes.mp3", spotifyUrl: "https://open.spotify.com/search/Airplanes%20BOB" },
    { title: "Viva La Vida", artist: "Coldplay", year: "2008", category: "FEEL GOOD", artwork: "assets/images/viva.jpg", audio: "assets/audio/viva.mp3", spotifyUrl: "https://open.spotify.com/search/Viva%20La%20Vida" }
];

const categories = [...new Set(tracks.map(t => t.category))];
let currentCategory = categories[0];
let currentTrackIndex = 0;
let isPlaying = false;
let currentBgIndex = 0;

// DOM Elements
const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('btn-play-pause');
const prevBtn = document.getElementById('btn-prev');
const nextBtn = document.getElementById('btn-next');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const progressBar = document.getElementById('progress-container');
const progressFill = document.getElementById('progress-bar-fill');
const progressThumb = document.getElementById('progress-thumb');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const songTitle = document.getElementById('song-title');
const songMeta = document.getElementById('song-meta');
const albumArt = document.getElementById('album-art');
const albumArtWrapper = document.querySelector('.album-art-wrapper');
const playingIndicator = document.getElementById('playing-indicator');
const spotifyBtn = document.getElementById('spotify-btn');

const bgLayer1 = document.getElementById('bg-layer-1');
const bgLayer2 = document.getElementById('bg-layer-2');
const memoryTitle = document.getElementById('memory-title');

const spotSwitcherBtn = document.getElementById('spot-switcher-btn');
const spotDropdown = document.getElementById('spot-dropdown');
const spotList = document.getElementById('spot-list');

const playlistBtn = document.getElementById('btn-playlist');
const closePlaylistBtn = document.getElementById('btn-close-playlist');
const playlistDrawer = document.getElementById('playlist-drawer');
const playlistBackdrop = document.getElementById('playlist-backdrop');
const playlistCategoriesEl = document.getElementById('playlist-categories');
const playlistTracksEl = document.getElementById('playlist-tracks');

// Initialize
function init() {
    renderSpotList();
    renderPlaylistCategories();
    renderPlaylistTracks(currentCategory);
    loadTrack(currentTrackIndex);
    setupEventListeners();
    updateBackground(0); // Load first bg
}

// Background Logic
function updateBackground(index) {
    const spot = picnicSpots[index];
    currentBgIndex = index;
    
    // Crossfade logic
    const activeLayer = bgLayer1.classList.contains('active') ? bgLayer1 : bgLayer2;
    const inactiveLayer = bgLayer1.classList.contains('active') ? bgLayer2 : bgLayer1;

    inactiveLayer.style.backgroundImage = `url('${spot.image}')`;
    
    // Trigger reflow to restart animation
    void inactiveLayer.offsetWidth;
    
    inactiveLayer.classList.add('active');
    activeLayer.classList.remove('active');

    memoryTitle.style.opacity = 0;
    setTimeout(() => {
        memoryTitle.innerText = spot.title;
        memoryTitle.style.opacity = 1;
    }, 400);

    spotSwitcherBtn.innerText = `📍 ${spot.location}`;
}

function renderSpotList() {
    spotList.innerHTML = '';
    picnicSpots.forEach((spot, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>📍 ${spot.location}</strong>
            <span>${spot.description}</span>
        `;
        li.addEventListener('click', () => {
            updateBackground(index);
            spotDropdown.classList.add('hidden');
        });
        spotList.appendChild(li);
    });
}

// Audio Player Logic
function loadTrack(index) {
    const track = tracks[index];
    audio.src = track.audio;
    songTitle.innerText = track.title;
    songMeta.innerText = `${track.artist} • ${track.year}`;
    
    // Set artwork with fallback
    albumArt.src = track.artwork;
    albumArt.onerror = () => {
        albumArt.src = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBmaWxsPSIjMmIyYjJiIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Q0ZGNkNiIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNDAiIGZpbGw9IiM4YjhlODUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7DljwvdGV4dD48L3N2Zz4=";
    };

    if (track.spotifyUrl) {
        spotifyBtn.href = track.spotifyUrl;
        spotifyBtn.classList.remove('hidden');
    } else {
        spotifyBtn.classList.add('hidden');
    }

    // Since audio won't actually play if file doesn't exist, handle error gracefully
    audio.load();
    updatePlaylistActiveState();
}

function togglePlay() {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
}

function playTrack() {
    isPlaying = true;
    iconPlay.classList.add('hidden');
    iconPause.classList.remove('hidden');
    albumArtWrapper.classList.add('playing');
    playingIndicator.classList.remove('hidden');
    
    // Catch promise rejection if file not found
    let playPromise = audio.play();
    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log("Audio file not available. Running visual player only.");
            // If local files are missing, simulate playing state visually
            // Note: Actual progress won't update without real audio length, but UI won't crash
        });
    }
}

function pauseTrack() {
    isPlaying = false;
    audio.pause();
    iconPlay.classList.remove('hidden');
    iconPause.classList.add('hidden');
    albumArtWrapper.classList.remove('playing');
    playingIndicator.classList.add('hidden');
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

function updateProgress() {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${percent}%`;
        progressThumb.style.left = `${percent}%`;
        timeCurrent.innerText = formatTime(audio.currentTime);
        timeTotal.innerText = formatTime(audio.duration);
    }
}

function setProgress(e) {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    if (audio.duration) {
        audio.currentTime = (clickX / width) * audio.duration;
    }
}

function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

// Playlist Logic
function renderPlaylistCategories() {
    playlistCategoriesEl.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-tab ${cat === currentCategory ? 'active' : ''}`;
        btn.innerText = cat;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-tab').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = cat;
            renderPlaylistTracks(cat);
        });
        playlistCategoriesEl.appendChild(btn);
    });
}

function renderPlaylistTracks(category) {
    playlistTracksEl.innerHTML = '';
    tracks.forEach((track, index) => {
        if (track.category === category) {
            const el = document.createElement('div');
            el.className = `track-item ${index === currentTrackIndex ? 'active' : ''}`;
            el.innerHTML = `
                <img src="${track.artwork}" alt="${track.title}" class="track-art" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiBmaWxsPSIjMmIyYjJiIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2Q0ZGNkNiIvPjx0ZXh0IHg9IjUwIiB5PSI1MCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iNDAiIGZpbGw9IiM4YjhlODUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7DljwvdGV4dD48L3N2Zz4='">
                <div class="track-info">
                    <h4>${track.title}</h4>
                    <p>${track.artist}</p>
                </div>
            `;
            el.addEventListener('click', () => {
                currentTrackIndex = index;
                loadTrack(index);
                playTrack();
                renderPlaylistTracks(category);
            });
            playlistTracksEl.appendChild(el);
        }
    });
}

function updatePlaylistActiveState() {
    // If the playlist is open, we need to update active track styling
    renderPlaylistTracks(currentCategory);
}

function togglePlaylist() {
    playlistDrawer.classList.toggle('hidden');
    playlistBackdrop.classList.toggle('hidden');
}

function closePlaylist() {
    playlistDrawer.classList.add('hidden');
    playlistBackdrop.classList.add('hidden');
}

// Event Listeners
function setupEventListeners() {
    playPauseBtn.addEventListener('click', togglePlay);
    prevBtn.addEventListener('click', prevTrack);
    nextBtn.addEventListener('click', nextTrack);
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', nextTrack);
    
    // Make progress bar interactive
    progressBar.addEventListener('click', setProgress);
    let isDragging = false;
    progressBar.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    progressBar.addEventListener('mousemove', (e) => {
        if (isDragging) setProgress(e);
    });

    spotSwitcherBtn.addEventListener('click', () => {
        spotDropdown.classList.toggle('hidden');
    });

    playlistBtn.addEventListener('click', togglePlaylist);
    closePlaylistBtn.addEventListener('click', closePlaylist);
    playlistBackdrop.addEventListener('click', closePlaylist);

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
        // Prevent default scrolling for space and arrows if focus isn't on input
        if (['Space', 'ArrowLeft', 'ArrowRight'].includes(e.code) && document.activeElement.tagName !== 'INPUT') {
            e.preventDefault();
        }

        switch(e.code) {
            case 'Space': togglePlay(); break;
            case 'ArrowLeft': prevTrack(); break;
            case 'ArrowRight': nextTrack(); break;
            case 'KeyL': togglePlaylist(); break;
            case 'Escape': 
                closePlaylist(); 
                spotDropdown.classList.add('hidden');
                break;
        }
    });
    
    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
        if (!spotSwitcherBtn.contains(e.target) && !spotDropdown.contains(e.target)) {
            spotDropdown.classList.add('hidden');
        }
    });
}

// Start
init();
