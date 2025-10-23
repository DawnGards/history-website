// scripts.js

document.addEventListener("DOMContentLoaded", () => {
  /* ===== 1. Підсвічування активної сторінки в навігації ===== */
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      link.style.textDecoration = "underline";
      link.style.fontWeight = "bold";
      link.style.color = "#ffffff";
    }
  });

  /* ===== 2. Кнопка "Назад до верху" ===== */
  // Додаємо кнопку у HTML перед </body>
  const backToTopButton = document.createElement("button");
  backToTopButton.id = "backToTop";
  backToTopButton.title = "Повернутися вгору";
  backToTopButton.textContent = "↑";
  document.body.appendChild(backToTopButton);

  // Стилі кнопки
  backToTopButton.style.position = "fixed";
  backToTopButton.style.bottom = "40px";
  backToTopButton.style.right = "40px";
  backToTopButton.style.display = "none";
  backToTopButton.style.backgroundColor = "#1a237e";
  backToTopButton.style.color = "white";
  backToTopButton.style.border = "none";
  backToTopButton.style.padding = "10px 15px";
  backToTopButton.style.borderRadius = "5px";
  backToTopButton.style.cursor = "pointer";
  backToTopButton.style.fontSize = "18px";
  backToTopButton.style.zIndex = "1000";

  backToTopButton.addEventListener("mouseenter", () => {
    backToTopButton.style.backgroundColor = "#303f9f";
  });
  backToTopButton.addEventListener("mouseleave", () => {
    backToTopButton.style.backgroundColor = "#1a237e";
  });

  // Показ/приховування кнопки при прокрутці
  window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      backToTopButton.style.display = "block";
    } else {
      backToTopButton.style.display = "none";
    }
  });

  // Плавний скролл вгору
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  });

  /* ===== 3. Підписи на зображеннях у .image-row ===== */
  const images = document.querySelectorAll(".image-row img");
  images.forEach(img => {
    const altText = img.alt;
    const caption = document.createElement("span");
    caption.textContent = altText;
    caption.style.position = "absolute";
    caption.style.background = "rgba(0,0,0,0.7)";
    caption.style.color = "white";
    caption.style.padding = "5px 10px";
    caption.style.borderRadius = "5px";
    caption.style.display = "none";
    caption.style.fontSize = "14px";
    caption.style.top = "10px";
    caption.style.left = "10px";
    caption.style.zIndex = "10";

    // Обгортка зображення повинна бути position: relative
    img.parentElement.style.position = "relative";
    img.parentElement.appendChild(caption);

    img.addEventListener("mouseenter", () => { caption.style.display = "block"; });
    img.addEventListener("mouseleave", () => { caption.style.display = "none"; });
  });

});