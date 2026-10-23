
const loader = document.getElementById("loader");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progressBar");
const loaderStatus = document.getElementById("loaderStatus");
const website = document.getElementById("website");

const duration = 2200;
const startTime = performance.now();

const statuses = [
  { limit: 0, text: "INITIALIZING" },
  { limit: 30, text: "LOADING ASSETS" },
  { limit: 65, text: "PREPARING EXPERIENCE" },
  { limit: 90, text: "ALMOST THERE" }
];

function animateLoader(currentTime) {
  const elapsed = currentTime - startTime;
  const percentage = Math.min(elapsed / duration, 1);

  const eased = 1 - Math.pow(1 - percentage, 3);
  const value = Math.round(eased * 100);

  progress.textContent = value;
  progressBar.style.width = value + "%";

  const currentStatus = [...statuses]
    .reverse()
    .find(item => value >= item.limit);

  if (currentStatus) {
    loaderStatus.textContent = currentStatus.text;
  }

  if (percentage < 1) {
    requestAnimationFrame(animateLoader);
  } else {
    loaderStatus.textContent = "WELCOME";

    setTimeout(() => {
      // Reveal the portfolio behind the loader.
      website.classList.add("ready");

      // Start the loader exit animation.
      loader.classList.add("done");
      document.body.classList.remove("loading");

      // Animate the hero content.
      const hero = document.querySelector(".hero");
      if (hero) {
        hero.classList.add("hero-visible");
      }
    }, 300);
  }
}

requestAnimationFrame(animateLoader);


// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// Reveal sections on scroll
const revealSections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealSections.forEach(section => {
    revealObserver.observe(section);
  });


  // Highlight active navigation link
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  document.querySelectorAll("main section[id]").forEach(section => {
    sectionObserver.observe(section);
  });

} else {
  revealSections.forEach(section => {
    section.classList.add("visible");
  });
}
