const motionPreference = matchMedia("(prefers-reduced-motion: no-preference)");
const marquees = Array.from(document.querySelectorAll(".marquee-track"), track => {
  const original = track.firstElementChild;
  for (let i = 0; i < 2; i += 1) {
    const copy = original.cloneNode(true);
    copy.classList.add("marquee-copy");
    copy.setAttribute("aria-hidden", "true");
    track.append(copy);
  }
  track.classList.add("is-animated");
  return { track, tiles: [...track.children], phase: 0, speed: 0 };
});

let animationFrame = 0;
let previousTimestamp;

function readMarqueeSpeed() {
  for (const marquee of marquees) {
    const style = getComputedStyle(marquee.track);
    const cssDuration = Number.parseFloat(style.getPropertyValue("--marquee-duration"));
    const durationSeconds = Number.isFinite(cssDuration) && cssDuration > 0 ? cssDuration : 24;
    const direction = style.getPropertyValue("--marquee-direction").trim() === "reverse" ? 1 : -1;
    marquee.speed = direction / (durationSeconds * 1000);
  }
}

function positionMarquee({ tiles, phase }) {
  // All copies share one phase and wrap between two offscreen positions.
  const leftEdge = -1.75;
  const cycle = tiles.length;
  tiles.forEach((tile, index) => {
    const offset = (phase + index - leftEdge + cycle) % cycle + leftEdge;
    tile.style.transform = `translate3d(${offset * 100}%, 0, 0)`;
  });
}

function animateMarquees(timestamp) {
  const elapsed = timestamp - (previousTimestamp ?? timestamp);
  previousTimestamp = timestamp;
  for (const marquee of marquees) {
    marquee.phase = (marquee.phase + elapsed * marquee.speed) % marquee.tiles.length;
    positionMarquee(marquee);
  }
  animationFrame = requestAnimationFrame(animateMarquees);
}

function pauseMarquees() {
  cancelAnimationFrame(animationFrame);
  previousTimestamp = undefined;
}

function updateMarqueePlayback() {
  pauseMarquees();

  if (!motionPreference.matches) {
    for (const marquee of marquees) {
      marquee.phase = 0;
      for (const tile of marquee.tiles) tile.style.removeProperty("transform");
    }
    return;
  }

  readMarqueeSpeed();
  for (const marquee of marquees) positionMarquee(marquee);
  if (!document.hidden) animationFrame = requestAnimationFrame(animateMarquees);
}

window.addEventListener("resize", readMarqueeSpeed);
window.addEventListener("pageshow", updateMarqueePlayback);
window.addEventListener("pagehide", pauseMarquees);
document.addEventListener("visibilitychange", updateMarqueePlayback);
motionPreference.addEventListener("change", updateMarqueePlayback);
updateMarqueePlayback();
