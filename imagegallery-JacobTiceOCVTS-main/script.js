
// Select all images in the gallery
const galleryImages = document.querySelectorAll('#gallery-container img');
// convert NodeList into an Array;
const images = Array.from(galleryImages);
// Select elements for the lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

let currentIndex = 0; // track index of image that is currently displayed

// open lightbox when an image is clicked
galleryImages.forEach((image, index) => {
    image.addEventListener('click', () => {
        currentIndex = index; 
        lightboxImg.src = image.src;
        lightbox.classList.add('visible');
    });
});

//closes the lightbox
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
    lightbox.classList.remove('visible')
    }
})

// show next img
document.getElementById('next').addEventListener('click', () => {
    currentIndex = (currentIndex +1) % images.length
    lightboxImg.src = images[currentIndex].src
})

// show prev img
document.getElementById('prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length
    lightboxImg.src = images[currentIndex].src
})

//keyboard nav

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        currentIndex = (currentIndex +1) % images.length
        lightboxImg.src = images[currentIndex].src
    } else if (event.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + images.length) % images.length
        lightboxImg.src = images[currentIndex].src
    } else if (event.key === 'Escape') {
        lightbox.classList.remove('visible')
    }
})
