(function () {
  const envelope = document.getElementById("openEnvelope");
  const envelope3d = document.getElementById("envelope3d");
  const hint = document.getElementById("envelopeHint");
  const envelopeStage = document.querySelector(".envelope-stage");
  const successOverlay = document.getElementById("successOverlay");
  const successClose = document.getElementById("successClose");
  const readAgainBtn = document.getElementById("readAgainBtn");
  const backFace = document.querySelector(".envelope-3d__face--back");
  const cardPs = document.getElementById("cardPs");

  let opened = false;
  let playingClose = false;

  const CLOSE_TUCK_MS = 780;
  const FLIP_DELAY_MS = 120;
  const HINT_DEFAULT = "Tap the envelope to open your note";

  function showSuccess() {
    successOverlay.classList.remove("success-overlay--hidden");
    successOverlay.setAttribute("aria-hidden", "false");
  }

  function hideSuccess() {
    successOverlay.classList.add("success-overlay--hidden");
    successOverlay.setAttribute("aria-hidden", "true");
  }

  function setBackFaceHidden(isHidden) {
    if (backFace) {
      backFace.setAttribute("aria-hidden", isHidden ? "true" : "false");
    }
  }

  function playCloseSequence() {
    if (playingClose) return;
    playingClose = true;
    hideSuccess();
    if (cardPs) cardPs.classList.add("card__note--hidden");

    envelope.classList.add("envelope--closing");
    envelope.classList.remove("envelope--done");
    envelope.classList.remove("envelope--open");

    window.setTimeout(function () {
      envelope.classList.remove("envelope--closing");
      if (envelope3d) envelope3d.classList.add("envelope-3d--show-back");
      if (envelopeStage) envelopeStage.classList.add("envelope-stage--after-close");
      setBackFaceHidden(false);
      playingClose = false;
    }, CLOSE_TUCK_MS + FLIP_DELAY_MS);
  }

  function resetToFront() {
    if (!envelope3d || !envelope3d.classList.contains("envelope-3d--show-back")) return;
    envelope3d.classList.remove("envelope-3d--show-back");
    if (envelopeStage) envelopeStage.classList.remove("envelope-stage--after-close");
    setBackFaceHidden(true);
    opened = false;
    envelope.classList.remove("envelope--open", "envelope--done", "envelope--closing");
    envelope.setAttribute("aria-label", "Open Tita’s Mother’s Day card");
    if (hint) hint.textContent = HINT_DEFAULT;
  }

  envelope.addEventListener("click", function () {
    if (opened) return;
    opened = true;
    envelope.classList.add("envelope--open");
    envelope.setAttribute("aria-label", "Card opened");
    if (hint) hint.textContent = "";

    window.setTimeout(function () {
      envelope.classList.add("envelope--done");
      showSuccess();
    }, 720);
  });

  if (readAgainBtn) {
    readAgainBtn.addEventListener("click", function () {
      resetToFront();
    });
  }

  successClose.addEventListener("click", playCloseSequence);

  successOverlay.addEventListener("click", function (e) {
    if (e.target === successOverlay) playCloseSequence();
  });
})();
