const searchInputEl = document.getElementById("searchInput");
const searchBtnEl = document.getElementById("searchBtn");
const songListEl = document.getElementById("songList");
const audioEl = document.getElementById("audio");
const errorEl = document.getElementById("error");


async function searchSongs() {

    // loading
    songListEl.innerHTML = "Loading...";
    errorEl.textContent = "";

    // input
    let search = searchInputEl.value;

    // validation
    if (search === "") {
        errorEl.textContent = "Please Enter Song Or Artist Name";
        songListEl.innerHTML = "";
        return;
    }

    // api call
    let API_URL = `https://itunes.apple.com/search?term=${search}&media=music&limit=10`;

    try {
        const response = await fetch(API_URL);

        const data = await response.json();

        // data extract
        renderSongs(data.results);

    } catch (error) {
        errorEl.textContent = "Failed To Load Songs!";
        songListEl.innerHTML = "";
    }

    // render songs

}


function renderSongs(Songs) {

    songListEl.innerHTML = "";

    if (Songs.length === 0) {
        songListEl.textContent = "No Songs Found!";
        return;
    }
    
    // loop
    Songs.forEach(song => {
        
        let div = document.createElement("div");

        div.innerHTML = `
        <strong>${song.trackName}</strong><br>
        <span>${song.artistName}</span>`

        // click -> play song
        div.addEventListener('click', () => {
            audioEl.src = song.previewUrl;
            audioEl.play();
        });

        songListEl.appendChild(div);
    });
    
    // song name
    // artist

}


searchBtnEl.addEventListener('click', searchSongs)