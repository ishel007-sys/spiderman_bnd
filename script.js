const screens = [...document.querySelectorAll(".screen")];

    const state = {
      date: "",
      dateISO: "",
      cinema: "",
      name: "",
      time: "",
      transport: "",
      snacks: [],
      message: "",
      selfiePact: false,
      popcornPact: false,
      favoriteHero: "",
      seat: "",
      budget: 250,
      rules: []
    };

    let soundsEnabled = true;
    let musicPlaying = false;
    let declineAttempts = 0;
    let logoClicks = 0;
    let countdownTimer = null;

    const loadingScreen = document.getElementById("loadingScreen");
    const loadingProgress = document.getElementById("loadingProgress");
    const loadingText = document.getElementById("loadingText");
    const backgroundMusic = document.getElementById("backgroundMusic");
    const clickSound = document.getElementById("clickSound");
    const successSound = document.getElementById("successSound");
    const musicBtn = document.getElementById("musicBtn");
    const soundBtn = document.getElementById("soundBtn");
    const customCursor = document.getElementById("customCursor");

    const loadingMessages = [
      "Initializing web network...",
      "Scanning multiverse...",
      "Locating movie buddy...",
      "Preparing mission files...",
      "Transmission ready."
    ];

    document
.getElementById("continueMissionBtn")
.addEventListener("click",()=>{

    showScreen("briefScreen");

});

    function runLoadingScreen() {
      let progress = 0;
      let messageIndex = 0;

      const timer = setInterval(() => {
        progress += Math.floor(Math.random() * 11) + 5;

        if (progress > 100) {
          progress = 100;
        }

        loadingProgress.style.width = progress + "%";

        const nextIndex = Math.min(
          loadingMessages.length - 1,
          Math.floor(progress / 22)
        );

        if (nextIndex !== messageIndex) {
          messageIndex = nextIndex;
          loadingText.textContent = loadingMessages[messageIndex];
        }

        if (progress >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            loadingScreen.classList.add("hide");
            document.body.classList.remove("locked");
            startTyping();
          }, 500);
        }
      }, 150);
    }

    let trailerDecryptionStarted = false;

function startTrailerDecryption() {
  if (trailerDecryptionStarted) return;

  trailerDecryptionStarted = true;

  const progressBar =
    document.getElementById("decryptProgress");

  const percentText =
    document.getElementById("decryptPercent");

  const playButton =
    document.getElementById("playTrailerBtn");

  let progress = 0;

  const timer = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 4;

    if (progress >= 100) {
      progress = 100;
    }

    progressBar.style.width = progress + "%";
    percentText.textContent = progress + "%";

    if (progress === 100) {
      clearInterval(timer);

      playButton.disabled = false;
      playButton.textContent = "▶ Play Classified Footage";

      showToast(
        "Access Granted",
        "Classified footage successfully decrypted."
      );
    }
  }, 180);
}


document
  .getElementById("playTrailerBtn")
  .addEventListener("click", () => {
    document
      .getElementById("trailerAccessPanel")
      .classList.add("hidden");

    document
      .getElementById("trailerPlayerPanel")
      .classList.remove("hidden");

    backgroundMusic.pause();
    musicPlaying = false;
    musicBtn.textContent = "🎵 Music";
  });


document
  .getElementById("continueMissionBtn")
  .addEventListener("click", async () => {
    const trailer =
      document.getElementById("movieTrailer");

    trailer.src = trailer.src;

    try {
      backgroundMusic.volume = 0.35;
      await backgroundMusic.play();

      musicPlaying = true;
      musicBtn.textContent = "🔇 Stop Music";
    } catch (error) {
      console.warn("Music could not resume:", error);
    }

    showScreen("briefScreen");
  });

    function createParticles() {
      for (let i = 0; i < 18; i++) {
        const particle = document.createElement("span");
        particle.className = "floating-particle";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.animationDuration = 8 + Math.random() * 10 + "s";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.opacity = 0.2 + Math.random() * 0.5;
        document.body.appendChild(particle);
      }
    }

    function showScreen(id) {
      screens.forEach(screen => screen.classList.remove("active"));
      document.getElementById(id).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

  function playClick() {

    if (!soundsEnabled) return;

    clickSound.pause();
    clickSound.currentTime = 0;
    clickSound.volume = 0.7;

    clickSound.play().catch(error=>{
        console.log("Click sound error:",error);
    });
  }

    function showToast(title, text) {
      const toast = document.getElementById("achievementToast");

      document.getElementById("toastTitle").textContent = title;
      document.getElementById("toastText").textContent = text;

      toast.classList.add("show");

      setTimeout(() => {
        toast.classList.remove("show");
      }, 2600);
    }

    function typeText(element, text, speed = 32) {
      element.textContent = "";
      let index = 0;

      const timer = setInterval(() => {
        element.textContent += text[index] || "";
        index++;

        if (index >= text.length) {
          clearInterval(timer);
          element.classList.remove("typing-cursor");
        }
      }, speed);
    }

    function startTyping() {
      const introText =
        "Transmission connected. Hello, Agent. The Spider Society has selected you for a highly classified movie mission. Your attendance is strongly recommended.";

      const typingElement = document.getElementById("introTyping");
      typeText(typingElement, introText, 26);
    }

    function createConfetti() {
      const colors = ["#ef233c", "#ffd166", "#45d483", "#1f6ec9", "#ffffff"];

      for (let i = 0; i < 90; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = 2.8 + Math.random() * 2.7 + "s";
        piece.style.animationDelay = Math.random() * 0.8 + "s";
        piece.style.transform = "rotate(" + Math.random() * 360 + "deg)";
        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6500);
      }
    }

    function generateFakeQr() {
      const qr = document.getElementById("fakeQr");
      qr.innerHTML = "";

      for (let i = 0; i < 49; i++) {
        const cell = document.createElement("span");
        const visible = Math.random() > 0.42;

        if (!visible) {
          cell.style.background = "white";
        }

        qr.appendChild(cell);
      }
    }

    function formatCustomDate(value) {
      const date = new Date(value + "T12:00:00");

      return date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
      });
    }

    function updateCountdown() {
      if (!state.dateISO) {
        document.getElementById("daysValue").textContent = "--";
        document.getElementById("hoursValue").textContent = "--";
        document.getElementById("minutesValue").textContent = "--";
        document.getElementById("secondsValue").textContent = "--";
        return;
      }

      const target = new Date(state.dateISO + "T18:00:00");
      const now = new Date();
      const distance = target - now;

      if (distance <= 0) {
        document.getElementById("daysValue").textContent = "0";
        document.getElementById("hoursValue").textContent = "0";
        document.getElementById("minutesValue").textContent = "0";
        document.getElementById("secondsValue").textContent = "0";
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      document.getElementById("daysValue").textContent = days;
      document.getElementById("hoursValue").textContent = hours;
      document.getElementById("minutesValue").textContent = minutes;
      document.getElementById("secondsValue").textContent = seconds;
    }

    function startCountdown() {
      clearInterval(countdownTimer);
      updateCountdown();
      countdownTimer = setInterval(updateCountdown, 1000);
    }

    function buildMissionSummary() {
      const pacts = [];

      if (state.selfiePact) {
        pacts.push("Selfie pact accepted");
      }

      if (state.popcornPact) {
        pacts.push("Popcorn pact accepted");
      }

      return [
        "🕷️ MISSION ACCEPTED",
        "",
        "Agent: " + state.name,
        "Partner: Richelle",
        "Mission: Watch Spider-Man: Brand New Day",
        "Date: " + state.date,
        "Cinema: " + state.cinema,
        "Time: " + state.time,
        "Transportation: " + state.transport,
        "Seat Preference: " + state.seat,
        "Snack Budget: ₱" + state.budget,
        "Snacks: " + (state.snacks.length ? state.snacks.join(", ") : "None"),
        "Favorite Spider-Hero: " + (state.favoriteHero || "Not selected"),
        pacts.length ? "Pacts: " + pacts.join(" + ") : "",
        state.rules.length ? "Movie Rules: " + state.rules.join(", ") : "",
        state.message ? "Message: " + state.message : "",
        "",
        "See you at the cinema! 🎬🍿"
      ]
        .filter(Boolean)
        .join("\\n");
    }

    musicBtn.addEventListener("click", async () => {
  try {
    if (!musicPlaying) {
      backgroundMusic.volume = 0.35;
      await backgroundMusic.play();

      musicPlaying = true;
      musicBtn.textContent = "🔇 Stop Music";
    } else {
      backgroundMusic.pause();

      musicPlaying = false;
      musicBtn.textContent = "🎵 Music";
    }
  } catch (error) {
    console.error("Music error:", error);
    musicBtn.textContent = "Music unavailable";
  }
});

    soundBtn.addEventListener("click", () => {
      soundsEnabled = !soundsEnabled;
      soundBtn.textContent = soundsEnabled ? "🔊 Sounds" : "🔇 Sounds Off";
    });

    document.querySelectorAll("button").forEach(button => {
      button.addEventListener("click", playClick);
    });

    document.addEventListener("mousemove", event => {
      customCursor.style.left = event.clientX + "px";
      customCursor.style.top = event.clientY + "px";
    });

    document.querySelectorAll("button, input, select, textarea, label").forEach(item => {
      item.addEventListener("mouseenter", () => customCursor.classList.add("active"));
      item.addEventListener("mouseleave", () => customCursor.classList.remove("active"));
    });

    document.getElementById("secretLogo").addEventListener("click", () => {
      logoClicks++;

      if (logoClicks === 5) {
        showToast("Achievement Unlocked", "Spider Sense Activated 🕷️");
      }
    });

    document
  .getElementById("openTransmissionBtn")
  .addEventListener("click", async () => {
    try {
      backgroundMusic.volume = 0.35;
      await backgroundMusic.play();

      musicPlaying = true;
      musicBtn.textContent = "🔇 Stop Music";
    } catch (error) {
      console.warn("Music could not start:", error);
    }

    showScreen("trailerScreen");
    startTrailerDecryption();
  });

    document.getElementById("acceptBtn").addEventListener("click", () => {
      showToast("Mission Accepted", "Welcome, future movie buddy.");
      showScreen("dateScreen");
    });

    document.getElementById("realDeclineBtn").addEventListener("click", () => {
      showScreen("declinedScreen");
    });

    document.getElementById("returnBtn").addEventListener("click", () => {
      showScreen("briefScreen");
    });

    const declineBtn = document.getElementById("declineBtn");
    const decisionZone = document.getElementById("decisionZone");
    const declineMessage = document.getElementById("declineMessage");
    const acceptBtn = document.getElementById("acceptBtn");

    const declineLines = [
      "Hmm... try again. 🕷️",
      "Are you sure? Think carefully.",
      "Spider-Man will be disappointed.",
      "Hindi puwede 'yan HAHAHA.",
      "The button is escaping!",
      "Last chance...",
      "Okay, the portal has removed that option."
    ];

    function moveDeclineButton() {
      declineAttempts++;

      declineMessage.textContent =
        declineLines[Math.min(declineAttempts - 1, declineLines.length - 1)];

      if (declineAttempts === 5) {
        showToast("Achievement Unlocked", "Professional Decliner");
      }

      if (declineAttempts >= 7) {
        declineBtn.style.display = "none";
        acceptBtn.style.transform = "scale(1.14)";
        acceptBtn.textContent = "Accept Mission — Final Answer";
        return;
      }

      declineBtn.classList.add("moving");

      const zoneRect = decisionZone.getBoundingClientRect();
      const btnRect = declineBtn.getBoundingClientRect();

      const maxX = Math.max(0, zoneRect.width - btnRect.width - 10);
      const maxY = Math.max(0, zoneRect.height - btnRect.height - 10);

      declineBtn.style.left = Math.floor(Math.random() * maxX) + "px";
      declineBtn.style.top = Math.floor(Math.random() * maxY) + "px";
      declineBtn.style.transform =
        "scale(" + Math.max(0.52, 1 - declineAttempts * 0.07) + ")";
    }

    declineBtn.addEventListener("mouseenter", moveDeclineButton);
    declineBtn.addEventListener("click", moveDeclineButton);
    declineBtn.addEventListener(
      "touchstart",
      event => {
        event.preventDefault();
        moveDeclineButton();
      },
      { passive: false }
    );

    const dateCards = [...document.querySelectorAll(".date-card")];
    const dateMessage = document.getElementById("dateMessage");
    const toCinemaBtn = document.getElementById("toCinemaBtn");
    const customDateInput = document.getElementById("customDateInput");

    dateCards.forEach(card => {
      card.addEventListener("click", () => {
        if (card.classList.contains("unavailable")) {
          dateMessage.textContent =
            "Mission conflict detected. Richelle is busy on this date.";
          return;
        }

        dateCards.forEach(item => item.classList.remove("selected"));
        card.classList.add("selected");

        state.date = card.dataset.date;

        const parsedDate = new Date(card.dataset.date);
        state.dateISO =
          parsedDate.getFullYear() +
          "-" +
          String(parsedDate.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(parsedDate.getDate()).padStart(2, "0");

        customDateInput.value = "";
        dateMessage.textContent =
          "Perfect! This date matches Richelle's schedule.";
        toCinemaBtn.disabled = false;
      });
    });

    customDateInput.addEventListener("change", () => {
      if (!customDateInput.value) return;

      dateCards.forEach(item => item.classList.remove("selected"));

      state.dateISO = customDateInput.value;
      state.date = formatCustomDate(customDateInput.value);

      dateMessage.textContent =
        "Suggested date saved. Richelle still needs to confirm this one.";
      toCinemaBtn.disabled = false;
    });

    toCinemaBtn.addEventListener("click", () => {
      showScreen("cinemaScreen");
    });

    const cinemaCards = [...document.querySelectorAll(".cinema-card")];
    const cinemaMessage = document.getElementById("cinemaMessage");
    const toDetailsBtn = document.getElementById("toDetailsBtn");

    cinemaCards.forEach(card => {
      card.addEventListener("click", () => {
        cinemaCards.forEach(item => item.classList.remove("selected"));
        card.classList.add("selected");

        state.cinema = card.dataset.cinema;

        cinemaMessage.textContent =
          state.cinema.includes("Director's Club")
            ? "Luxury Mode Activated. Fancy today, huh? ⭐"
            : state.cinema + " selected. Mission location locked.";

        toDetailsBtn.disabled = false;
      });
    });

    toDetailsBtn.addEventListener("click", () => {
      showScreen("detailsScreen");
    });

    document.querySelectorAll(".snack-checkbox").forEach(checkbox => {
      checkbox.addEventListener("change", () => {
        checkbox.closest(".snack-option").classList.toggle("active", checkbox.checked);
      });
    });

    document.querySelectorAll(".quiz-option").forEach(option => {
      option.addEventListener("click", () => {
        document.querySelectorAll(".quiz-option").forEach(item => {
          item.classList.remove("selected");
        });

        option.classList.add("selected");
        state.favoriteHero = option.dataset.hero;
      });
    });

    const budgetRange = document.getElementById("budgetRange");
    const budgetValue = document.getElementById("budgetValue");

    budgetRange.addEventListener("input", () => {
      budgetValue.textContent = "₱" + budgetRange.value;
      updateMeters();
    });

    function updateMeters() {
      const completed = [
        document.getElementById("nameInput").value.trim(),
        document.getElementById("timeSelect").value,
        document.getElementById("transportSelect").value,
        document.getElementById("seatSelect").value,
        state.favoriteHero,
        document.querySelectorAll(".snack-checkbox:checked").length
      ].filter(Boolean).length;

      const progress = Math.min(100, 40 + completed * 10);
      const compatibility = Math.min(
        100,
        68 +
          document.querySelectorAll(".snack-checkbox:checked").length * 4 +
          document.querySelectorAll(".rule-checkbox:checked").length * 3
      );
      const spiderSense = Math.min(100, 55 + completed * 7);

      document.getElementById("progressFill").style.width = progress + "%";
      document.getElementById("compatibilityFill").style.width = compatibility + "%";
      document.getElementById("spiderFill").style.width = spiderSense + "%";

      document.getElementById("progressText").textContent = progress + "%";
      document.getElementById("compatibilityText").textContent = compatibility + "%";
      document.getElementById("spiderText").textContent = spiderSense + "%";
    }

    document.querySelectorAll("#nameInput, #timeSelect, #transportSelect, #seatSelect, .snack-checkbox, .rule-checkbox")
      .forEach(control => {
        control.addEventListener("input", updateMeters);
        control.addEventListener("change", updateMeters);
      });

    updateMeters();

    document.getElementById("generateTicketBtn").addEventListener("click", () => {
      const name = document.getElementById("nameInput").value.trim();
      const time = document.getElementById("timeSelect").value;
      const transport = document.getElementById("transportSelect").value;
      const seat = document.getElementById("seatSelect").value;
      const budget = Number(document.getElementById("budgetRange").value);
      const message = document.getElementById("messageInput").value.trim();
      const snacks = [
        ...document.querySelectorAll(".snack-checkbox:checked")
      ].map(item => item.value);

      const detailsMessage = document.getElementById("detailsMessage");

      if (!name || !time || !transport || !seat) {
        detailsMessage.textContent =
          "Please enter your name, preferred time, transportation, and seat preference.";
        return;
      }

      state.name = name;
      state.time = time;
      state.transport = transport;
      state.seat = seat;
      state.budget = budget;
      state.rules = [...document.querySelectorAll(".rule-checkbox:checked")].map(item => item.value);
      state.message = message;
      state.snacks = snacks;
      state.selfiePact = document.getElementById("selfiePact").checked;
      state.popcornPact = document.getElementById("popcornPact").checked;

      document.getElementById("ticketName").textContent = state.name;
      document.getElementById("ticketDate").textContent = state.date;
      document.getElementById("ticketCinema").textContent = state.cinema;
      document.getElementById("ticketTime").textContent = state.time;
      document.getElementById("ticketTransport").textContent = state.transport;
      document.getElementById("ticketSeat").textContent = state.seat;
      document.getElementById("ticketBudget").textContent = "₱" + state.budget;
      document.getElementById("ticketSnacks").textContent =
        state.snacks.length ? state.snacks.join(", ") : "No snacks selected";
      document.getElementById("ticketHero").textContent =
        state.favoriteHero || "Not selected";

      document.getElementById("ticketMessage").textContent =
        state.message ||
        "Excellent choice. Not that you had much of one. 🕷️";

      document.getElementById("achievementAccept").classList.add("unlocked");

      if (state.snacks.length >= 2) {
        document.getElementById("achievementSnack").classList.add("unlocked");
      }

      if (state.selfiePact) {
        document.getElementById("achievementSelfie").classList.add("unlocked");
      }

      generateFakeQr();
      startCountdown();
      showScreen("ticketScreen");
      createConfetti();
      playSuccess();

      setTimeout(() => {
        showToast("Mission Complete", "Ticket successfully generated 🎟️");
      }, 700);
    });

    document.getElementById("copySummaryBtn").addEventListener("click", async () => {
      const summary = buildMissionSummary();
      const copyMessage = document.getElementById("copyMessage");

      try {
        await navigator.clipboard.writeText(summary);
        copyMessage.textContent =
          "Mission report copied! Paste it into Messenger.";
      } catch {
        const textarea = document.createElement("textarea");
        textarea.value = summary;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();

        copyMessage.textContent =
          "Mission report copied! Paste it into Messenger.";
      }
    });

    document.getElementById("shareBtn").addEventListener("click", async () => {
      const summary = buildMissionSummary();
      const copyMessage = document.getElementById("copyMessage");

      if (navigator.share) {
        try {
          await navigator.share({
            title: "Spider Mission Invitation",
            text: summary
          });

          copyMessage.textContent = "Mission report shared successfully.";
        } catch {
          copyMessage.textContent = "Sharing was cancelled.";
        }
      } else {
        try {
          await navigator.clipboard.writeText(summary);
          copyMessage.textContent =
            "Sharing is not supported here, so the report was copied instead.";
        } catch {
          copyMessage.textContent =
            "Please use the Copy Report button.";
        }
      }
    });

    document.getElementById("restartBtn").addEventListener("click", () => {
      window.location.reload();
    });

    createParticles();
    runLoadingScreen();
