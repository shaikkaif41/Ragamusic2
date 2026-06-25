/* ============================================
   RAAGIFY – script.js
   Main application logic
   ============================================ */

/* ── Embedded Song Data ── */
const DB = {
  songs: [
    { id:1,  title:"Kesariya",           artist:"Arijit Singh",      album:"Brahmastra",                  genre:"Bollywood",  duration:268, cover:0,  trending:true,  featured:false },
    { id:2,  title:"Raataan Lambiyan",   artist:"Jubin Nautiyal",    album:"Shershaah",                   genre:"Bollywood",  duration:234, cover:1,  trending:true,  featured:true  },
    { id:3,  title:"Tum Hi Ho",          artist:"Arijit Singh",      album:"Aashiqui 2",                  genre:"Romantic",   duration:261, cover:2,  trending:false, featured:true  },
    { id:4,  title:"Chaiyya Chaiyya",    artist:"Sukhwinder Singh",  album:"Dil Se",                      genre:"Classic",    duration:302, cover:3,  trending:false, featured:true  },
    { id:5,  title:"Jai Ho",             artist:"A.R. Rahman",       album:"Slumdog Millionaire",          genre:"Devotional", duration:319, cover:4,  trending:true,  featured:true  },
    { id:6,  title:"Dilbar Dilbar",      artist:"Neha Kakkar",       album:"Satyameva Jayate",            genre:"Party",      duration:198, cover:5,  trending:true,  featured:false },
    { id:7,  title:"Kala Chashma",       artist:"Badshah",           album:"Baar Baar Dekho",             genre:"Party",      duration:213, cover:6,  trending:true,  featured:false },
    { id:8,  title:"Ek Dil Ek Jaan",    artist:"Shreya Ghoshal",    album:"Padmaavat",                   genre:"Romantic",   duration:247, cover:7,  trending:false, featured:true  },
    { id:9,  title:"Rang De Basanti",    artist:"A.R. Rahman",       album:"Rang De Basanti",             genre:"Patriotic",  duration:335, cover:8,  trending:false, featured:false },
    { id:10, title:"Galliyan",           artist:"Ankit Tiwari",      album:"Ek Villain",                  genre:"Romantic",   duration:252, cover:9,  trending:false, featured:true  },
    { id:11, title:"Manma Emotion",      artist:"Antara Mitra",      album:"Dilwale",                     genre:"Dance",      duration:223, cover:10, trending:true,  featured:false },
    { id:12, title:"Naatu Naatu",        artist:"Rahul Sipligunj",   album:"RRR",                         genre:"Folk",       duration:279, cover:11, trending:true,  featured:true  },
    { id:13, title:"Srivalli",           artist:"Sid Sriram",        album:"Pushpa",                      genre:"Folk",       duration:244, cover:0,  trending:true,  featured:false },
    { id:14, title:"Butta Bomma",        artist:"Armaan Malik",      album:"Ala Vaikunthapurramuloo",     genre:"Folk",       duration:231, cover:1,  trending:false, featured:false },
    { id:15, title:"Superstar",          artist:"Shreya Ghoshal",    album:"Student of the Year",         genre:"Dance",      duration:218, cover:2,  trending:false, featured:false },
    { id:16, title:"Deva Deva",          artist:"Arijit Singh",      album:"Brahmastra",                  genre:"Devotional", duration:256, cover:3,  trending:true,  featured:true  },
    { id:17, title:"Senorita",           artist:"Mohit Chauhan",     album:"Zindagi Na Milegi Dobara",    genre:"Romantic",   duration:241, cover:4,  trending:false, featured:false },
    { id:18, title:"Ghungroo",           artist:"Arijit Singh",      album:"War",                         genre:"Dance",      duration:263, cover:5,  trending:true,  featured:true  },
    { id:19, title:"Ae Dil Hai Mushkil", artist:"Arijit Singh",      album:"Ae Dil Hai Mushkil",          genre:"Romantic",   duration:289, cover:6,  trending:false, featured:false },
    { id:20, title:"Besharam Rang",      artist:"Shilpa Rao",        album:"Pathaan",                     genre:"Party",      duration:207, cover:7,  trending:true,  featured:true  }
  ],
  playlists: [
    { id:"pl-1", name:"Bollywood Hits",     description:"Top Bollywood bangers of the decade", cover:4,  songs:[1,2,3,6,7,18,19,20] },
    { id:"pl-2", name:"AR Rahman Classics", description:"Timeless hits by the maestro",        cover:8,  songs:[4,5,9,12]           },
    { id:"pl-3", name:"Romantic Vibes",     description:"Songs for every mood",                cover:1,  songs:[3,8,10,17,19]       },
    { id:"pl-4", name:"Party Starters",     description:"Turn up the volume!",                 cover:6,  songs:[6,7,11,15,20]       },
    { id:"pl-5", name:"South Beats",        description:"Best of Telugu & Tamil cinema",        cover:11, songs:[12,13,14]           },
    { id:"pl-6", name:"Arijit Singh Best",  description:"Soulful voice, every time",           cover:0,  songs:[1,3,10,16,18,19]   }
  ],
  categories: [
    { id:"cat-1", name:"Bollywood",  color:0 },
    { id:"cat-2", name:"Romantic",   color:1 },
    { id:"cat-3", name:"Party",      color:2 },
    { id:"cat-4", name:"Folk",       color:3 },
    { id:"cat-5", name:"Devotional", color:4 },
    { id:"cat-6", name:"Classic",    color:5 },
    { id:"cat-7", name:"Dance",      color:6 },
    { id:"cat-8", name:"Patriotic",  color:7 }
  ],
  artists: [
    { id:"ar-1", name:"Arijit Singh",   cover:0,  genre:"Bollywood"       },
    { id:"ar-2", name:"A.R. Rahman",    cover:4,  genre:"Composer"        },
    { id:"ar-3", name:"Shreya Ghoshal", cover:1,  genre:"Playback"        },
    { id:"ar-4", name:"Neha Kakkar",    cover:5,  genre:"Pop"             },
    { id:"ar-5", name:"Badshah",        cover:6,  genre:"Hip-Hop"         },
    { id:"ar-6", name:"Sid Sriram",     cover:11, genre:"Carnatic Fusion" }
  ]
};

/* ── App State ── */
const state = {
  currentSong:    null,
  currentQueue:   [...DB.songs],
  currentIndex:   0,
  isPlaying:      false,
  isShuffle:      false,
  isRepeat:       false,
  isMuted:        false,
  volume:         0.7,
  progress:       0,
  elapsed:        0,
  likedSongs:     JSON.parse(localStorage.getItem('raagify_liked')    || '[]'),
  recentlyPlayed: JSON.parse(localStorage.getItem('raagify_recent')   || '[]'),
  userPlaylists:  JSON.parse(localStorage.getItem('raagify_playlists')|| '[]'),
  activePage:     'home',
  activePlaylist: null,
  timer:          null
};

/* ── DOM Shortcuts ── */
const $  = id => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);

/* ============================================
   UTILITY HELPERS
   ============================================ */
function fmtTime(sec) {
  sec = Math.floor(sec || 0);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2,'0')}`;
}

function coverDiv(idx, extraClass = '') {
  return `<div class="card-cover ${extraClass} cov-${idx % 12}">
            <span class="cover-note">🎵</span>
          </div>`;
}

function thumbDiv(idx, small = false) {
  return `<div class="track-thumb cov-${idx % 12}" style="display:flex;align-items:center;justify-content:center;">
            <span style="font-size:${small ? '1rem' : '1.3rem'};opacity:0.4">🎵</span>
          </div>`;
}

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function saveState() {
  localStorage.setItem('raagify_liked',     JSON.stringify(state.likedSongs));
  localStorage.setItem('raagify_recent',    JSON.stringify(state.recentlyPlayed));
  localStorage.setItem('raagify_playlists', JSON.stringify(state.userPlaylists));
}

/* ============================================
   NAVIGATION
   ============================================ */
function navigateTo(page, data = null) {
  $$('.page').forEach(p => p.classList.remove('active'));
  $$('.nav-item').forEach(n => n.classList.remove('active'));
  $(`page-${page}`).classList.add('active');
  const navEl = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navEl) navEl.classList.add('active');
  state.activePage = page;

  if (page === 'playlist' && data) {
    state.activePlaylist = data;
    renderPlaylistPage(data);
  }
  if (page === 'search') renderSearch('');
  if (page === 'library') renderLibrary();
  closeSidebar();
}

/* ── Nav click handlers ── */
$$('.nav-item').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(el.dataset.page);
  });
});

/* ── History nav (simple) ── */
$('backBtn').addEventListener('click', () => history.back());
$('fwdBtn').addEventListener('click', () => history.forward());

/* ============================================
   HOME PAGE
   ============================================ */
function renderHome() {
  // Greeting
  const h = new Date().getHours();
  const greet = h < 12 ? 'Good Morning 🌅' : h < 17 ? 'Good Afternoon ☀️' : 'Good Evening 🌙';
  $('greeting').textContent = greet;

  // Recently Played
  const recentEl = $('recentlyPlayed');
  const recentIds = state.recentlyPlayed.slice(0, 6);
  if (recentIds.length === 0) {
    recentEl.innerHTML = `<p style="color:var(--text-muted);font-size:.88rem">Nothing yet — start listening!</p>`;
  } else {
    recentEl.innerHTML = recentIds.map(id => {
      const s = DB.songs.find(x => x.id === id);
      if (!s) return '';
      return `<div class="card" onclick="playSong(${s.id})">
        ${coverDiv(s.cover)}
        <div class="card-title">${s.title}</div>
        <div class="card-sub">${s.artist}</div>
        <button class="card-play-btn"><i class="ph-bold ph-play"></i></button>
      </div>`;
    }).join('');
  }

  // Featured Playlists
  const allPl = [...DB.playlists, ...state.userPlaylists];
  $('featuredPlaylists').innerHTML = allPl.slice(0, 6).map(pl =>
    `<div class="card" onclick="openPlaylist('${pl.id}')">
      ${coverDiv(pl.cover)}
      <div class="card-title">${pl.name}</div>
      <div class="card-sub">${pl.description || ''}</div>
      <button class="card-play-btn"><i class="ph-bold ph-play"></i></button>
    </div>`
  ).join('');

  // Trending
  const trending = DB.songs.filter(s => s.trending).slice(0, 8);
  $('trendingTracks').innerHTML = trending.map((s, i) => buildTrackItem(s, i + 1, DB.songs)).join('');
}

/* ============================================
   TRACK ITEM BUILDER
   ============================================ */
function buildTrackItem(song, num, queue) {
  const liked   = state.likedSongs.includes(song.id);
  const playing = state.currentSong && state.currentSong.id === song.id;
  return `
    <div class="track-item ${playing ? 'playing' : ''}" id="track-${song.id}" onclick="playSongFromQueue(${song.id}, ${JSON.stringify(queue.map(s=>s.id))})">
      <div class="track-num">
        <div class="playing-anim">
          <span></span><span></span><span></span>
        </div>
        <span class="num-label">${num}</span>
      </div>
      ${thumbDiv(song.cover)}
      <div class="track-info">
        <div class="track-name">${song.title}</div>
        <div class="track-artist">${song.artist}</div>
      </div>
      <div class="track-duration">${fmtTime(song.duration)}</div>
      <button class="track-like ${liked ? 'liked' : ''}" onclick="toggleLike(event,${song.id})">
        <i class="${liked ? 'ph-fill ph-heart' : 'ph ph-heart'}"></i>
      </button>
    </div>`;
}

/* ============================================
   SEARCH PAGE
   ============================================ */
function renderSearch(query) {
  const container = $('searchResults');
  if (!query.trim()) {
    container.innerHTML = `<h2 class="section-title">Browse Categories</h2>
      <div class="category-grid" id="categoryGrid"></div>`;
    DB.categories.forEach(cat => {
      const el = document.createElement('div');
      el.className = `category-card cat-${cat.color}`;
      el.textContent = cat.name;
      el.onclick = () => searchByGenre(cat.name);
      $('categoryGrid').appendChild(el);
    });
    return;
  }

  const q = query.toLowerCase();
  const results = DB.songs.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.artist.toLowerCase().includes(q) ||
    s.album.toLowerCase().includes(q) ||
    s.genre.toLowerCase().includes(q)
  );

  if (results.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);margin-top:20px">No results for "<strong>${query}</strong>"</p>`;
    return;
  }

  container.innerHTML = `<h2 class="section-title">Results for "${query}"</h2>
    <div class="track-list">${results.map((s,i) => buildTrackItem(s, i+1, results)).join('')}</div>`;
}

function searchByGenre(genre) {
  const results = DB.songs.filter(s => s.genre === genre);
  const container = $('searchResults');
  container.innerHTML = `<h2 class="section-title">${genre}</h2>
    <div class="track-list">${results.map((s,i) => buildTrackItem(s, i+1, results)).join('')}</div>`;
}

// Search input listeners
$('searchInput').addEventListener('input', e => renderSearch(e.target.value));
$('globalSearch').addEventListener('input', e => {
  navigateTo('search');
  $('searchInput').value = e.target.value;
  renderSearch(e.target.value);
});

/* ============================================
   LIBRARY PAGE
   ============================================ */
function renderLibrary() {
  // Playlists tab
  const allPl = [...DB.playlists, ...state.userPlaylists];
  $('libraryPlaylists').innerHTML = allPl.map((pl, i) =>
    `<div class="track-item" onclick="openPlaylist('${pl.id}')">
      <div class="track-num">${i+1}</div>
      <div class="track-thumb cov-${pl.cover % 12}" style="display:flex;align-items:center;justify-content:center;">
        <span style="font-size:1.1rem;opacity:0.4">🎵</span>
      </div>
      <div class="track-info">
        <div class="track-name">${pl.name}</div>
        <div class="track-artist">${pl.songs ? pl.songs.length : 0} songs</div>
      </div>
      <div class="track-duration"><i class="ph ph-caret-right" style="color:var(--text-muted)"></i></div>
      <span></span>
    </div>`
  ).join('');

  // Liked Songs tab
  const liked = DB.songs.filter(s => state.likedSongs.includes(s.id));
  $('likedSongsList').innerHTML = liked.length
    ? liked.map((s,i) => buildTrackItem(s, i+1, liked)).join('')
    : `<p style="color:var(--text-muted);font-size:.88rem;padding:12px">No liked songs yet.</p>`;

  // Artists tab
  $('artistsGrid').innerHTML = DB.artists.map(ar =>
    `<div class="card" onclick="searchByArtist('${ar.name}')">
      ${coverDiv(ar.cover, 'round')}
      <div class="card-title">${ar.name}</div>
      <div class="card-sub">${ar.genre}</div>
    </div>`
  ).join('');
}

function searchByArtist(name) {
  navigateTo('search');
  $('searchInput').value = name;
  renderSearch(name);
}

/* Library tabs */
$$('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.tab-btn').forEach(b => b.classList.remove('active'));
    $$('.tab-content').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    $(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

/* ============================================
   PLAYLIST PAGE
   ============================================ */
function openPlaylist(id) {
  const allPl = [...DB.playlists, ...state.userPlaylists];
  const pl = allPl.find(p => p.id === id);
  if (!pl) return;
  navigateTo('playlist', pl);
  // Mark sidebar
  $$('.playlist-list a').forEach(a => a.classList.remove('active-pl'));
  const sideLink = document.querySelector(`.playlist-list a[data-id="${id}"]`);
  if (sideLink) sideLink.classList.add('active-pl');
}

function renderPlaylistPage(pl) {
  const songs = pl.songs
    ? pl.songs.map(id => DB.songs.find(s => s.id === id)).filter(Boolean)
    : [];

  $('playlistHero').innerHTML = `
    <div class="playlist-hero-cover cov-${pl.cover % 12}" style="display:flex;align-items:center;justify-content:center;">
      <span style="font-size:3.5rem;opacity:0.3">🎵</span>
    </div>
    <div class="playlist-hero-meta">
      <p style="font-size:.75rem;text-transform:uppercase;color:var(--text-muted);letter-spacing:1px">Playlist</p>
      <h1>${pl.name}</h1>
      <p>${pl.description || ''}</p>
      <p class="hero-count">${songs.length} songs</p>
      <button class="hero-play-btn" onclick="playPlaylist('${pl.id}')">
        <i class="ph-bold ph-play"></i> Play All
      </button>
    </div>`;

  $('playlistTracks').innerHTML = songs.map((s, i) => buildTrackItem(s, i+1, songs)).join('');
}

function playPlaylist(id) {
  const allPl = [...DB.playlists, ...state.userPlaylists];
  const pl = allPl.find(p => p.id === id);
  if (!pl || !pl.songs.length) return;
  const songs = pl.songs.map(id => DB.songs.find(s => s.id === id)).filter(Boolean);
  state.currentQueue = songs;
  state.currentIndex = 0;
  loadSong(songs[0]);
  play();
}

/* ============================================
   PLAYER ENGINE
   ============================================ */
function playSong(id) {
  const song = DB.songs.find(s => s.id === id);
  if (!song) return;
  state.currentQueue = DB.songs;
  state.currentIndex = DB.songs.findIndex(s => s.id === id);
  loadSong(song);
  play();
}

function playSongFromQueue(id, idArr) {
  const songs = idArr.map(i => DB.songs.find(s => s.id === i)).filter(Boolean);
  const idx   = songs.findIndex(s => s.id === id);
  state.currentQueue = songs;
  state.currentIndex = idx;
  loadSong(songs[idx]);
  play();
}

function loadSong(song) {
  state.currentSong = song;
  state.elapsed = 0;
  state.progress = 0;

  // Update player bar UI
  $('playerTitle').textContent  = song.title;
  $('playerArtist').textContent = song.artist;
  $('playerCover').className    = `player-cover cov-${song.cover % 12}`;
  $('playerCover').innerHTML    = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;opacity:.35">🎵</div>`;
  $('totalTime').textContent    = fmtTime(song.duration);
  $('currentTime').textContent  = '0:00';
  $('progressFill').style.width = '0%';
  $('progressThumb').style.left = '0%';

  // Like button state
  const liked = state.likedSongs.includes(song.id);
  $('likeBtn').className = `btn-icon like-btn ${liked ? 'liked' : ''}`;
  $('likeBtn').innerHTML = `<i class="${liked ? 'ph-fill ph-heart' : 'ph ph-heart'}"></i>`;

  // Add to recently played
  state.recentlyPlayed = [song.id, ...state.recentlyPlayed.filter(i => i !== song.id)].slice(0, 20);
  saveState();

  // Refresh playing highlights
  refreshTrackHighlights();
}

function play() {
  state.isPlaying = true;
  $('playPauseBtn').innerHTML = `<i class="ph-bold ph-pause"></i>`;
  clearInterval(state.timer);
  state.timer = setInterval(tickProgress, 500);
}

function pause() {
  state.isPlaying = false;
  $('playPauseBtn').innerHTML = `<i class="ph-bold ph-play"></i>`;
  clearInterval(state.timer);
}

function tickProgress() {
  if (!state.currentSong) return;
  state.elapsed += 0.5;
  if (state.elapsed >= state.currentSong.duration) {
    onTrackEnd();
    return;
  }
  const pct = (state.elapsed / state.currentSong.duration) * 100;
  $('progressFill').style.width = pct + '%';
  $('progressThumb').style.left = pct + '%';
  $('currentTime').textContent  = fmtTime(state.elapsed);
}

function onTrackEnd() {
  if (state.isRepeat) {
    state.elapsed = 0;
    play();
  } else {
    nextTrack();
  }
}

function nextTrack() {
  if (!state.currentQueue.length) return;
  if (state.isShuffle) {
    state.currentIndex = Math.floor(Math.random() * state.currentQueue.length);
  } else {
    state.currentIndex = (state.currentIndex + 1) % state.currentQueue.length;
  }
  loadSong(state.currentQueue[state.currentIndex]);
  play();
}

function prevTrack() {
  if (state.elapsed > 3) {
    state.elapsed = 0;
    $('progressFill').style.width = '0%';
    $('progressThumb').style.left = '0%';
    $('currentTime').textContent  = '0:00';
    if (state.isPlaying) play();
    return;
  }
  state.currentIndex = (state.currentIndex - 1 + state.currentQueue.length) % state.currentQueue.length;
  loadSong(state.currentQueue[state.currentIndex]);
  if (state.isPlaying) play();
}

function refreshTrackHighlights() {
  $$('.track-item').forEach(el => el.classList.remove('playing'));
  if (state.currentSong) {
    const el = $(`track-${state.currentSong.id}`);
    if (el) el.classList.add('playing');
  }
}

/* ── Player Controls ── */
$('playPauseBtn').addEventListener('click', () => {
  if (!state.currentSong) {
    playSong(DB.songs[0].id);
  } else {
    state.isPlaying ? pause() : play();
  }
});
$('nextBtn').addEventListener('click', nextTrack);
$('prevBtn').addEventListener('click', prevTrack);

$('shuffleBtn').addEventListener('click', () => {
  state.isShuffle = !state.isShuffle;
  $('shuffleBtn').classList.toggle('active', state.isShuffle);
  showToast(state.isShuffle ? 'Shuffle On' : 'Shuffle Off');
});

$('repeatBtn').addEventListener('click', () => {
  state.isRepeat = !state.isRepeat;
  $('repeatBtn').classList.toggle('active', state.isRepeat);
  showToast(state.isRepeat ? 'Repeat On' : 'Repeat Off');
});

/* ── Progress Bar Click ── */
$('progressBar').addEventListener('click', e => {
  if (!state.currentSong) return;
  const rect = $('progressBar').getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.elapsed = pct * state.currentSong.duration;
  $('progressFill').style.width = (pct * 100) + '%';
  $('progressThumb').style.left = (pct * 100) + '%';
  $('currentTime').textContent  = fmtTime(state.elapsed);
});

/* ── Volume Bar Click ── */
$('volumeBar').addEventListener('click', e => {
  const rect = $('volumeBar').getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.volume = pct;
  $('volumeFill').style.width = (pct * 100) + '%';
  $('volumeThumb').style.left = (pct * 100) + '%';
  updateMuteIcon();
});

$('muteBtn').addEventListener('click', () => {
  state.isMuted = !state.isMuted;
  updateMuteIcon();
});

function updateMuteIcon() {
  const v = state.isMuted ? 0 : state.volume;
  $('muteBtn').innerHTML = v === 0
    ? `<i class="ph ph-speaker-slash"></i>`
    : v < 0.5
    ? `<i class="ph ph-speaker-low"></i>`
    : `<i class="ph ph-speaker-high"></i>`;
}

/* ── Like Button ── */
$('likeBtn').addEventListener('click', () => {
  if (!state.currentSong) return;
  toggleLike(null, state.currentSong.id);
  const liked = state.likedSongs.includes(state.currentSong.id);
  $('likeBtn').className = `btn-icon like-btn ${liked ? 'liked' : ''}`;
  $('likeBtn').innerHTML = `<i class="${liked ? 'ph-fill ph-heart' : 'ph ph-heart'}"></i>`;
});

function toggleLike(e, id) {
  if (e) e.stopPropagation();
  if (state.likedSongs.includes(id)) {
    state.likedSongs = state.likedSongs.filter(i => i !== id);
    showToast('Removed from Liked Songs');
  } else {
    state.likedSongs.push(id);
    showToast('Added to Liked Songs ❤️');
  }
  saveState();
  // Refresh like icon in list
  const btn = document.querySelector(`.track-item#track-${id} .track-like`);
  if (btn) {
    const liked = state.likedSongs.includes(id);
    btn.className = `track-like ${liked ? 'liked' : ''}`;
    btn.innerHTML = `<i class="${liked ? 'ph-fill ph-heart' : 'ph ph-heart'}"></i>`;
  }
}

/* ============================================
   PLAYLISTS – SIDEBAR + CREATE
   ============================================ */
function renderSidebarPlaylists() {
  const allPl = [...DB.playlists, ...state.userPlaylists];
  $('playlistList').innerHTML = allPl.map(pl =>
    `<li><a href="#" data-id="${pl.id}" onclick="event.preventDefault();openPlaylist('${pl.id}')">${pl.name}</a></li>`
  ).join('');
}

$('createPlaylistBtn').addEventListener('click', () => {
  $('modalOverlay').classList.add('open');
  $('playlistNameInput').value = '';
  $('playlistNameInput').focus();
});

$('cancelPlaylist').addEventListener('click', () => $('modalOverlay').classList.remove('open'));
$('modalOverlay').addEventListener('click', e => {
  if (e.target === $('modalOverlay')) $('modalOverlay').classList.remove('open');
});

$('confirmPlaylist').addEventListener('click', createPlaylist);
$('playlistNameInput').addEventListener('keydown', e => { if (e.key === 'Enter') createPlaylist(); });

function createPlaylist() {
  const name = $('playlistNameInput').value.trim();
  if (!name) return;
  const pl = {
    id:          'upl-' + Date.now(),
    name,
    description: 'My custom playlist',
    cover:       Math.floor(Math.random() * 12),
    songs:       []
  };
  state.userPlaylists.push(pl);
  saveState();
  renderSidebarPlaylists();
  $('modalOverlay').classList.remove('open');
  showToast(`Playlist "${name}" created!`);
  openPlaylist(pl.id);
}

/* ============================================
   MOBILE SIDEBAR
   ============================================ */
// Create backdrop
const backdrop = document.createElement('div');
backdrop.className = 'sidebar-backdrop';
document.body.appendChild(backdrop);

$('hamburger').addEventListener('click', () => {
  $('sidebar').classList.add('open');
  backdrop.classList.add('open');
});

backdrop.addEventListener('click', closeSidebar);

function closeSidebar() {
  $('sidebar').classList.remove('open');
  backdrop.classList.remove('open');
}

/* ============================================
   INIT
   ============================================ */
function init() {
  renderHome();
  renderSidebarPlaylists();
  // Volume init
  $('volumeFill').style.width  = (state.volume * 100) + '%';
  $('volumeThumb').style.left  = (state.volume * 100) + '%';
}

init();