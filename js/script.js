document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);

  const creatorScreen = document.getElementById("creator-screen");
  const recipientScreen = document.getElementById("recipient-screen");

  // ==========================================
  // 1. RECIPIENT MODE (URL has date & location)
  // ==========================================
  if (params.has("date") && params.has("loc")) {
    creatorScreen.style.display = "none";
    recipientScreen.style.display = "block";

    // Populate invite details from URL
    document.getElementById("out-name").textContent = params.get("to") || "Beautiful";
    document.getElementById("out-date").textContent = params.get("date");
    document.getElementById("out-time").textContent = params.get("time") || "TBD";
    document.getElementById("out-loc").textContent = params.get("loc");
    document.getElementById("out-msg").textContent = params.get("msg") || "Can't wait to see you!";

    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");

    // --- YES BUTTON CLICK ---
    yesBtn.addEventListener("click", () => {
      document.getElementById("ask-step").style.display = "none";
      document.getElementById("yes-step").style.display = "block";
    });

    // --- RUNAWAY NO BUTTON ---
    const funnyTexts = [
      "Are you sure? 🥺",
      "Think again! 🙈",
      "Wrong button! 😅",
      "Nice try 😉",
      "You meant YES ❤️",
      "Too slow! 🏃💨",
      "Still no?! 😭"
    ];
    let dodgeCount = 0;

    function moveNoButton(event) {
      if (event) event.preventDefault();

      noBtn.style.position = "fixed";

      const padding = 20;
      const maxX = window.innerWidth - noBtn.offsetWidth - padding;
      const maxY = window.innerHeight - noBtn.offsetHeight - padding;

      const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
      const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

      noBtn.style.left = `${randomX}px`;
      noBtn.style.top = `${randomY}px`;

      noBtn.textContent = funnyTexts[dodgeCount % funnyTexts.length];
      dodgeCount++;

      // Grow YES button slightly
      const currentScale = 1 + Math.min(dodgeCount * 0.08, 0.6);
      yesBtn.style.transform = `scale(${currentScale})`;
    }

    noBtn.addEventListener("mouseover", moveNoButton);
    noBtn.addEventListener("touchstart", moveNoButton, { passive: false });

  // ==========================================
  // 2. CREATOR MODE (No URL parameters)
  // ==========================================
  } else {
    creatorScreen.style.display = "block";

    const createForm = document.getElementById("create-form");
    createForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const newParams = new URLSearchParams({
        to: document.getElementById("in-name").value.trim(),
        date: document.getElementById("in-date").value,
        time: document.getElementById("in-time").value,
        loc: document.getElementById("in-loc").value.trim(),
        msg: document.getElementById("in-msg").value.trim(),
      });

      const baseUrl = window.location.origin + window.location.pathname;
      const fullLink = `${baseUrl}?${newParams.toString()}`;

      const urlInput = document.getElementById("generated-url");
      urlInput.value = fullLink;
      document.getElementById("share-box").style.display = "block";

      navigator.clipboard.writeText(fullLink);

      const waText = `Hey! I made something for you 👀❤️ ${fullLink}`;
      document.getElementById("whatsapp-share").href = 
        `https://wa.me/?text=${encodeURIComponent(waText)}`;
    });

    document.getElementById("copy-btn").addEventListener("click", () => {
      const urlInput = document.getElementById("generated-url");
      urlInput.select();
      navigator.clipboard.writeText(urlInput.value);
      alert("Link copied to clipboard!");
    });
  }
});