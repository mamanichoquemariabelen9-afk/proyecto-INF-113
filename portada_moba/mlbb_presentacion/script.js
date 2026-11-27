// Interacciones de la presentación y sonido original generado en el navegador.
document.addEventListener("DOMContentLoaded", () => {
  const soundButton = document.getElementById("soundToggle");
  const soundNote = document.getElementById("soundNote");
  let audioContext = null;
  let soundEnabled = false;
  let ambientOscillators = [];

  function showNote(message) {
    soundNote.textContent = message;
    soundNote.classList.add("show");
    window.setTimeout(() => soundNote.classList.remove("show"), 2300);
  }

  // Pequeño destello sonoro original; no utiliza audio extraído del videojuego.
  function playChime() {
    if (!soundEnabled) return;
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    [660, 880, 1100].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.08);
      gain.gain.setValueAtTime(0.0001, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.045, now + index * 0.08 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.42);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.08);
      oscillator.stop(now + index * 0.08 + 0.45);
    });
  }

  function startAmbient() {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume();
    const master = audioContext.createGain();
    master.gain.value = 0.018;
    master.connect(audioContext.destination);
    [110, 164.81].forEach((frequency) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = 0.35;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      ambientOscillators.push({ oscillator, master });
    });
  }

  function stopAmbient() {
    ambientOscillators.forEach(({ oscillator, master }) => {
      try { oscillator.stop(); master.disconnect(); } catch (error) {}
    });
    ambientOscillators = [];
  }

  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundButton.classList.toggle("is-on", soundEnabled);
    soundButton.setAttribute("aria-pressed", String(soundEnabled));
    soundButton.innerHTML = soundEnabled
      ? '<i class="bi bi-volume-up-fill"></i><span>SONIDO ON</span>'
      : '<i class="bi bi-volume-mute-fill"></i><span>SONIDO</span>';

    if (soundEnabled) {
      startAmbient();
      playChime();
      showNote("Sonido ambiental original activado");
    } else {
      stopAmbient();
      showNote("Sonido desactivado");
    }
  });

  // Un breve sonido de interfaz al cambiar de diapositiva, solo si se activó el audio.
  const carousel = document.getElementById("heroCarousel");
  carousel.addEventListener("slid.bs.carousel", playChime);

  // Cierra el menú móvil después de seleccionar una sección.
  document.querySelectorAll("#menuPrincipal .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("menuPrincipal");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});