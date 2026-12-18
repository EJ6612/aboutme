// Contact page: show a random photo of me on each visit.
// Runs right after <img id="elijah-random"> in contact/index.html.
// Paths are relative to /contact/. To add a photo, put it in
// contact/images/elijah/ and add its path here.
(() => {
  const photos = [
    "images/elijah/2024-film.jpg",
    "images/elijah/2024-professional.jpg",
    "images/elijah/2024-plane.jpg",
  ];

  const img = document.getElementById("elijah-random");
  if (!img) return;

  img.src = photos[Math.floor(Math.random() * photos.length)];
})();
