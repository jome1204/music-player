const nowPlayingEl = document.querySelector(".now-playing");
const trackArt = document.querySelector(".track-image");
const trackName = document.querySelector(".track-name");
const trackArtist = document.querySelector(".track-artist");

const playpauseBtnEl = document.querySelector(".playpause-track");
const next_Track = document.querySelector(".next-track");
const prev_Track = document.querySelector(".prev-track");

const seekSliderEl = document.querySelector(".seek-slider");
const curr_time = document.querySelector(".current-time");
const totalDuration = document.querySelector(".total-duration");
const randomIcon = document.querySelector(".fa-random");
const curr_track = document.createElement("audio");

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

const musicList = [
  {
    img: "img/ted.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/teda.jpg",
    name: "arenguade",
    artist: "teddy afro",
    music: "img/አረንጓዴ_ምድር_Teddy_Afro_SINGLES_Music.mp3",
  },
  {
    img: "img/ted.jpg",
    name: "abebayehush",
    artist: "teddy afro",
    music: "img/አበባየሆሽ_Teddy_Afro_SINGLES_Music.mp3",
  },
  {
    img: "img/tted.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/teda.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/ted.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/tted.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/teda.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "aimg/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/ted.jpg",
    name: "chewatash",
    artist: "teddy afro",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
  {
    img: "img/tted.jpg",
    name: "chewatash",
    artist: "teddy",
    music: "img/11_ጨዋታሽ_Chewatash_Theodros_Kassahun copy.mp3",
  },
];

loadTrack(track_index);

function loadTrack(track_index) {
  clearInterval(updateTimer);
  reset();

  curr_track.src = musicList[track_index].music;
  curr_track.load();

  trackArt.style.backgroundImage = "url(" + musicList[track_index].img + ")";
  trackName.textContent = musicList[track_index].name;
  trackArtist.textContent = musicList[track_index].artist;
  nowPlayingEl.textContent =
    "Playing music " + (track_index + 1) + " of " + musicList.length;

  updateTimer = setInterval(setUpdate, 1000);

  curr_track.addEventListener("ended", nextTrack);
}

function reset() {
  curr_time.textContent = "00:00";
  totalDuration.textContent = "00:00";
  seekSliderEl.value = 0;
}

function randomTrack() {
  isRandom ? pauseRandom() : playRandom();
}

function playRandom() {
  isRandom = true;
  randomIcon.classList.add("randomActive");
}

function pauseRandom() {
  isRandom = false;
  randomIcon.classList.remove("randomActive");
}

function repeatTrack() {
  let current_index = track_index;
  loadTrack(current_index);
  playTrack();
}

function playpauseTrack() {
  isPlaying ? pauseTrack() : playTrack();
}

function playTrack() {
  curr_track.play();
  isPlaying = true;
  trackArt.classList.add("rotate");
  playpauseBtnEl.innerHTML = '<i class="fa fa-pause-circle"></i>';
}

function pauseTrack() {
  curr_track.pause();
  isPlaying = false;
  trackArt.classList.remove("rotate");
  playpauseBtnEl.innerHTML = '<i class="fa fa-play-circle"></i>';
}

function nextTrack() {
  if (track_index < musicList.length - 1 && isRandom === false) {
    track_index += 1;
  } else if (track_index < musicList.length - 1 && isRandom === true) {
    let random_index = Number.parseInt(Math.random() * musicList.length);
    track_index = random_index;
  } else {
    track_index = 0;
  }
  loadTrack(track_index);
  playTrack();
}

function prevTrack() {
  if (track_index > 0) {
    track_index -= 1;
  } else {
    track_index = musicList.length - 1;
  }
  loadTrack(track_index);
  playTrack();
}

function seekTo() {
  let seekto = curr_track.duration * (seekSliderEl.value / 100);
  curr_track.currentTime = seekto;
}

function setUpdate() {
  let seekPosition = 0;
  if (!isNaN(curr_track.duration)) {
    seekPosition = curr_track.currentTime * (100 / curr_track.duration);
    seekSliderEl.value = seekPosition;

    let currentMinutes = Math.floor(curr_track.currentTime / 60);
    let currentSeconds = Math.floor(
      curr_track.currentTime - currentMinutes * 60
    );
    let durationMinutes = Math.floor(curr_track.duration / 60);
    let durationSeconds = Math.floor(
      curr_track.duration - durationMinutes * 60
    );

    if (currentSeconds < 10) {
      currentSeconds = "0" + currentSeconds;
    }
    if (durationSeconds < 10) {
      durationSeconds = "0" + durationSeconds;
    }
    if (currentMinutes < 10) {
      currentMinutes = "0" + currentMinutes;
    }
    if (durationMinutes < 10) {
      durationMinutes = "0" + durationMinutes;
    }

    curr_time.textContent = currentMinutes + ":" + currentSeconds;
    totalDuration.textContent = durationMinutes + ":" + durationSeconds;
  }
}
