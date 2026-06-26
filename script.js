const video = document.getElementById("wildlifeVideo");
const button = document.getElementById("toggleBtn");

button.addEventListener("click", function () {

    // If the video is hidden, show it and play it
    if (video.style.display === "none") {
        video.style.display = "block";
        video.play();
    }

    // If the video is visible but paused, play it
    else if (video.paused) {
        video.play();
    }

    // If the video is playing, hide it
    else {
        video.style.display = "none";
    }

});