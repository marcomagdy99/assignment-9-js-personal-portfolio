var mode = document.getElementById("theme-toggle-button");

mode.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");
});

var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");

settingsToggle.addEventListener("click", function () {
  var isClosed = settingsSidebar.classList.contains("translate-x-full");

  if (isClosed) {
    settingsSidebar.classList.remove("translate-x-full");
  } else {
    settingsSidebar.classList.add("translate-x-full");
  }
});

closeSettingsBtn.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
});

var btnColorButtons = document.querySelectorAll(".btn-color");
for (var i = 0; i < btnColorButtons.length; i++) {
  btnColorButtons[i].addEventListener("click", function (e) {
    var btnStyle = getComputedStyle(e.target);
    var btnBg = btnStyle.backgroundColor;
    document.documentElement.style.setProperty("--color-primary", btnBg);
    document.documentElement.style.setProperty("--color-secondary", btnBg);
    document.documentElement.style.setProperty("--color-accent", btnBg);
  });
}

var btnFontButtons = document.querySelectorAll(".font-option");
for (var i = 0; i < btnFontButtons.length; i++) {
  btnFontButtons[i].addEventListener("click", function (e) {
    var btnStyleFont = getComputedStyle(e.currentTarget.querySelector("span"));
    var btnFont = btnStyleFont.fontFamily;
    document.documentElement.style.setProperty(
      "--default-font-family",
      btnFont,
    );
    document.body.style.fontFamily = btnFont;
  });
}

var navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  for (var i = 0; i < navLinks.length; i++) {
    var link = navLinks[i];
    var section = document.querySelector(link.getAttribute("href"));

    if (section) {
      var sectionTop = section.offsetTop - 150;
      var sectionBottom = sectionTop + section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  }
});

var filterBtns = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function (e) {
    var filter = e.target.getAttribute("data-filter");

    for (var j = 0; j < items.length; j++) {
      var category = items[j].getAttribute("data-category");

      if (filter === "all" || category === filter) {
        items[j].style.display = "block";
      } else {
        items[j].style.display = "none";
      }
    }
  });
}

var carousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");

var index = 0;

nextBtn.addEventListener("click", function () {
  index++;
  if (index > 3) index = 0;
  carousel.style.transform = "translateX(" + index * 33.33 + "%)";
});

prevBtn.addEventListener("click", function () {
  index--;
  if (index < 0) index = 3;
  carousel.style.transform = "translateX(" + index * 33.33 + "%)";
});

var scrollBtn = document.getElementById("scroll-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
  }
});
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
