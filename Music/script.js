const songs = [
    { title: "Song 1", artist: "Artist 1", src: "songs/song1.mp3" },
    { title: "Song 2", artist: "Artist 2", src: "songs/song2.mp3" },
    { title: "Song 3", artist: "Artist 3", src: "songs/song3.mp3" }
];

let index = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlistDiv = document.getElementById("playlist");

function loadSong(i) {
    const song = songs[i];
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.src;
}

function playPause() {
    if (audio.paused) audio.play();
    else audio.pause();
}

function nextSong() {
    index = (index + 1) % songs.length;
    loadSong(index);
    audio.play();
}

function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    audio.play();
}

audio.addEventListener("timeupdate", () => {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
    current.innerText = formatTime(audio.currentTime);
    duration.innerText = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

function formatTime(time) {
    let min = Math.floor(time / 60) || 0;
    let sec = Math.floor(time % 60) || 0;
    return min + ":" + (sec < 10 ? "0" + sec : sec);
}

audio.addEventListener("ended", nextSong);

function loadPlaylist() {
    playlistDiv.innerHTML = "";
    songs.forEach((song, i) => {
        let div = document.createElement("div");
        div.innerText = song.title;
        div.onclick = () => {
            index = i;
            loadSong(index);
            audio.play();
        };
        playlistDiv.appendChild(div);
    });
}

loadSong(index);
loadPlaylist();
volume.value = 0.5;
audio.volume = 0.5;