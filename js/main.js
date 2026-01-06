const templateCircle = document.body.querySelector("#template-circle");
const templateSuccessLabel = document.body.querySelector(".success-label");
const templateFailLabel = document.body.querySelector(".fail-label");
const volumeBar = document.body.querySelector("#volume-bar");
const volumeLabel = document.body.querySelector("#volume-label");

let volume = 0;
let circleCount = 0;

const updateVolume = (amount) => {
  volume = Math.max(Math.min(volume + amount, 100), 0);

  volumeBar.value = volume;
  volumeLabel.textContent = `Volume: ${volume}%`;
};

const createCircle = () => {
  const newCircle = templateCircle.cloneNode(true);
  document.body.appendChild(newCircle);

  newCircle.classList.add("invalid");
  newCircle.style.top = `${randomRange(20, 80)}%`;
  newCircle.style.left = `${randomRange(20, 80)}%`;

  circleCount += 1;
  newCircle.id = circleCount;

  setTimeout(removeCircle, 3100, circleCount, false);
  setTimeout(() => {
    newCircle.classList.remove("invalid");
  }, 2700);
};

const removeCircle = async (id, valid = true) => {
  const circle = document.body.querySelector(`[id="${id}"]`);

  if (!circle) return;

  circle.style.pointerEvents = "none";
  const approachCircle = circle.querySelector(".approach-circle");

  if (approachCircle) {
    let indicatorLabel;

    if (circle.classList.contains("invalid") || !valid) {
      updateVolume(-1);

      indicatorLabel = templateFailLabel.cloneNode(true);
    } else {
      updateVolume(1);

      indicatorLabel = templateSuccessLabel.cloneNode(true);
    }

    indicatorLabel.removeAttribute("id");

    document.body.appendChild(indicatorLabel);
    indicatorLabel.style.top = circle.style.top;
    indicatorLabel.style.left = circle.style.left;

    setTimeout(() => indicatorLabel.remove(), 1000);
  }

  approachCircle?.remove();
  circle.style.opacity = 0;

  await wait(250);

  circle.remove();
};

const handleCircleClick = async (evt) => {
  const circle = evt.target.parentElement;

  removeCircle(circle.id);
};

const handleThemeChange = async (light) => {
  if (light) {
    document.body.classList.replace("dark", "light");
  } else {
    document.body.classList.replace("light", "dark");
  }
};

setInterval(createCircle, 750);
