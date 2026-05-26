const menu = document.querySelector('.nav-menu');
const openBtn = document.querySelector("#open-menu-btn");
const closeBtn = document.querySelector("#close-menu-btn");

// Open menu
openBtn.addEventListener('click', () => {
    menu.style.display = "flex";
    openBtn.style.display = "none";
    closeBtn.style.display = "inline-block";
});

// Close menu
closeBtn.addEventListener('click', () => {
    menu.style.display = "none";
    openBtn.style.display = "inline-block";
    closeBtn.style.display = "none";
});



const playBtn = document.getElementById("playBtn");
const promoVideo = document.getElementById("promoVideo");

playBtn.addEventListener("click", () => {
  promoVideo.play();
  playBtn.style.display = "none"; // Hide play icon while video is running
});

// Show play icon again when video ends
promoVideo.addEventListener("ended", () => {
  playBtn.style.display = "flex";  // Show it again
});
