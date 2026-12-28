// JavaScript Document
function openLightbox(element) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");

  
  const img = element.querySelector("img");

  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
  caption.textContent = img.alt; 
}

function closeLightbox(event) {
  const lightbox = document.getElementById("lightbox");
  
  
  if (event.target === lightbox || event.target.classList.contains("close-btn")) {
    lightbox.style.display = "none";
  }
}