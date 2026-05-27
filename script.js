const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const wave = document.getElementById("wave");
const playlistEl = document.getElementById("playlist");

// Danh sách nhạc - thay link file.mp3 của bạn vào đây
const songs = [
  {
    name: "Nghe nhạc vui vẻ",
    artist: "Mình sáng tác",
    src: "./music/tris.mp3",
  },
];

let songIndex = 0;

loadSong(songs[songIndex]);
createPlaylist();

function loadSong(song) {
  title.textContent = song.name;
  artist.textContent = song.artist;
  audio.src = song.src;
}

function playSong() {
  playBtn.textContent = "⏸";
  wave.classList.add("active");
  audio.play();
}

function pauseSong() {
  playBtn.textContent = "▶";
  wave.classList.remove("active");
  audio.pause();
}

playBtn.addEventListener("click", () => {
  const isPlaying = playBtn.textContent === "⏸";
  isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
  updatePlaylist();
});

audio.addEventListener("timeupdate", updateProgress);
audio.addEventListener("ended", () => nextBtn.click());

function updateProgress() {
  const { duration, currentTime } = audio;
  const progressPercent = (currentTime / duration) * 100;
  progress.value = progressPercent || 0;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
}

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function createPlaylist() {
  songs.forEach((song, index) => {
    const div = document.createElement("div");
    div.textContent = `${index + 1}. ${song.name} - ${song.artist}`;
    div.addEventListener("click", () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
      updatePlaylist();
    });
    playlistEl.appendChild(div);
  });
  updatePlaylist();
}

function updatePlaylist() {
  const items = playlistEl.querySelectorAll("div");
  items.forEach((item, index) => {
    item.classList.toggle("active", index === songIndex);
  });
}
