document.addEventListener("DOMContentLoaded", () => {
  const bodies = document.querySelectorAll(".planet, .sun");
  const infoBox = document.getElementById("info-box");
  const planetName = document.getElementById("planet-name");
  const planetFact = document.getElementById("planet-fact");
  const closeBtn = document.getElementById("info-box-close");

  const planetData = {
    sun: {
      name: "The Sun",
      fact: "More than a million Earths could fit inside the Sun and it holds over 99% of all the mass in our solar system!"
    },
    mercury: {
      name: "Mercury",
      fact: "Mercury is the closest planet to the Sun and also the smallest planet in our solar system."
    },
    venus: {
      name: "Venus",
      fact: "Venus is the hottest planet because its thick atmosphere traps heat very effectively."
    },
    earth: {
      name: "Earth",
      fact: "Earth is the only known planet to support life and has one natural moon."
    },
    mars: {
      name: "Mars",
      fact: "Mars is called the Red Planet because of the iron oxide, or rust, on its surface."
    },
    jupiter: {
      name: "Jupiter",
      fact: "Jupiter is the largest planet in the solar system and has a giant storm called the Great Red Spot."
    },
    saturn: {
      name: "Saturn",
      fact: "Saturn is famous for its beautiful ring system made mostly of ice and rock."
    },
    uranus: {
      name: "Uranus",
      fact: "Uranus rotates on its side, which makes it very unusual compared to most other planets."
    },
    neptune: {
      name: "Neptune",
      fact: "Neptune is a very windy planet and is the farthest major planet from the Sun."
    }
  };

  function showInfo(event) {
    event.stopPropagation();
    const id = event.currentTarget.dataset.planet;
    const data = planetData[id];

    if (data) {
      planetName.textContent = data.name;
      planetFact.textContent = data.fact;
      infoBox.classList.remove("hidden");
    }
  }

  function hideInfo() {
    infoBox.classList.add("hidden");
  }

  bodies.forEach((body) => {
    body.addEventListener("click", showInfo);
    body.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showInfo(e);
      }
    });
  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    hideInfo();
  });

  infoBox.addEventListener("click", (e) => e.stopPropagation());

  document.addEventListener("click", hideInfo);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !infoBox.classList.contains("hidden")) {
      hideInfo();
    }
  });
});