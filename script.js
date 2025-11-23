// script.js

const rippleButton = document.getElementById("ripple-trigger");
const ambientToggle = document.getElementById("ambient-toggle");
const flowSlider = document.getElementById("flow-intensity");
const flowReadout = document.getElementById("flow-readout");
const flowMood = document.getElementById("flow-mood");
const deviceShell = document.querySelector(".device-shell");
const auroraDeck = document.querySelector(".aurora-deck");
const body = document.body;
const root = document.documentElement;

if (rippleButton && deviceShell) {
  const triggerRipple = () => {
    deviceShell.classList.remove("ripple");
    void deviceShell.offsetWidth; // restart animation
    deviceShell.classList.add("ripple");
    setTimeout(() => deviceShell.classList.remove("ripple"), 1400);
  };

  rippleButton.addEventListener("click", triggerRipple);
}

if (ambientToggle) {
  ambientToggle.addEventListener("click", () => {
    const duskEnabled = body.classList.toggle("dusk");
    ambientToggle.textContent = duskEnabled ? "Toggle dawn" : "Toggle dusk";
  });
}

if (flowSlider && flowReadout && flowMood) {
  const updateFlow = () => {
    const value = Number(flowSlider.value);
    const normalizedSpeed = Math.max(0.45, value / 70);
    const blurPx = 25 + (value - 20) * 0.25;
    const waveIntensity = Math.min(1, Math.max(0.45, value / 110));

    root.style.setProperty("--flow-speed", normalizedSpeed.toFixed(2));
    root.style.setProperty("--flow-blur", `${blurPx.toFixed(1)}px`);
    root.style.setProperty("--wave-intensity", waveIntensity.toFixed(2));

    let mood = "calm";
    if (value >= 90) mood = "vivid";
    else if (value >= 55) mood = "fluid";

    flowReadout.textContent = `${value}%`;
    flowMood.textContent = mood;
  };

  flowSlider.addEventListener("input", updateFlow);
  updateFlow();
}

if (auroraDeck) {
  const updateTilt = (event) => {
    const rect = auroraDeck.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const tiltX = ((x - 0.5) * 2).toFixed(2);
    const tiltY = ((y - 0.5) * 2).toFixed(2);

    root.style.setProperty("--tilt-x", tiltX);
    root.style.setProperty("--tilt-y", tiltY);
  };

  const resetTilt = () => {
    root.style.setProperty("--tilt-x", "0");
    root.style.setProperty("--tilt-y", "0");
  };

  auroraDeck.addEventListener("pointermove", updateTilt);
  auroraDeck.addEventListener("pointerleave", resetTilt);
}
