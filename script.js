// Sprint 3 – Core search behaviors

// Grab elements
const searchForm = document.querySelector("form"); // find 'form'/'input' inside search-box
const searchInput = document.querySelector("form input[type='text']");
const buttons = document.querySelectorAll(".actions button");

// Autofocus on load
window.addEventListener("DOMContentLoaded", () => {
  searchInput.focus();
});
 
// Handle form submit (Enter key or "Google Search" button)
searchForm.addEventListener("submit", (e) => {
  e.preventDefault(); // stop default and normal reloading, this is the normal form behaviour
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  }
});

// Handle "I’m Feeling Lucky" button
buttons[1].addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) {
    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=I`;
  }
});
