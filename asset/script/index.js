let text = document.getElementById("text");
let awan1 = document.getElementById("awan1");
let awan2 = document.getElementById("awan2");
let air = document.getElementById("air");
let gunung = document.getElementById("gunung");
let btn = document.getElementById("btn");
let daratan = document.getElementById("daratan");

function resetParallaxStyles() {
  text.style.marginTop = "0px";
  btn.style.marginTop = "0px";
  awan1.style.top = "";
  awan1.style.left = "";
  awan2.style.top = "";
  awan2.style.left = "";
  gunung.style.top = "";
}

window.addEventListener("scroll", () => {
  if (window.innerWidth <= 1024) {
    resetParallaxStyles();
    return;
  }

  let value = window.scrollY;
  text.style.marginTop = value * 0.5 + "px";
  btn.style.marginTop = value * 0.5 + "px";
  awan1.style.top = value * -0.5 + "px";
  awan1.style.left = value * -0.5 + "px";
  awan2.style.top = value * -0.5 + "px";
  awan2.style.left = value * 0.5 + "px";
  gunung.style.top = value * 0.17 + "px";
});

window.addEventListener("resize", () => {
  if (window.innerWidth <= 1024) {
    resetParallaxStyles();
  }
});

function createBubble(container) {
  if (!container) return;

  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  const sizes = ["small", "medium", "large", "xlarge"];
  const randomSize = sizes[Math.floor(Math.random() * sizes.length)];
  bubble.classList.add(randomSize);

  const randomX = Math.random() * 100;
  bubble.style.left = randomX + "%";

  const randomDrift = (Math.random() - 0.5) * 60;
  bubble.style.setProperty("--drift", randomDrift + "px");

  const randomDelay = Math.random() * 2;
  bubble.style.animationDelay = randomDelay + "s";

  container.appendChild(bubble);

  setTimeout(() => {
    bubble.remove();
  }, 25000);
}

function spawnBubbleGroup(container, minBubbles = 2, maxBubbles = 4, stagger = 100) {
  const numBubbles = Math.floor(Math.random() * (maxBubbles - minBubbles + 1)) + minBubbles;

  for (let i = 0; i < numBubbles; i++) {
    setTimeout(() => createBubble(container), i * stagger);
  }
}

function startBubbles() {
  const bubbleContainers = document.querySelectorAll(".bubbles-container");
  if (!bubbleContainers.length) return;

  const bubbleInterval = 850;
  window.baseBubbleInterval = setInterval(() => {
    bubbleContainers.forEach((container) => spawnBubbleGroup(container, 3, 5, 90));
  }, bubbleInterval);
}

window.addEventListener("load", startBubbles);

const bubbleBoostIntervals = new WeakMap();
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const bubbleContainer = entry.target.querySelector(".bubbles-container");
    if (!bubbleContainer) return;

    if (entry.isIntersecting) {
      if (!bubbleBoostIntervals.has(entry.target)) {
        spawnBubbleGroup(bubbleContainer, 4, 7, 70);
        const intervalId = setInterval(() => {
          spawnBubbleGroup(bubbleContainer, 4, 7, 70);
        }, 1800);
        bubbleBoostIntervals.set(entry.target, intervalId);
      }
    } else if (bubbleBoostIntervals.has(entry.target)) {
      clearInterval(bubbleBoostIntervals.get(entry.target));
      bubbleBoostIntervals.delete(entry.target);
    }
  });
});

window.addEventListener("load", () => {
  document.querySelectorAll(".content, .quiz-section").forEach((section) => {
    observer.observe(section);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const navBtns = document.querySelectorAll(".nav-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");

      // Update active button
      navBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Update active tab content
      tabContents.forEach((content) => {
        content.classList.remove("active");
        if (content.id === targetTab) {
          content.classList.add("active");
        }
      });
    });
  });
});

// QUIZ DATA
const quizData = [
  {
    question: "Di mana habitat asli ikan dewa <i>Tor soro</i>?",
    options: ["Danau man-made", "Kolam mata air alami Kuningan", "Akuarium umum", "Sungai besar"],
    correct: 1,
  },
  {
    question: "Mengapa ikan dewa disebut 'keramat' oleh masyarakat?",
    options: ["Warnanya indah", "Jelmaan prajurit Prabu Siliwangi", "Ukurannya besar", "Bisa bernyanyi"],
    correct: 1,
  },
  {
    question: "Apa fungsi mitos ikan dewa secara ekologis?",
    options: ["Hanya hiburan", "Sarana konservasi alami", "Menakut-nakuti turis", "Tradisi modern"],
    correct: 1,
  },
  {
    question: "Ikan dewa hidup di air dengan kualitas?",
    options: ["Keruh & bau", "Sangat jernih & dingin", "Hangat & berlumpur", "Asam & panas"],
    correct: 1,
  },
  {
    question: "Potensi ekonomi ikan dewa adalah?",
    options: ["Hanya konsumsi", "Ikan hias & wisata", "Obat tradisional", "Pupuk kandang"],
    correct: 1,
  },
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

// MULAI QUIZ
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  document.getElementById("quizContainer").style.display = "block";
  document.getElementById("quizStats").style.display = "none";
  showQuestion();
}

// TAMPILKAN SOAL
function showQuestion() {
  const container = document.getElementById("quizContainer");
  const question = quizData[currentQuestion];

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="progress-bar" style="width: ${((currentQuestion + 1) / quizData.length) * 100}%"></div>
    </div>
    <div class="quiz-question">${currentQuestion + 1}. ${question.question}</div>
    <div class="quiz-options">
      ${question.options.map((option, index) => `<button class="option-btn" onclick="selectOption(${index})">${option}</button>`).join("")}
    </div>
    <button class="next-btn" id="nextBtn" onclick="nextQuestion()" disabled>Soal Berikutnya</button>
  `;
}

// PILIH JAWABAN
function selectOption(selectedIndex) {
  const buttons = document.querySelectorAll(".option-btn");
  const correctIndex = quizData[currentQuestion].correct;

  buttons.forEach((btn, index) => {
    btn.classList.remove("selected");
    if (index === selectedIndex) {
      btn.classList.add("selected");
      userAnswers.push(selectedIndex === correctIndex);
      if (selectedIndex === correctIndex) score++;
    }
  });

  document.getElementById("nextBtn").disabled = false;
}

// SOAL SELANJUTNYA
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// TAMPILKAN HASIL
function showResults() {
  const percentage = Math.round((score / quizData.length) * 100);
  let title = "";
  let message = "";

  if (percentage === 100) {
    title = "🏆 LEGENDA Ikan Dewa!";
    message = "Kamu ahli sejati! Jadi penjaga ikan dewa yuk!";
  } else if (percentage >= 80) {
    title = "🎉 Sangat Baik!";
    message = "Pengetahuanmu luar biasa! Share ke teman!";
  } else if (percentage >= 60) {
    title = "👍 Baik!";
    message = "Sudah bagus! Pelajari lagi untuk jadi expert!";
  } else {
    title = "📚 Belum Paham";
    message = "Ayo pelajari lebih dalam tentang ikan dewa!";
  }

  document.getElementById("quizContainer").style.display = "none";
  document.getElementById("quizStats").style.display = "block";

  document.getElementById("finalScore").textContent = percentage;
  document.getElementById("scoreTitle").textContent = title;
  document.getElementById("scoreMessage").textContent = message;

  // Update circle color
  const scoreCircle = document.querySelector(".score-circle");
  scoreCircle.className = percentage === 100 ? "score-circle perfect" : "score-circle";
}

// MULAI ULANG
function restartQuiz() {
  startQuiz();
}

// SHARE SCORE
function shareScore() {
  const percentage = Math.round((score / quizData.length) * 100);
  if (navigator.share) {
    navigator.share({
      title: "Quiz Ikan Dewa",
      text: `Aku dapat score ${percentage}% di Quiz Ikan Dewa! Kamu berapa? 🐟✨`,
      url: window.location.href + "#quiz",
    });
  } else {
    navigator.clipboard.writeText(`Score Quiz Ikan Dewa: ${percentage}% 🐟✨ ${window.location.href}`);
    alert("Link quiz sudah dicopy! Share ke WA/Twitter 😊");
  }
}

// INISIALISASI - Tampilkan tombol mulai
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("quizContainer");
  container.innerHTML = `
    <div style="padding: 60px 20px;">
      <h3>Selamat datang di Quiz Ikan Dewa!</h3>
      <p style="margin: 20px 0; font-size: 1.2rem;">5 pertanyaan seru tentang misteri ikan dewa Tor soro</p>
      <button class="next-btn" style="font-size: 1.3rem; padding: 20px 50px;" onclick="startQuiz()">
        🚀 MULAI QUIZ SEKARANG
      </button>
    </div>
  `;
});


function initMobileNavigation() {
  const MOBILE_BREAKPOINT = 767;
  const header = document.querySelector("header");
  const nav = document.querySelector("header nav");
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = Array.from(document.querySelectorAll("header nav a[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (!header || !nav || !toggle || !navLinks.length || !sections.length) return;

  const isMobileWidth = () => window.innerWidth <= MOBILE_BREAKPOINT;
  let navClickLock = false;
  let navClickTimer = null;
  let pendingTargetId = null;
  let pendingTargetY = null;
  let pendingTargetStartedAt = 0;
  let pendingScrollRaf = null;
  const scrollTolerance = 18;
  const maxProgrammaticScrollMs = 2200;

  const setMenuState = (isOpen) => {
    if (!isMobileWidth()) {
      header.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      return;
    }

    header.classList.toggle("menu-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  };

  const closeMenu = () => setMenuState(false);
  const openMenu = () => setMenuState(true);

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === activeId;
      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const getHeaderOffset = () => header.offsetHeight + 16;

  const clearPendingTarget = () => {
    navClickLock = false;
    pendingTargetId = null;
    pendingTargetY = null;
    pendingTargetStartedAt = 0;

    if (pendingScrollRaf) {
      cancelAnimationFrame(pendingScrollRaf);
      pendingScrollRaf = null;
    }

    clearTimeout(navClickTimer);
  };

  const scrollToSection = (sectionId) => {
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return 0;

    const targetTop = sectionId === "home"
      ? 0
      : targetSection.getBoundingClientRect().top + window.scrollY - getHeaderOffset();

    const finalTargetTop = Math.max(targetTop, 0);

    window.scrollTo({
      top: finalTargetTop,
      behavior: "smooth",
    });

    return finalTargetTop;
  };

  const watchProgrammaticScroll = () => {
    if (!navClickLock || pendingTargetY === null || !pendingTargetId) {
      pendingScrollRaf = null;
      return;
    }

    const currentY = window.scrollY;
    const reachedTarget = pendingTargetId === "home"
      ? currentY <= scrollTolerance
      : Math.abs(currentY - pendingTargetY) <= scrollTolerance;
    const timedOut = performance.now() - pendingTargetStartedAt > maxProgrammaticScrollMs;

    if (reachedTarget || timedOut) {
      clearPendingTarget();
      syncActiveSection();
      return;
    }

    setActiveLink(pendingTargetId);
    pendingScrollRaf = requestAnimationFrame(watchProgrammaticScroll);
  };

  const syncActiveSection = () => {
    if (navClickLock && pendingTargetId) {
      setActiveLink(pendingTargetId);
      return;
    }

    const scrollY = window.scrollY;
    const scrollBottom = scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const probePoint = scrollY + header.offsetHeight + window.innerHeight * 0.28;

    if (scrollBottom >= documentHeight - 4) {
      setActiveLink("quiz");
      return;
    }

    let currentSectionId = "home";

    sections.forEach((section) => {
      if (probePoint >= section.offsetTop) {
        currentSectionId = section.id;
      }
    });

    setActiveLink(currentSectionId);
  };

  toggle.addEventListener("click", (event) => {
    event.stopPropagation();

    if (header.classList.contains("menu-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetId = link.dataset.section;

      clearPendingTarget();
      navClickLock = true;
      pendingTargetId = targetId;
      pendingTargetStartedAt = performance.now();
      setActiveLink(targetId);
      closeMenu();
      pendingTargetY = scrollToSection(targetId);

      pendingScrollRaf = requestAnimationFrame(watchProgrammaticScroll);
      navClickTimer = setTimeout(() => {
        clearPendingTarget();
        syncActiveSection();
      }, maxProgrammaticScrollMs + 120);
    });
  });

  document.addEventListener("click", (event) => {
    if (!isMobileWidth()) return;
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("scroll", syncActiveSection, { passive: true });
  window.addEventListener("resize", () => {
    if (!isMobileWidth()) {
      closeMenu();
    }
    clearPendingTarget();
    syncActiveSection();
  });
  window.addEventListener("load", syncActiveSection);

  syncActiveSection();
}

document.addEventListener("DOMContentLoaded", initMobileNavigation);

function initResponsiveHeaderTheme() {
  const header = document.querySelector("header");
  const sectionThemes = [
    { id: "home", theme: "theme-home" },
    { id: "content", theme: "theme-content" },
    { id: "quiz", theme: "theme-quiz" },
  ];

  if (!header) return;

  const updateTheme = () => {
    if (window.innerWidth > 1024) {
      header.classList.remove("theme-home", "theme-content", "theme-quiz");
      return;
    }

    const probePoint = window.scrollY + header.offsetHeight + window.innerHeight * 0.16;
    let currentTheme = "theme-home";

    sectionThemes.forEach(({ id, theme }) => {
      const section = document.getElementById(id);
      if (section && probePoint >= section.offsetTop) {
        currentTheme = theme;
      }
    });

    header.classList.remove("theme-home", "theme-content", "theme-quiz");
    header.classList.add(currentTheme);
  };

  window.addEventListener("scroll", updateTheme, { passive: true });
  window.addEventListener("resize", updateTheme);
  window.addEventListener("load", updateTheme);
  updateTheme();
}

document.addEventListener("DOMContentLoaded", initResponsiveHeaderTheme);
