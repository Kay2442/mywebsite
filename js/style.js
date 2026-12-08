* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; line-height: 1.6;
       color: #182536; background: #f5f7fb; }
header { background: #182536; }
nav { max-width: 960px; margin: auto; display: flex;
      flex-wrap: wrap; gap: 20px; padding: 18px 24px; }
nav a { color: white; text-decoration: none; }
nav a[aria-current="page"] { text-decoration: underline; }
main { max-width: 960px; margin: auto; padding: 40px 24px; }
h1 { font-size: 2.3rem; line-height: 1.2; }
.hero { display: grid; grid-template-columns: 2fr 1fr;
        gap: 24px; align-items: center; }
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.card { background: white; padding: 24px; border: 1px solid #ccd5e0;
        border-radius: 12px; }
.eyebrow { font-weight: bold; color: #344f70; }
.button { display: inline-block; background: #244f87; color: white;
          padding: 12px 20px; margin: 8px 8px 8px 0;
          border-radius: 8px; text-decoration: none; }
a:hover { text-decoration: underline; }
a:focus-visible { outline: 3px solid #d17c00; outline-offset: 4px; }
footer { padding: 20px 24px; text-align: center; }
@media (max-width: 700px) {
  .hero, .cards { grid-template-columns: 1fr; }
  h1 { font-size: 1.8rem; }
}
.button {
  transition: background-color .2s ease, transform .2s ease;
}
.button:hover {
  background-color: #46Fec6;
  transform: translateY(-2px);
}
.button:focus-visible {
  outline: 3px solid #e09a28;
  outline-offset: 3px;
}

h1 {
  text-shadow: 1px 2px 3px rgba(0, 0, 0, 0.15);
}
<section class="card" aria-label="My goals carousel">
  <h2>My Goals</h2>
  <p id="carouselText" aria-live="polite">Loading...</p>
  <p id="carouselCount"></p>
  <button type="button" class="button" id="previousSlide">Previous</button>
  <button type="button" class="button" id="nextSlide">Next</button>
</section>
const slides = [
  'Learn to build websites',
  'Develop teamwork skills',
  'Prepare for my future career'
];
let slideIndex = 0;
const slideText = document.querySelector('#carouselText');
const slideCount = document.querySelector('#carouselCount');
const previous = document.querySelector('#previousSlide');
const next = document.querySelector('#nextSlide');
if (slideText && slideCount && previous && next) {
  function showSlide() {
    slideText.textContent = slides[slideIndex];
    slideCount.textContent = `Slide ${slideIndex + 1} of ${slides.length}`;
  }
  previous.addEventListener('click', () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide();
  });
  next.addEventListener('click', () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide();
  });
  showSlide();
}



