
var images = [
    "./images/mahalaxmi-temple.jpg",
    "./images/rankala.jpg",
    "./images/jotiba-temple.jpg"
];

var places = [
    "Mahalaxmi Temple",
    "Rankala Lake",
    "Jotiba temple"
];

var index = 0;

function nextImage() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    changeImage();
}

function previousImage() {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    changeImage();
}

function changeImage() {
    document.getElementById("tourismImage").src = images[index];

    document.getElementById("placeName").innerHTML = places[index];
}
