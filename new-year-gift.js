(() => {
  "use strict";

  const WEB3FORMS_URL = "https://api.web3forms.com/submit";
  const WEB3FORMS_KEY = "f9c667ad-127a-46b5-b347-bb3931fec2c6";

  // Tailored question sets based on which gift card she chooses
  const GIFT_QUESTIONS = {
    "Stuff Toy": [
      {
        key: "toyType",
        label: "Stuff Toy Pick",
        title: "Which cute buddy should I get you? 🧸",
        hint: "Pick your favorite plushie vibe (or type your own).",
        placeholder: "Or type another stuff toy (e.g. Stitch, Pikachu)...",
        options: [
          { icon: "🧸", label: "Teddy Bear" },
          { icon: "🐰", label: "Cute Bunny" },
          { icon: "🐼", label: "Panda" },
          { icon: "🐧", label: "Penguin" },
          { icon: "💖", label: "Cartoon Plushie" },
        ],
      },
    ],
    Chocolate: [
      {
        key: "chocolate",
        label: "Fav Chocolate",
        title: "What's your fav chocolate? 🍫",
        hint: "Pick your all-time favorite (or type a specific one).",
        placeholder: "Or type another chocolate here...",
        options: [
          { icon: "💜", label: "Dairy Milk" },
          { icon: "❤️", label: "KitKat" },
          { icon: "✨", label: "Ferrero Rocher" },
          { icon: "🥚", label: "Kinder Joy" },
          { icon: "🖤", label: "Dark Chocolate" },
          { icon: "⭐", label: "5 Star" },
        ],
      },
      {
        key: "chocolateStyle",
        label: "Gift Style",
        title: "How should I surprise you with it? 🎁",
        hint: "Choose how you want your chocolate gift!",
        placeholder: "Or describe your dream chocolate treat...",
        options: [
          { icon: "🧺", label: "A Whole Hamper Box" },
          { icon: "🍫", label: "Bunch of My Fav Bars" },
          { icon: "💌", label: "Chocolates + Cute Note" },
          { icon: "🍨", label: "Chocolates + Dessert Date" },
        ],
      },
    ],
    Bouquet: [
      {
        key: "bouquetType",
        label: "Bouquet Pick",
        title: "Which bouquet would make you smile most? 💐",
        hint: "Pick your favorite blooms (or type your own).",
        placeholder: "Or type your favorite flowers...",
        options: [
          { icon: "🌹", label: "Red Roses" },
          { icon: "🌸", label: "Pink / Pastel Roses" },
          { icon: "🌻", label: "Sunflowers" },
          { icon: "💐", label: "Mixed Fresh Blooms" },
          { icon: "🍫", label: "Chocolate Bouquet" },
        ],
      },
    ],
  };

  const state = {
    selectedGift: "",
    answers: {},
    questionIndex: 0,
  };

  // Background music setup (auto-plays if allowed, or starts on first interaction)
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  let userPausedMusic = false;

  function updateMusicButton(isPlaying) {
    if (!musicToggle) return;
    musicToggle.classList.toggle("is-playing", isPlaying);
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    musicToggle.textContent = isPlaying ? "🔊 Stop Music" : "🎵 Play Music";
  }

  async function tryPlayMusic() {
    if (!bgMusic || userPausedMusic || !bgMusic.paused) return;
    try {
      bgMusic.volume = 0.65;
      await bgMusic.play();
      updateMusicButton(true);
    } catch (_) {
      updateMusicButton(false);
    }
  }

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (bgMusic.paused) {
        userPausedMusic = false;
        try {
          bgMusic.volume = 0.65;
          await bgMusic.play();
          updateMusicButton(true);
        } catch (_) {
          updateMusicButton(false);
        }
      } else {
        userPausedMusic = true;
        bgMusic.pause();
        updateMusicButton(false);
      }
    });

    tryPlayMusic();
    bgMusic.addEventListener("canplay", tryPlayMusic, { once: true });
    ["pointerdown", "click", "touchend", "keydown"].forEach((evt) => {
      document.addEventListener(evt, tryPlayMusic, { once: true });
    });
  }

  const progressWrap = document.getElementById("progress-wrap");
  const progressLabel = document.getElementById("progress-label");
  const progressBadge = document.getElementById("progress-badge");
  const progressBar = document.getElementById("progress-bar");
  const progressFill = document.getElementById("progress-fill");

  const panels = Array.from(document.querySelectorAll(".step-panel"));

  function createSparkles() {
    const layer = document.getElementById("sparkles-layer");
    if (!layer) return;
    const count = 30;
    for (let i = 0; i < count; i += 1) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      const size = (Math.random() * 3 + 2).toFixed(1);
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      dot.style.top = `${(Math.random() * 100).toFixed(2)}%`;
      dot.style.setProperty("--dur", `${(Math.random() * 3.5 + 2.2).toFixed(2)}s`);
      dot.style.animationDelay = `${(Math.random() * 4).toFixed(2)}s`;
      layer.appendChild(dot);
    }

    const icons = ["✨", "💜", "🌸", "🌿", "🦋", "⭐"];
    for (let i = 0; i < 18; i += 1) {
      const ember = document.createElement("span");
      ember.className = "floating-ember";
      ember.textContent = icons[i % icons.length];
      ember.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
      ember.style.setProperty("--size", `${(Math.random() * 7 + 11).toFixed(0)}px`);
      ember.style.setProperty("--rise-dur", `${(Math.random() * 7 + 8).toFixed(1)}s`);
      ember.style.setProperty("--drift", `${(Math.random() * 50 - 25).toFixed(0)}px`);
      ember.style.animationDelay = `${(Math.random() * 9).toFixed(2)}s`;
      layer.appendChild(ember);
    }
  }

  // Dynamic click/tap sparkle burst effect anywhere on the page
  document.addEventListener("pointerdown", (e) => {
    const sparks = ["✨", "💜", "🌸", "⭐"];
    for (let i = 0; i < 3; i += 1) {
      const el = document.createElement("span");
      el.className = "click-spark";
      el.textContent = sparks[Math.floor(Math.random() * sparks.length)];
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.setProperty("--dx", `${(Math.random() * 56 - 28).toFixed(0)}px`);
      el.style.setProperty("--dy", `${(Math.random() * -48 - 16).toFixed(0)}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 760);
    }
  });

  function showPanel(panelId, progressConfig) {
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.id === panelId);
    });

    if (progressConfig) {
      progressWrap.hidden = false;
      const pct = Math.round((progressConfig.index / progressConfig.total) * 100);
      progressLabel.textContent = `Question ${progressConfig.index} of ${progressConfig.total}`;
      progressBadge.textContent = `${state.selectedGift} Survey ✨`;
      progressBar.setAttribute("aria-valuenow", String(pct));
      progressFill.style.width = `${pct}%`;
    } else {
      progressWrap.hidden = true;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function launchConfetti() {
    if (typeof window.confetti !== "function") return;
    window.confetti({
      particleCount: 95,
      spread: 78,
      origin: { y: 0.62 },
      colors: ["#f7c873", "#ff758f", "#fff7f0", "#c084fc"],
    });
    setTimeout(() => {
      window.confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
      });
      window.confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
      });
    }, 260);
  }

  // Step 0: Interactive Gift Box (tap or flick lid up)
  const giftBox = document.getElementById("gift-box");
  const giftPopup = document.getElementById("gift-popup");
  const claimWrap = document.getElementById("claim-wrap");
  const giftInstruction = document.getElementById("gift-instruction");
  let giftOpened = false;
  let pointerStartY = null;

  function openGiftBox() {
    if (giftOpened) return;
    giftOpened = true;
    tryPlayMusic();

    giftBox.classList.add("is-open");
    giftInstruction.textContent = "Woohoo! Look what popped out ✨";

    setTimeout(() => {
      giftPopup.classList.add("is-visible");
      giftPopup.setAttribute("aria-hidden", "false");
      launchConfetti();
    }, 180);

    setTimeout(() => {
      claimWrap.hidden = false;
    }, 450);
  }

  giftBox.addEventListener("pointerdown", (e) => {
    pointerStartY = e.clientY;
  });

  giftBox.addEventListener("pointerup", (e) => {
    if (pointerStartY !== null && pointerStartY - e.clientY > 18) {
      openGiftBox();
    }
    pointerStartY = null;
  });

  giftBox.addEventListener("click", openGiftBox);

  // Step 0 -> Step 1 (Birthday Sorry Note)
  document.getElementById("btn-claim").addEventListener("click", () => {
    showPanel("step-sorry");
  });

  // Step 1 -> Step 2 (3 Structural Choice Cards)
  document.getElementById("btn-claim-extra").addEventListener("click", () => {
    showPanel("step-choose-gift");
  });

  // Back buttons with data-prev
  document.querySelectorAll("[data-prev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-prev");
      if (target) showPanel(target);
    });
  });

  // Step 2: 3 Gift Cards (Stuff Toy, Chocolate, Bouquet)
  const giftCards = Array.from(document.querySelectorAll(".choice-card"));
  const errGiftCard = document.getElementById("err-gift-card");

  giftCards.forEach((card) => {
    card.addEventListener("click", () => {
      giftCards.forEach((c) => {
        c.classList.remove("is-selected");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("is-selected");
      card.setAttribute("aria-checked", "true");
      state.selectedGift = card.dataset.gift || "";
      errGiftCard.hidden = true;
    });
  });

  // Step 3: Dynamic Card-Based Questions
  const dynEyebrow = document.getElementById("dyn-q-eyebrow");
  const dynTitle = document.getElementById("dyn-q-title");
  const dynHint = document.getElementById("dyn-q-hint");
  const dynOptionGrid = document.getElementById("dyn-option-grid");
  const dynInput = document.getElementById("dyn-input");
  const errDyn = document.getElementById("err-dyn");
  const btnDynNext = document.getElementById("btn-dyn-next");

  function renderDynamicQuestion() {
    const questions = GIFT_QUESTIONS[state.selectedGift] || [];
    const q = questions[state.questionIndex];
    if (!q) return;

    dynEyebrow.textContent = `${state.selectedGift} • Question 0${state.questionIndex + 1}`;
    dynTitle.textContent = q.title;
    dynHint.textContent = q.hint;
    dynInput.placeholder = q.placeholder;
    errDyn.hidden = true;

    const savedVal = state.answers[q.key] || "";
    dynInput.value = savedVal;

    dynOptionGrid.innerHTML = "";
    q.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card";
      btn.setAttribute("role", "radio");
      const isMatch = savedVal.toLowerCase() === opt.label.toLowerCase();
      btn.classList.toggle("is-selected", isMatch);
      btn.setAttribute("aria-checked", String(isMatch));

      const iconSpan = document.createElement("span");
      iconSpan.className = "opt-icon";
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.textContent = opt.icon;

      const labelSpan = document.createElement("span");
      labelSpan.className = "opt-label";
      labelSpan.textContent = opt.label;

      btn.appendChild(iconSpan);
      btn.appendChild(labelSpan);

      btn.addEventListener("click", () => {
        dynOptionGrid.querySelectorAll(".option-card").forEach((o) => {
          o.classList.remove("is-selected");
          o.setAttribute("aria-checked", "false");
        });
        btn.classList.add("is-selected");
        btn.setAttribute("aria-checked", "true");
        dynInput.value = opt.label;
        errDyn.hidden = true;
      });

      dynOptionGrid.appendChild(btn);
    });

    const isLast = state.questionIndex === questions.length - 1;
    btnDynNext.textContent = isLast ? "Finish & Claim 🎁" : "Next →";

    showPanel("step-question", {
      index: state.questionIndex + 1,
      total: questions.length,
    });
  }

  dynInput.addEventListener("input", () => {
    const typed = dynInput.value.trim().toLowerCase();
    if (typed) errDyn.hidden = true;
    dynOptionGrid.querySelectorAll(".option-card").forEach((btn) => {
      const lbl = (btn.querySelector(".opt-label")?.textContent || "").toLowerCase();
      const match = Boolean(typed) && typed === lbl;
      btn.classList.toggle("is-selected", match);
      btn.setAttribute("aria-checked", String(match));
    });
  });

  document.getElementById("btn-start-questions").addEventListener("click", () => {
    if (!state.selectedGift) {
      errGiftCard.hidden = false;
      return;
    }
    errGiftCard.hidden = true;
    state.questionIndex = 0;
    renderDynamicQuestion();
  });

  document.getElementById("btn-dyn-prev").addEventListener("click", () => {
    if (state.questionIndex > 0) {
      state.questionIndex -= 1;
      renderDynamicQuestion();
    } else {
      showPanel("step-choose-gift");
    }
  });

  function advanceDynamicQuestion() {
    const questions = GIFT_QUESTIONS[state.selectedGift] || [];
    const q = questions[state.questionIndex];
    if (!q) return;

    const val = dynInput.value.trim();
    if (!val) {
      errDyn.hidden = false;
      dynInput.focus();
      return;
    }
    errDyn.hidden = true;
    state.answers[q.key] = val;

    if (state.questionIndex < questions.length - 1) {
      state.questionIndex += 1;
      renderDynamicQuestion();
    } else {
      renderSummary();
      showPanel("step-reveal");
      launchConfetti();
      submitToWeb3Forms("New Year's + Birthday Gift Survey Completed! 🎁", {
        Status: "Completed",
      });
    }
  }

  btnDynNext.addEventListener("click", advanceDynamicQuestion);
  dynInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      advanceDynamicQuestion();
    }
  });

  function renderSummary() {
    const strip = document.getElementById("summary-strip");
    strip.innerHTML = "";

    const items = [{ label: "Gift Card", value: state.selectedGift }];
    const questions = GIFT_QUESTIONS[state.selectedGift] || [];
    questions.forEach((q) => {
      if (state.answers[q.key]) {
        items.push({ label: q.label, value: state.answers[q.key] });
      }
    });

    items.forEach((item) => {
      const pill = document.createElement("span");
      pill.className = "summary-pill";
      const strong = document.createElement("strong");
      strong.textContent = `${item.label}: `;
      pill.appendChild(strong);
      pill.appendChild(document.createTextNode(item.value));
      strip.appendChild(pill);
    });
  }

  function getDeviceInfo() {
    const params = new URLSearchParams(window.location.search);
    const ua = navigator.userAgent || "";
    const deviceType = /Mobi|Android|iPhone|iPad/i.test(ua) ? "Mobile" : "Desktop";
    return {
      link_tag: params.get("ref") || params.get("m") || "Direct link",
      device: `${deviceType} (${ua})`,
      screen: `${window.innerWidth}x${window.innerHeight}`,
      language: navigator.language || "unknown",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown",
      opened_at: new Date().toLocaleString(),
      referrer: document.referrer || "Direct / WhatsApp",
    };
  }

  async function submitToWeb3Forms(subject, extraFields) {
    if (!WEB3FORMS_KEY) return;
    const deviceInfo = getDeviceInfo();
    try {
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: "New Year's Gift Survey",
        "Chosen Gift Card": state.selectedGift,
        ...state.answers,
        Device: deviceInfo.device,
        Screen: deviceInfo.screen,
        "Opened At": deviceInfo.opened_at,
        Referrer: deviceInfo.referrer,
        ...extraFields,
      };
      await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (_) {
      // Silently ignore network errors so the experience never breaks
    }
  }

  function trackVisitLocally() {
    const info = getDeviceInfo();
    try {
      const existing = JSON.parse(localStorage.getItem("ny_gift_visits") || "[]");
      existing.push(info);
      localStorage.setItem("ny_gift_visits", JSON.stringify(existing.slice(-20)));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function runNewYearIntro() {
    const intro = document.getElementById("ny-intro");
    const skipBtn = document.getElementById("btn-skip-intro");
    if (!intro) return;

    let dismissed = false;
    function dismissIntro() {
      if (dismissed) return;
      dismissed = true;
      tryPlayMusic();
      intro.classList.add("is-hidden");
      setTimeout(() => {
        intro.remove();
      }, 800);
    }

    // Fire festive New Year bursts while the intro is visible
    if (typeof window.confetti === "function") {
      window.confetti({
        particleCount: 80,
        spread: 85,
        origin: { y: 0.55 },
        colors: ["#f7c873", "#ff758f", "#fff7f0", "#c084fc"],
      });
      setTimeout(() => {
        if (!dismissed) {
          window.confetti({
            particleCount: 55,
            angle: 60,
            spread: 60,
            origin: { x: 0.1, y: 0.65 },
          });
          window.confetti({
            particleCount: 55,
            angle: 120,
            spread: 60,
            origin: { x: 0.9, y: 0.65 },
          });
        }
      }, 650);
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", dismissIntro);
    }

    // Auto-transition to the gift page after 3.4 seconds
    setTimeout(dismissIntro, 3400);
  }

  trackVisitLocally();
  createSparkles();
  runNewYearIntro();
})();
