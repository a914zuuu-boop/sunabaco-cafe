const button = document.querySelector(".btn");

button.addEventListener("click", function () {
  console.log("メニューボタンがクリックされました");
});

const sections = document.querySelectorAll(".section");

function showSections() {
  sections.forEach(function (section) {
    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showSections);
showSections();