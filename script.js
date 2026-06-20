/* ==========================================
   SOUNDVIBE - MUSIC STREAMING WEB APP
   Vanilla JavaScript - Main Application File
   ========================================== */

// ==========================================
// SONG DATABASE (Mock Data)
// ==========================================

const songsDatabase = [
    // Pop
    { id: 1, title: "Midnight Dreams", artist: "Luna Wave", album: "Neon Nights", genre: "Pop", duration: 234, emoji: "🌙" },
    { id: 2, title: "Electric Heart", artist: "Pulse Sync", album: "Digital Soul", genre: "Pop", duration: 210, emoji: "⚡" },
    { id: 3, title: "Summer Vibes", artist: "Sunny Days", album: "Beach Season", genre: "Pop", duration: 198, emoji: "☀️" },
    { id: 4, title: "City Lights", artist: "Urban Echo", album: "Metro", genre: "Pop", duration: 216, emoji: "🏙️" },
    
    // Rock
    { id: 5, title: "Thunder Road", artist: "Rock Kings", album: "Highway", genre: "Rock", duration: 248, emoji: "⛈️" },
    { id: 6, title: "Stone Heart", artist: "Echo Valley", album: "Mountain Sound", genre: "Rock", duration: 256, emoji: "🪨" },
    { id: 7, title: "Endless Flame", artist: "Fire Force", album: "Burn", genre: "Rock", duration: 268, emoji: "🔥" },
    
    // Hip-Hop
    { id: 8, title: "Beat Drop", artist: "MC Prime", album: "Rhythm", genre: "Hip-Hop", duration: 224, emoji: "🎤" },
    { id: 9, title: "Flow State", artist: "Lyric Master", album: "Words", genre: "Hip-Hop", duration: 206, emoji: "🎵" },
    { id: 10, title: "Street Kings", artist: "Urban Poet", album: "City Tales", genre: "Hip-Hop", duration: 232, emoji: "🌃" },
    
    // Classical
    { id: 11, title: "Symphony No. 1", artist: "Maestro", album: "Masterpieces", genre: "Classical", duration: 480, emoji: "🎻" },
    { id: 12, title: "Piano Sonata", artist: "Key Master", album: "Elegant", genre: "Classical", duration: 420, emoji: "🎹" },
    
    // Lo-fi
    { id: 13, title: "Chill Study Beats", artist: "Lo-Fi Beats", album: "Study Sessions", genre: "Lo-fi", duration: 186, emoji: "📚" },
    { id: 14, title: "Coffee Shop", artist: "Ambient Vibes", album: "Relaxation", genre: "Lo-fi", duration: 174, emoji: "☕" },
    
    // EDM
    { id: 15, title: "Drop Zone", artist: "DJ Thunder", album: "Festival", genre: "EDM", duration: 240, emoji: "🎧" },
    { id: 16, title: "Electric Paradise", artist: "Synth Wave", album: "Future", genre: "EDM", duration: 252, emoji: "✨" },
    
    // Jazz
    { id: 17, title: "Smooth Jazz", artist: "Jazz Quartet", album: "Midnight Club", genre: "Jazz", duration: 294, emoji: "🎷" },
    { id: 18, title: "Improvisation", artist: "Jazz Masters", album: "Live", genre: "Jazz", duration: 310, emoji: "🎺" },
];

const playlists = [
    { name: "Focus Music", emoji: "📚", count: 12 },
    { name: "Workout", emoji: "💪", count: 8 },
    { name: "Party", emoji: "🎉", count: 15 },
    { name: "Chill Vibes", emoji: "😎", count: 10 },
    { name: "Sleep", emoji: "😴", count: 6 },
];

const topArtists = [
    { name: "Luna Wave", emoji: "🌙", count: "45" },
    { name: "Pulse Sync", emoji: "⚡", count: "38" },
    { name: "Rock Kings", emoji: "🎸", count: "42" },
    { name: "MC Prime", emoji: "🎤", count: "35" },
];

// ==========================================
// STATE MANAGEMENT
// ==========================================

const AppState = {
    currentSong: null,
    currentSongIndex: 0,
    isPlaying: false,
    isShuffle: false,
    repeatMode: 0, // 0: off, 1: all, 2: one
    currentPlaylist: [...songsDatabase],
    queue: [...songsDatabase],
    currentSection: 'home',
    theme: localStorage.getItem('theme') || 'dark',
    volume: 70,
    recentlyPlayed: JSON.parse(localStorage.getItem('recentlyPlayed')) || [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    userPlaylists: JSON.parse(localStorage.getItem('userPlaylists')) || [],
};

// ==========================================
// DOM ELEMENTS CACHE
// ==========================================

const DOM = {
    // Audio
    audioPlayer: document.getElementById('audioPlayer'),
    
    // Navigation
    navItems: document.querySelectorAll('.nav-item'),
    pageTitle: document.getElementById('pageTitle'),
    sidebarToggle: document.getElementById('sidebarToggle'),
    navToggle: document.getElementById('navToggle'),
    sidebar: document.getElementById('sidebar'),
    
    // Theme
    themeToggle: document.getElementById('themeToggle'),
    sunIcon: document.querySelector('.sun-icon'),
    moonIcon: document.querySelector('.moon-icon'),
    
    // Search
    searchInput: document.getElementById('searchInput'),
    
    // Buttons
    newPlaylistBtn: document.getElementById('newPlaylistBtn'),
    createPlaylistBtn: document.getElementById('createPlaylistBtn'),
    playRandomBtn: document.getElementById('playRandomBtn'),
    
    // Content Sections
    featuredPlaylists: document.getElementById('featuredPlaylists'),
    trendingSection: document.getElementById('trendingSection'),
    recentlyPlayedGrid: document.getElementById('recentlyPlayedGrid'),
    topArtists: document.getElementById('topArtists'),
    recommendedSection: document.getElementById('recommendedSection'),
    favoritesList: document.getElementById('favoritesList'),
    recentFullList: document.getElementById('recentFullList'),
    playlistsList: document.getElementById('playlistsList'),
    genreFilters: document.getElementById('genreFilters'),
    explorerContent: document.getElementById('explorerContent'),
    
    // Player Controls
    playBtn: document.getElementById('playBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    shuffleBtn: document.getElementById('shuffleBtn'),
    repeatBtn: document.getElementById('repeatBtn'),
    volumeToggle: document.getElementById('volumeToggle'),
    volumeControl: document.getElementById('volumeControl'),
    progressBar: document.getElementById('progressBar'),
    currentTime: document.getElementById('currentTime'),
    duration: document.getElementById('duration'),
    albumArtMini: document.getElementById('albumArtMini'),
    songTitleMini: document.querySelector('.song-title-mini'),
    songArtistMini: document.querySelector('.song-artist-mini'),
    
    // Fullscreen Player
    fullscreenPlayerBtn: document.getElementById('fullscreenPlayerBtn'),
    closeFullscreenBtn: document.getElementById('closeFullscreenBtn'),
    fullscreenPlayer: document.getElementById('fullscreenPlayer'),
    albumArtFullscreen: document.getElementById('albumArtFullscreen'),
    fullscreenTitle: document.getElementById('fullscreenTitle'),
    fullscreenArtist: document.getElementById('fullscreenArtist'),
    fullscreenAlbum: document.getElementById('fullscreenAlbum'),
    fullscreenPlayBtn: document.getElementById('fullscreenPlayBtn'),
    fullscreenPrevBtn: document.getElementById('fullscreenPrevBtn'),
    fullscreenNextBtn: document.getElementById('fullscreenNextBtn'),
    fullscreenShuffleBtn: document.getElementById('fullscreenShuffleBtn'),
    fullscreenRepeatBtn: document.getElementById('fullscreenRepeatBtn'),
    fullscreenProgress: document.getElementById('fullscreenProgress'),
    fullscreenCurrentTime: document.getElementById('fullscreenCurrentTime'),
    fullscreenDuration: document.getElementById('fullscreenDuration'),
    
    // Lyrics Panel
    lyricsBtn: document.getElementById('lyricsBtn'),
    lyricsPanel: document.getElementById('lyricsPanel'),
    closeLyricsBtn: document.getElementById('closeLyricsBtn'),
    lyricsContent: document.getElementById('lyricsContent'),
    
    // Queue Panel
    queueBtn: document.getElementById('queueBtn'),
    queuePanel: document.getElementById('queuePanel'),
    closeQueueBtn: document.getElementById('closeQueueBtn'),
    queueContent: document.getElementById('queueContent'),
    
    // Modals
    playlistModal: document.getElementById('playlistModal'),
    closePlaylistModal: document.getElementById('closePlaylistModal'),
    savePlaylistBtn: document.getElementById('savePlaylistBtn'),
    cancelPlaylistBtn: document.getElementById('cancelPlaylistBtn'),
    playlistName: document.getElementById('playlistName'),
    playlistDescription: document.getElementById('playlistDescription'),
    
    addToPlaylistModal: document.getElementById('addToPlaylistModal'),
    closeAddToPlaylistModal: document.getElementById('closeAddToPlaylistModal'),
    addToPlaylistList: document.getElementById('addToPlaylistList'),
    
    playlistDetailsModal: document.getElementById('playlistDetailsModal'),
    closePlaylistDetailsModal: document.getElementById('closePlaylistDetailsModal'),
    playlistDetailsTitle: document.getElementById('playlistDetailsTitle'),
    playlistDetailsList: document.getElementById('playlistDetailsList'),
    
    // Scroll to Top
    scrollTopBtn: document.getElementById('scrollTopBtn'),
    pageContent: document.querySelector('.page-content'),
    
    // Toast
    toast: document.getElementById('toast'),
    
    // Clear buttons
    clearRecentBtn: document.getElementById('clearRecent'),
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Format seconds to MM:SS format
 */
function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    DOM.toast.textContent = message;
    DOM.toast.className = `toast visible ${type}`;
    setTimeout(() => DOM.toast.classList.remove('visible'), 3000);
}

/**
 * Save to Local Storage
 */
function saveToStorage() {
    localStorage.setItem('recentlyPlayed', JSON.stringify(AppState.recentlyPlayed));
    localStorage.setItem('favorites', JSON.stringify(AppState.favorites));
    localStorage.setItem('userPlaylists', JSON.stringify(AppState.userPlaylists));
}

/**
 * Get unique genres from songs
 */
function getGenres() {
    return [...new Set(songsDatabase.map(song => song.genre))];
}

/**
 * Filter songs by genre
 */
function filterByGenre(genre) {
    return songsDatabase.filter(song => song.genre === genre);
}

/**
 * Search songs
 */
function searchSongs(query) {
    if (!query) return songsDatabase;
    const lowerQuery = query.toLowerCase();
    return songsDatabase.filter(song =>
        song.title.toLowerCase().includes(lowerQuery) ||
        song.artist.toLowerCase().includes(lowerQuery) ||
        song.album.toLowerCase().includes(lowerQuery)
    );
}

/**
 * Add to recently played
 */
function addToRecentlyPlayed(song) {
    AppState.recentlyPlayed = AppState.recentlyPlayed.filter(s => s.id !== song.id);
    AppState.recentlyPlayed.unshift(song);
    if (AppState.recentlyPlayed.length > 20) {
        AppState.recentlyPlayed.pop();
    }
    saveToStorage();
}

/**
 * Toggle favorite
 */
function toggleFavorite(song) {
    const index = AppState.favorites.findIndex(s => s.id === song.id);
    if (index > -1) {
        AppState.favorites.splice(index, 1);
    } else {
        AppState.favorites.push(song);
    }
    saveToStorage();
}

/**
 * Check if song is favorite
 */
function isFavorite(song) {
    return AppState.favorites.some(s => s.id === song.id);
}

// ==========================================
// RENDERING FUNCTIONS
// ==========================================

/**
 * Render song card
 */
function renderSongCard(song) {
    const isFav = isFavorite(song);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <div class="card-image">${song.emoji}</div>
        <div class="card-content">
            <p class="card-title">${song.title}</p>
            <p class="card-subtitle">${song.artist}</p>
        </div>
        <div class="card-overlay">
            <button class="card-play-btn" data-song-id="${song.id}">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21"></polygon>
                </svg>
            </button>
        </div>
    `;
    
    card.querySelector('.card-play-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSong(song);
    });
    
    card.addEventListener('click', () => playSong(song));
    return card;
}

/**
 * Render song item in list
 */
function renderSongItem(song) {
    const isFav = isFavorite(song);
    const isPlaying = AppState.currentSong?.id === song.id && AppState.isPlaying;
    const item = document.createElement('div');
    item.className = `song-item ${isPlaying ? 'playing' : ''}`;
    item.innerHTML = `
        <div class="song-thumbnail">${song.emoji}</div>
        <div class="song-info">
            <p class="song-title">${song.title}</p>
            <p class="song-artist">${song.artist}</p>
        </div>
        <div class="song-duration">${formatTime(song.duration)}</div>
        <div class="song-actions">
            <button class="song-action-btn favorite-btn" title="Add to Favorites">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
            <button class="song-action-btn add-to-playlist-btn" title="Add to Playlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
            </button>
        </div>
    `;
    
    item.addEventListener('click', () => playSong(song));
    
    item.querySelector('.favorite-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(song);
        renderFavoritesSection();
        showToast(isFavorite(song) ? 'Added to Favorites' : 'Removed from Favorites');
    });
    
    item.querySelector('.add-to-playlist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        currentSongForPlaylist = song;
        showAddToPlaylistModal();
    });
    
    return item;
}

/**
 * Render artist card
 */
function renderArtistCard(artist) {
    const card = document.createElement('div');
    card.className = 'artist-card';
    card.innerHTML = `
        <div class="artist-image">${artist.emoji}</div>
        <p class="artist-name">${artist.name}</p>
        <p class="artist-type">${artist.count} songs</p>
    `;
    return card;
}

/**
 * Render featured playlists
 */
function renderFeaturedPlaylists() {
    DOM.featuredPlaylists.innerHTML = '';
    playlists.slice(0, 4).forEach(playlist => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image">${playlist.emoji}</div>
            <div class="card-content">
                <p class="card-title">${playlist.name}</p>
                <p class="card-subtitle">${playlist.count} songs</p>
            </div>
            <div class="card-overlay">
                <button class="card-play-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21"></polygon>
                    </svg>
                </button>
            </div>
        `;
        DOM.featuredPlaylists.appendChild(card);
    });
}

/**
 * Render trending section
 */
function renderTrendingSection() {
    DOM.trendingSection.innerHTML = '';
    songsDatabase.slice(0, 8).forEach(song => {
        DOM.trendingSection.appendChild(renderSongCard(song));
    });
}

/**
 * Render recently played section
 */
function renderRecentlyPlayedSection() {
    DOM.recentlyPlayedGrid.innerHTML = '';
    if (AppState.recentlyPlayed.length === 0) {
        DOM.recentlyPlayedGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No recently played songs</p>';
        return;
    }
    AppState.recentlyPlayed.slice(0, 8).forEach(song => {
        DOM.recentlyPlayedGrid.appendChild(renderSongCard(song));
    });
}

/**
 * Render top artists
 */
function renderTopArtists() {
    DOM.topArtists.innerHTML = '';
    topArtists.forEach(artist => {
        DOM.topArtists.appendChild(renderArtistCard(artist));
    });
}

/**
 * Render recommended section
 */
function renderRecommendedSection() {
    DOM.recommendedSection.innerHTML = '';
    const recommended = songsDatabase.sort(() => 0.5 - Math.random()).slice(0, 6);
    recommended.forEach(song => {
        DOM.recommendedSection.appendChild(renderSongCard(song));
    });
}

/**
 * Render favorites section
 */
function renderFavoritesSection() {
    DOM.favoritesList.innerHTML = '';
    if (AppState.favorites.length === 0) {
        DOM.favoritesList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No favorite songs yet</p>';
        return;
    }
    AppState.favorites.forEach(song => {
        DOM.favoritesList.appendChild(renderSongItem(song));
    });
    DOM.favoritesCount = document.getElementById('favoritesCount');
    if (DOM.favoritesCount) {
        DOM.favoritesCount.textContent = `${AppState.favorites.length} songs`;
    }
}

/**
 * Render recently played full list
 */
function renderRecentlyPlayedFullList() {
    DOM.recentFullList.innerHTML = '';
    if (AppState.recentlyPlayed.length === 0) {
        DOM.recentFullList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No recently played songs</p>';
        return;
    }
    AppState.recentlyPlayed.forEach(song => {
        DOM.recentFullList.appendChild(renderSongItem(song));
    });
}

/**
 * Render user playlists
 */
function renderUserPlaylists() {
    DOM.playlistsList.innerHTML = '';
    if (AppState.userPlaylists.length === 0) {
        DOM.playlistsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No playlists created yet</p>';
        return;
    }
    AppState.userPlaylists.forEach(playlist => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-image">🎵</div>
            <div class="card-content">
                <p class="card-title">${playlist.name}</p>
                <p class="card-subtitle">${playlist.songs?.length || 0} songs</p>
            </div>
            <div class="card-overlay">
                <button class="card-play-btn" data-playlist-id="${playlist.id}">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21"></polygon>
                    </svg>
                </button>
            </div>
        `;
        
        card.querySelector('.card-play-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            viewPlaylistDetails(playlist);
        });
        
        card.addEventListener('click', () => viewPlaylistDetails(playlist));
        DOM.playlistsList.appendChild(card);
    });
}

/**
 * Render genre filters
 */
function renderGenreFilters() {
    DOM.genreFilters.innerHTML = '';
    const genres = getGenres();
    
    const allBtn = document.createElement('button');
    allBtn.className = 'genre-filter-btn active';
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', () => {
        document.querySelectorAll('.genre-filter-btn').forEach(btn => btn.classList.remove('active'));
        allBtn.classList.add('active');
        renderExploreContent(songsDatabase);
    });
    DOM.genreFilters.appendChild(allBtn);
    
    genres.forEach(genre => {
        const btn = document.createElement('button');
        btn.className = 'genre-filter-btn';
        btn.textContent = genre;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.genre-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderExploreContent(filterByGenre(genre));
        });
        DOM.genreFilters.appendChild(btn);
    });
}

/**
 * Render explore content
 */
function renderExploreContent(songs = songsDatabase) {
    DOM.explorerContent.innerHTML = '';
    songs.forEach(song => {
        DOM.explorerContent.appendChild(renderSongCard(song));
    });
}

// ==========================================
// PLAYER FUNCTIONS
// ==========================================

/**
 * Play song
 */
function playSong(song) {
    AppState.currentSong = song;
    AppState.isPlaying = true;
    
    // Set audio source (simulate audio file)
    // In real app, this would be: DOM.audioPlayer.src = song.url;
    DOM.audioPlayer.src = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==';
    
    // Update UI
    updatePlayerUI();
    updateMiniPlayer();
    addToRecentlyPlayed(song);
    
    showToast(`Now playing: ${song.title}`);
}

/**
 * Play/Pause toggle
 */
function togglePlayPause() {
    if (!AppState.currentSong) {
        playSong(AppState.currentPlaylist[0]);
        return;
    }
    
    AppState.isPlaying = !AppState.isPlaying;
    updatePlayerUI();
}

/**
 * Play next song
 */
function playNext() {
    let nextIndex = AppState.currentSongIndex + 1;
    if (AppState.isShuffle) {
        nextIndex = Math.floor(Math.random() * AppState.queue.length);
    } else if (nextIndex >= AppState.queue.length) {
        nextIndex = 0;
    }
    AppState.currentSongIndex = nextIndex;
    playSong(AppState.queue[nextIndex]);
}

/**
 * Play previous song
 */
function playPrevious() {
    if (DOM.audioPlayer.currentTime > 3) {
        DOM.audioPlayer.currentTime = 0;
    } else {
        let prevIndex = AppState.currentSongIndex - 1;
        if (prevIndex < 0) {
            prevIndex = AppState.queue.length - 1;
        }
        AppState.currentSongIndex = prevIndex;
        playSong(AppState.queue[prevIndex]);
    }
}

/**
 * Toggle shuffle
 */
function toggleShuffle() {
    AppState.isShuffle = !AppState.isShuffle;
    DOM.shuffleBtn.classList.toggle('active', AppState.isShuffle);
    showToast(AppState.isShuffle ? 'Shuffle ON' : 'Shuffle OFF');
}

/**
 * Toggle repeat
 */
function toggleRepeat() {
    AppState.repeatMode = (AppState.repeatMode + 1) % 3;
    const icons = ['🔁', '🔂', '1️⃣'];
    DOM.repeatBtn.textContent = icons[AppState.repeatMode];
    DOM.repeatBtn.classList.toggle('active', AppState.repeatMode > 0);
    showToast(['Repeat OFF', 'Repeat All', 'Repeat One'][AppState.repeatMode]);
}

/**
 * Update player UI
 */
function updatePlayerUI() {
    if (AppState.isPlaying) {
        DOM.playBtn.querySelector('.play-icon').style.display = 'none';
        DOM.playBtn.querySelector('.pause-icon').style.display = 'block';
        DOM.fullscreenPlayBtn.querySelector('.play-icon').style.display = 'none';
        DOM.fullscreenPlayBtn.querySelector('.pause-icon').style.display = 'block';
    } else {
        DOM.playBtn.querySelector('.play-icon').style.display = 'block';
        DOM.playBtn.querySelector('.pause-icon').style.display = 'none';
        DOM.fullscreenPlayBtn.querySelector('.play-icon').style.display = 'block';
        DOM.fullscreenPlayBtn.querySelector('.pause-icon').style.display = 'none';
    }
}

/**
 * Update mini player
 */
function updateMiniPlayer() {
    if (AppState.currentSong) {
        DOM.songTitleMini.textContent = AppState.currentSong.title;
        DOM.songArtistMini.textContent = AppState.currentSong.artist;
        DOM.albumArtMini.textContent = AppState.currentSong.emoji;
        
        DOM.fullscreenTitle.textContent = AppState.currentSong.title;
        DOM.fullscreenArtist.textContent = AppState.currentSong.artist;
        DOM.fullscreenAlbum.textContent = AppState.currentSong.album;
        DOM.albumArtFullscreen.textContent = AppState.currentSong.emoji;
    }
}

/**
 * Update queue display
 */
function updateQueueDisplay() {
    DOM.queueContent.innerHTML = '';
    AppState.queue.forEach((song, index) => {
        const item = document.createElement('div');
        item.className = `queue-item ${AppState.currentSong?.id === song.id ? 'playing' : ''}`;
        item.innerHTML = `
            <p class="queue-item-title">${song.title}</p>
            <p class="queue-item-artist">${song.artist}</p>
        `;
        item.addEventListener('click', () => {
            AppState.currentSongIndex = index;
            playSong(song);
            updateQueueDisplay();
        });
        DOM.queueContent.appendChild(item);
    });
}

/**
 * Update lyrics display (sample)
 */
function updateLyricsDisplay() {
    DOM.lyricsContent.innerHTML = '';
    const lyrics = [
        "🎵 This is sample lyrics",
        "🎵 for the current song",
        "🎵 In a real app, these would be",
        "🎵 fetched from an API or",
        "🎵 loaded from a lyrics database",
        "🎵 ",
        "🎵 [Chorus]",
        "🎵 Music brings us together",
        "🎵 In harmony and light",
        "🎵 Every beat, every moment",
        "🎵 Feels so right",
    ];
    
    lyrics.forEach(line => {
        const lineEl = document.createElement('p');
        lineEl.className = 'lyrics-line';
        lineEl.textContent = line;
        DOM.lyricsContent.appendChild(lineEl);
    });
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

let currentSongForPlaylist = null;

/**
 * Show playlist modal
 */
function showPlaylistModal() {
    DOM.playlistName.value = '';
    DOM.playlistDescription.value = '';
    DOM.playlistModal.classList.add('visible');
}

/**
 * Hide playlist modal
 */
function hidePlaylistModal() {
    DOM.playlistModal.classList.remove('visible');
}

/**
 * Create new playlist
 */
function createPlaylist() {
    const name = DOM.playlistName.value.trim();
    const description = DOM.playlistDescription.value.trim();
    
    if (!name) {
        showToast('Please enter a playlist name', 'error');
        return;
    }
    
    const playlist = {
        id: Date.now(),
        name,
        description,
        songs: [],
        emoji: '🎵',
    };
    
    AppState.userPlaylists.push(playlist);
    saveToStorage();
    hidePlaylistModal();
    showToast('Playlist created!');
    renderUserPlaylists();
}

/**
 * Show add to playlist modal
 */
function showAddToPlaylistModal() {
    if (!currentSongForPlaylist) return;
    
    DOM.addToPlaylistList.innerHTML = '';
    AppState.userPlaylists.forEach(playlist => {
        const item = document.createElement('div');
        item.className = 'add-to-playlist-item';
        item.innerHTML = `
            <p><strong>${playlist.name}</strong></p>
            <p style="font-size: 0.875rem; color: var(--text-secondary);">${playlist.songs?.length || 0} songs</p>
        `;
        item.addEventListener('click', () => {
            if (!playlist.songs.some(s => s.id === currentSongForPlaylist.id)) {
                playlist.songs.push(currentSongForPlaylist);
                saveToStorage();
                showToast(`Added to ${playlist.name}`);
            } else {
                showToast('Song already in playlist', 'error');
            }
            DOM.addToPlaylistModal.classList.remove('visible');
        });
        DOM.addToPlaylistList.appendChild(item);
    });
    
    if (AppState.userPlaylists.length === 0) {
        DOM.addToPlaylistList.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Create a playlist first</p>';
    }
    
    DOM.addToPlaylistModal.classList.add('visible');
}

/**
 * View playlist details
 */
function viewPlaylistDetails(playlist) {
    DOM.playlistDetailsTitle.textContent = playlist.name;
    DOM.playlistDetailsList.innerHTML = '';
    
    if (!playlist.songs || playlist.songs.length === 0) {
        DOM.playlistDetailsList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No songs in this playlist</p>';
    } else {
        playlist.songs.forEach(song => {
            DOM.playlistDetailsList.appendChild(renderSongItem(song));
        });
    }
    
    DOM.playlistDetailsModal.classList.add('visible');
}

// ==========================================
// THEME & UI FUNCTIONS
// ==========================================

/**
 * Toggle theme
 */
function toggleTheme() {
    AppState.theme = AppState.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', AppState.theme);
    localStorage.setItem('theme', AppState.theme);
    
    DOM.sunIcon.style.display = AppState.theme === 'dark' ? 'block' : 'none';
    DOM.moonIcon.style.display = AppState.theme === 'dark' ? 'none' : 'block';
}

/**
 * Switch section
 */
function switchSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(`${sectionName}Section`);
    if (section) {
        section.classList.add('active');
    }
    
    // Update nav items
    DOM.navItems.forEach(item => item.classList.remove('active'));
    const navItem = document.querySelector(`[data-section="${sectionName}"]`);
    if (navItem) navItem.classList.add('active');
    
    // Update page title
    const titles = {
        home: 'Home',
        explore: 'Explore',
        playlists: 'Playlists',
        favorites: 'Favorites',
        recent: 'Recently Played',
    };
    DOM.pageTitle.textContent = titles[sectionName] || 'Home';
    
    AppState.currentSection = sectionName;
    
    // Render section content
    if (sectionName === 'explore') {
        renderGenreFilters();
        renderExploreContent();
    } else if (sectionName === 'playlists') {
        renderUserPlaylists();
    } else if (sectionName === 'favorites') {
        renderFavoritesSection();
    } else if (sectionName === 'recent') {
        renderRecentlyPlayedFullList();
    }
    
    // Scroll to top
    DOM.pageContent.scrollTop = 0;
    
    // Close sidebar on mobile
    if (window.innerWidth <= 1024) {
        DOM.sidebar.classList.remove('visible');
    }
}

// ==========================================
// EVENT LISTENERS - INITIALIZATION
// ==========================================

function initializeEventListeners() {
    // Navigation
    DOM.navItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            switchSection(section);
        });
    });
    
    // Sidebar toggle
    DOM.sidebarToggle.addEventListener('click', () => {
        DOM.sidebar.classList.toggle('visible');
    });
    
    DOM.navToggle.addEventListener('click', () => {
        DOM.sidebar.classList.toggle('visible');
    });
    
    // Theme toggle
    DOM.themeToggle.addEventListener('click', toggleTheme);
    
    // Player controls
    DOM.playBtn.addEventListener('click', togglePlayPause);
    DOM.prevBtn.addEventListener('click', playPrevious);
    DOM.nextBtn.addEventListener('click', playNext);
    DOM.shuffleBtn.addEventListener('click', toggleShuffle);
    DOM.repeatBtn.addEventListener('click', toggleRepeat);
    
    DOM.fullscreenPlayBtn.addEventListener('click', togglePlayPause);
    DOM.fullscreenPrevBtn.addEventListener('click', playPrevious);
    DOM.fullscreenNextBtn.addEventListener('click', playNext);
    DOM.fullscreenShuffleBtn.addEventListener('click', toggleShuffle);
    DOM.fullscreenRepeatBtn.addEventListener('click', toggleRepeat);
    
    // Volume
    DOM.volumeControl.addEventListener('input', (e) => {
        AppState.volume = e.target.value;
        DOM.audioPlayer.volume = AppState.volume / 100;
        updateVolumeIcon();
    });
    
    DOM.volumeToggle.addEventListener('click', () => {
        if (AppState.volume > 0) {
            DOM.volumeControl.dataset.prevVolume = AppState.volume;
            AppState.volume = 0;
        } else {
            AppState.volume = DOM.volumeControl.dataset.prevVolume || 70;
        }
        DOM.volumeControl.value = AppState.volume;
        DOM.audioPlayer.volume = AppState.volume / 100;
        updateVolumeIcon();
    });
    
    // Progress bar
    DOM.progressBar.addEventListener('input', (e) => {
        const percent = e.target.value;
        const time = (percent / 100) * DOM.audioPlayer.duration;
        DOM.audioPlayer.currentTime = time;
    });
    
    DOM.fullscreenProgress.addEventListener('input', (e) => {
        const percent = e.target.value;
        const time = (percent / 100) * DOM.audioPlayer.duration;
        DOM.audioPlayer.currentTime = time;
    });
    
    // Audio player events
    DOM.audioPlayer.addEventListener('timeupdate', () => {
        const percent = (DOM.audioPlayer.currentTime / DOM.audioPlayer.duration) * 100;
        DOM.progressBar.value = percent;
        DOM.fullscreenProgress.value = percent;
        DOM.currentTime.textContent = formatTime(DOM.audioPlayer.currentTime);
        DOM.fullscreenCurrentTime.textContent = formatTime(DOM.audioPlayer.currentTime);
    });
    
    DOM.audioPlayer.addEventListener('loadedmetadata', () => {
        DOM.duration.textContent = formatTime(DOM.audioPlayer.duration);
        DOM.fullscreenDuration.textContent = formatTime(DOM.audioPlayer.duration);
    });
    
    DOM.audioPlayer.addEventListener('ended', () => {
        if (AppState.repeatMode === 2) {
            DOM.audioPlayer.currentTime = 0;
            DOM.audioPlayer.play();
        } else {
            playNext();
        }
    });
    
    // Fullscreen player
    DOM.fullscreenPlayerBtn.addEventListener('click', () => {
        DOM.fullscreenPlayer.classList.add('visible');
    });
    
    DOM.closeFullscreenBtn.addEventListener('click', () => {
        DOM.fullscreenPlayer.classList.remove('visible');
    });
    
    // Lyrics panel
    DOM.lyricsBtn.addEventListener('click', () => {
        DOM.lyricsPanel.classList.toggle('visible');
        updateLyricsDisplay();
    });
    
    DOM.closeLyricsBtn.addEventListener('click', () => {
        DOM.lyricsPanel.classList.remove('visible');
    });
    
    // Queue panel
    DOM.queueBtn.addEventListener('click', () => {
        DOM.queuePanel.classList.toggle('visible');
        updateQueueDisplay();
    });
    
    DOM.closeQueueBtn.addEventListener('click', () => {
        DOM.queuePanel.classList.remove('visible');
    });
    
    // Playlists
    DOM.newPlaylistBtn.addEventListener('click', showPlaylistModal);
    DOM.createPlaylistBtn.addEventListener('click', showPlaylistModal);
    DOM.closePlaylistModal.addEventListener('click', hidePlaylistModal);
    DOM.cancelPlaylistBtn.addEventListener('click', hidePlaylistModal);
    DOM.savePlaylistBtn.addEventListener('click', createPlaylist);
    
    DOM.closeAddToPlaylistModal.addEventListener('click', () => {
        DOM.addToPlaylistModal.classList.remove('visible');
    });
    
    DOM.closePlaylistDetailsModal.addEventListener('click', () => {
        DOM.playlistDetailsModal.classList.remove('visible');
    });
    
    // Search
    DOM.searchInput.addEventListener('input', (e) => {
        const results = searchSongs(e.target.value);
        if (e.target.value) {
            DOM.explorerContent.innerHTML = '';
            results.forEach(song => {
                DOM.explorerContent.appendChild(renderSongCard(song));
            });
        } else {
            renderExploreContent();
        }
    });
    
    // Action buttons
    DOM.playRandomBtn.addEventListener('click', () => {
        const randomSong = songsDatabase[Math.floor(Math.random() * songsDatabase.length)];
        playSong(randomSong);
    });
    
    DOM.clearRecentBtn.addEventListener('click', () => {
        AppState.recentlyPlayed = [];
        saveToStorage();
        renderRecentlyPlayedFullList();
        showToast('Recently played cleared');
    });
    
    // Scroll to top
    DOM.scrollTopBtn.addEventListener('click', () => {
        DOM.pageContent.scrollTop = 0;
    });
    
    DOM.pageContent.addEventListener('scroll', () => {
        if (DOM.pageContent.scrollTop > 300) {
            DOM.scrollTopBtn.classList.add('visible');
        } else {
            DOM.scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            togglePlayPause();
        } else if (e.code === 'ArrowRight') {
            playNext();
        } else if (e.code === 'ArrowLeft') {
            playPrevious();
        }
    });
}

/**
 * Update volume icon
 */
function updateVolumeIcon() {
    const volumeHigh = DOM.volumeToggle.querySelector('.volume-high');
    const volumeLow = DOM.volumeToggle.querySelector('.volume-low');
    const volumeMute = DOM.volumeToggle.querySelector('.volume-mute');
    
    if (AppState.volume === 0) {
        volumeHigh.style.display = 'none';
        volumeLow.style.display = 'none';
        volumeMute.style.display = 'block';
    } else if (AppState.volume < 50) {
        volumeHigh.style.display = 'none';
        volumeLow.style.display = 'block';
        volumeMute.style.display = 'none';
    } else {
        volumeHigh.style.display = 'block';
        volumeLow.style.display = 'none';
        volumeMute.style.display = 'none';
    }
}

// ==========================================
// INITIALIZE APP
// ==========================================

function initializeApp() {
    // Set theme
    document.documentElement.setAttribute('data-theme', AppState.theme);
    DOM.sunIcon.style.display = AppState.theme === 'dark' ? 'block' : 'none';
    DOM.moonIcon.style.display = AppState.theme === 'dark' ? 'none' : 'block';
    
    // Set initial volume
    DOM.volumeControl.value = AppState.volume;
    DOM.audioPlayer.volume = AppState.volume / 100;
    updateVolumeIcon();
    
    // Render sections
    renderFeaturedPlaylists();
    renderTrendingSection();
    renderRecentlyPlayedSection();
    renderTopArtists();
    renderRecommendedSection();
    renderGenreFilters();
    renderExploreContent();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Switch to home section
    switchSection('home');
    
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loadingScreen').style.display = 'none';
    }, 1500);
}

// ==========================================
// START APPLICATION
// ==========================================

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
