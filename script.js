// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const images = [
  'images/photo1.jpg',
  'images/photo2.jpg',
  'images/photo3.jpg'
];

let current = 0;
const heroSection = document.querySelector('.hero');

function changeBackground() {
  heroSection.style.backgroundImage = `url('${images[current]}')`;
  current = (current + 1) % images.length;
}

// Set the first image immediately
changeBackground();

// Change image every 5 seconds
setInterval(changeBackground, 5000);