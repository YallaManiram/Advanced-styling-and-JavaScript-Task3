document.addEventListener("DOMContentLoaded", () => {
  // ===== IMAGE CAROUSEL =====
  const carouselImg = document.getElementById("carouselImg");
  const images = [
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
  ];
  let index = 0;

  document.getElementById("next").addEventListener("click", () => {
    index = (index + 1) % images.length;
    carouselImg.src = images[index];
  });

  document.getElementById("prev").addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    carouselImg.src = images[index];
  });

  // ===== FETCH JOKE API =====
  const jokeBtn = document.getElementById("jokeBtn");
  const jokeEl = document.getElementById("joke");

  jokeBtn.addEventListener("click", async () => {
    jokeEl.textContent = "Loading...";
    try {
      const res = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
      const data = await res.json();
      jokeEl.textContent = data.joke || "No joke found!";
    } catch (error) {
      jokeEl.textContent = "⚠ Failed to load joke.";
    }
  });
});