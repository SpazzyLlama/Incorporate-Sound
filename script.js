// Grabbing the audio and image elements from the DOM
var music = document.getElementById("bgMusic");
var leftGif = document.getElementById("leftGif");
var rightGif = document.getElementById("rightGif");

// Function to toggle audio and image visibility
function togglePlayback() {
    // If the music is currently paused, play it and show Kirby
    if (music.paused) {
        // Start the music
        music.play();
        // Set visibility of both images to visible
        leftGif.style.visibility = "visible";
        rightGif.style.visibility = "visible";
    } else {
        // If music is playing, pause it and hide Kirby
        music.pause();
        // Set visibility of both images back to hidden
        leftGif.style.visibility = "hidden";
        rightGif.style.visibility = "hidden";
    }
}