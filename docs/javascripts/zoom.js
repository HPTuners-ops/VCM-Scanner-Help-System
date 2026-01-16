document.addEventListener("DOMContentLoaded", () => {
  const zoom = mediumZoom('article img', {
    background: 'rgba(0,0,0,0.85)',
    margin: 24,
    scrollOffset: 0
  });

  // Add double-click zoom
  document.querySelectorAll("article img").forEach(img => {
    img.style.cursor = "zoom-in";
    img.title = "Double-click to zoom";

    img.addEventListener("dblclick", (e) => {
      e.preventDefault();
      zoom.open(img);
    });
  });
});