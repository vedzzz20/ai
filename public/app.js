(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const DATA = window.HANDBOOK;

  const STORAGE_KEY = "ai-handbook-xi-progress-v1";

  const defaultState = () => ({
    xp: 0,
    visited: [],
    completed: [],
    answered: 0,
    correct: 0,
    mistakes: [],
    flashSeen: 0,
    focusMinutes: 0,
    focusSessions: 0,
    retried: 0,
    streak: 0,
    lastVisit: "",
    quizStats: {},
    speechPosition: 0
  });

  let state = loadState();

  function loadState() {
    try {
      return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateDashboard();
    renderAchievements();
    renderMistakes();
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function addXP(amount) {
    state.xp += amount;
    saveState();
  }

  function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    if (state.lastVisit !== today) {
      state.streak = state.lastVisit === yesterday ? state.streak + 1 : 1;
      state.lastVisit = today;
    }
    saveState();
  }

  updateStreak();

  /* -------------------------------------------------------
     NAVIGATION
  ------------------------------------------------------- */

  const titles = {
    dashboard: "Welcome back.",
    chapters: "Study notes",
    flashcards: "Flashcards",
    practice: "Practice arena",
    mindmaps: "Mind maps",
    doubts: "Doubt desk",
    achievements: "Achievements",
    focus: "Focus room"
  };

  function showView(name) {
    $$(".view").forEach(view => view.classList.remove("active"));
    const view = $(`#view-${name}`);
    if (view) view.classList.add("active");

    $$(".nav-link[data-view]").forEach(button => {
      button.classList.toggle("active", button.dataset.view === name);
    });

    $("#pageTitle").textContent = titles[name] || "Revision Studio";
    $("#topEyebrow").textContent = name === "dashboard" ? "YOUR LEARNING SPACE" : "AI STUDENT HANDBOOK · XI";

    $("#sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $$("[data-view]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.view));
  });

  $$("[data-goto]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.goto));
  });

  $("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

  document.addEventListener("click", event => {
    if (window.innerWidth <= 760 &&
        !$("#sidebar").contains(event.target) &&
        !$("#menuButton").contains(event.target)) {
      $("#sidebar").classList.remove("open");
    }
  });

  /* -------------------------------------------------------
     DASHBOARD AND UNIT CARDS
  ------------------------------------------------------- */

  function unitProgress(id) {
    return state.completed.includes(id) ? 100 : state.visited.includes(id) ? 20 : 0;
  }

  function unitCard(unit) {
    const progress = unitProgress(unit.id);
    return `
      <button class="unit-card" data-unit="${unit.id}">
        <span class="unit-number">${String(unit.id).padStart(2, "0")}</span>
        <h3>${escapeHTML(unit.title)}</h3>
        <p>${escapeHTML(unit.subtitle)}</p>
        <div class="progress-track"><div style="width:${progress}%"></div></div>
        <small>${progress === 100 ? "Completed" : progress ? "In progress" : "Not started"} · ${progress}%</small>
      </button>`;
  }

  function renderDashboardUnits() {
    $("#dashboardUnits").innerHTML = DATA.units.map(unitCard).join("");
    $$("#dashboardUnits [data-unit]").forEach(button => {
      button.addEventListener("click", () => openUnit(Number(button.dataset.unit)));
    });
  }

  function updateDashboard() {
    const completed = state.completed.length;
    const progress = Math.round((completed / DATA.units.length) * 100);
    const accuracy = state.answered ? Math.round((state.correct / state.answered) * 100) : null;

    $("#completedCount").textContent = `${completed}/${DATA.units.length}`;
    $("#xpCount").textContent = `${state.xp} XP`;
    $("#accuracyCount").textContent = accuracy === null ? "—" : `${accuracy}%`;
    $("#minutesCount").textContent = `${state.focusMinutes} min`;
    $("#sideProgress").textContent = `${progress}%`;
    $("#sideProgressBar").style.width = `${progress}%`;
    $("#streakCount").textContent = state.streak;
    $("#focusTotal").textContent = state.focusMinutes;

    renderDashboardUnits();
  }

  /* -------------------------------------------------------
     STUDY NOTES
  ------------------------------------------------------- */

  let activeUnit = 1;
  let speechParagraphs = [];
  let speechIndex = 0;
  let currentUtterance = null;
  let voices = [];
  let speechPaused = false;

  function renderChapterList() {
    $("#chapterList").innerHTML = DATA.units.map(unit => `
      <button class="chapter-choice ${unit.id === activeUnit ? "active" : ""}" data-unit="${unit.id}">
        <strong>Unit ${unit.id} · ${escapeHTML(unit.title)}</strong>
        <small>${unit.sections.length} revision sections</small>
      </button>
    `).join("");

    $$("#chapterList [data-unit]").forEach(button => {
      button.addEventListener("click", () => openUnit(Number(button.dataset.unit)));
    });
  }

  function renderSection(section, index) {
    let html = `<section class="note-section" data-section="${index}">`;
    html += `<h3>${escapeHTML(section.heading)}</h3>`;

    if (section.paragraphs) {
      section.paragraphs.forEach(paragraph => {
        html += `<p class="speakable">${escapeHTML(paragraph)}</p>`;
      });
    }

    if (section.bullets) {
      html += `<ul>${section.bullets.map(item => `<li class="speakable">${escapeHTML(item)}</li>`).join("")}</ul>`;
    }

    if (section.table) {
      const rows = section.table;
      html += `<div class="table-wrap"><table class="note-table"><thead><tr>${rows[0].map(cell => `<th>${escapeHTML(cell)}</th>`).join("")}</tr></thead><tbody>`;
      rows.slice(1).forEach(row => {
        html += `<tr>${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join("")}</tr>`;
      });
      html += `</tbody></table></div>`;
    }

    if (section.callout) {
      html += `<div class="note-callout speakable">${escapeHTML(section.callout)}</div>`;
    }

    if (section.code) {
      html += `<pre><code>${escapeHTML(section.code)}</code></pre>`;
    }

    html += `</section>`;
    return html;
  }

  function openUnit(id) {
    const unit = DATA.units.find(item => item.id === id);
    if (!unit) return;

    activeUnit = id;
    if (!state.visited.includes(id)) {
      state.visited.push(id);
      addXP(10);
    }

    renderChapterList();

    $("#notesPanel").innerHTML = `
      <div class="eyebrow">UNIT ${unit.id} · REVISION NOTES</div>
      <h2>${escapeHTML(unit.title)}</h2>
      <p class="muted">${escapeHTML(unit.subtitle)}</p>
      <div class="note-callout">Read the notes, use the audio player if helpful, and finish with a quick practice round.</div>
      <div class="notes-actions">
        <button class="listen-button" id="listenUnit">▶ Listen to this unit</button>
        <button class="listen-button" id="completeUnit">✓ Mark unit complete</button>
      </div>
      ${unit.sections.map(renderSection).join("")}
    `;

    $("#listenUnit").addEventListener("click", () => {
      prepareSpeechForUnit(unit);
      speakFrom(0);
    });

    $("#completeUnit").addEventListener("click", () => {
      if (!state.completed.includes(id)) {
        state.completed.push(id);
        addXP(30);
      } else {
        saveState();
      }
      $("#completeUnit").textContent = "✓ Unit completed";
      updateDashboard();
    });

    collectSpeechParagraphs();
    attachParagraphListeners();
    showView("chapters");
    updateDashboard();
  }

  function collectSpeechParagraphs() {
    speechParagraphs = $$(".notes-panel .speakable")
      .map(element => element.innerText.trim())
      .filter(Boolean);
  }

  function attachParagraphListeners() {
    $$(".notes-panel .speakable").forEach((element, index) => {
      element.style.cursor = "pointer";
      element.title = "Click to listen from this paragraph";
      element.addEventListener("click", () => {
        collectSpeechParagraphs();
        speechIndex = index;
        speakFrom(index);
      });
    });
  }

  function prepareSpeechForUnit(unit) {
    speechParagraphs = [];
    unit.sections.forEach(section => {
      speechParagraphs.push(section.heading);
      (section.paragraphs || []).forEach(p => speechParagraphs.push(p));
      (section.bullets || []).forEach(p => speechParagraphs.push(p));
      if (section.callout) speechParagraphs.push(section.callout);
      if (section.table) {
        section.table.forEach(row => speechParagraphs.push(row.join(". ")));
      }
    });
  }

  function populateVoiceList() {
    if (!("speechSynthesis" in window)) {
      $("#audioStatus").textContent = "Speech unavailable";
      return;
    }

    voices = speechSynthesis.getVoices();
    const indianVoices = voices.filter(voice => /^en-IN$/i.test(voice.lang));
    const options = indianVoices.length ? indianVoices : voices.filter(voice => /^en/i.test(voice.lang));

    $("#voiceSelect").innerHTML = options.length
      ? options.map((voice, index) =>
          `<option value="${voices.indexOf(voice)}">${escapeHTML(voice.name)} · ${escapeHTML(voice.lang)}</option>`
        ).join("")
      : `<option value="">Default device voice</option>`;
  }

  if ("speechSynthesis" in window) {
    populateVoiceList();
    speechSynthesis.onvoiceschanged = populateVoiceList;
  }

  function selectedVoice() {
    const index = Number($("#voiceSelect").value);
    return Number.isInteger(index) ? voices[index] || null : null;
  }

  function speakFrom(index) {
    if (!("speechSynthesis" in window)) {
      alert("This browser does not support speech synthesis.");
      return;
    }

    if (!speechParagraphs.length) {
      alert("Open a unit first, then select a paragraph to listen.");
      return;
    }

    speechIndex = Math.max(0, Math.min(index, speechParagraphs.length - 1));
    speechPaused = false;
    speechSynthesis.cancel();
    speakCurrent();
  }

  function speakCurrent() {
    if (speechIndex >= speechParagraphs.length) {
      $("#audioStatus").textContent = "Finished";
      $("#audioDetail").textContent = "You reached the end of this reading.";
      speechPaused = false;
      return;
    }

    const text = speechParagraphs[speechIndex];
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = "en-IN";
    currentUtterance.rate = Number($("#speechRate").value);
    currentUtterance.voice = selectedVoice();

    $("#audioStatus").textContent = "Reading";
    $("#audioDetail").textContent = `Paragraph ${speechIndex + 1} of ${speechParagraphs.length}`;
    $("#audioPlay").textContent = "Ⅱ";

    currentUtterance.onend = () => {
      if (!speechPaused) {
        speechIndex++;
        state.speechPosition = speechIndex;
        saveState();
        speakCurrent();
      }
    };

    currentUtterance.onerror = () => {
      $("#audioStatus").textContent = "Playback error";
      $("#audioPlay").textContent = "▶";
    };

    speechSynthesis.speak(currentUtterance);
  }

  $("#audioPlay").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;

    if (speechSynthesis.speaking && !speechSynthesis.paused) {
      speechSynthesis.pause();
      speechPaused = true;
      $("#audioPlay").textContent = "▶";
      $("#audioStatus").textContent = "Paused";
      return;
    }

    if (speechSynthesis.paused) {
      speechSynthesis.resume();
      speechPaused = false;
      $("#audioPlay").textContent = "Ⅱ";
      $("#audioStatus").textContent = "Reading";
      return;
    }

    if (speechParagraphs.length) speakFrom(speechIndex);
    else alert("Open a unit first to load its reading text.");
  });

  $("#audioStop").addEventListener("click", () => {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    speechPaused = false;
    $("#audioPlay").textContent = "▶";
    $("#audioStatus").textContent = "Stopped";
    $("#audioDetail").textContent = "Playback stopped.";
  });

  $("#audioNext").addEventListener("click", () => {
    if (speechParagraphs.length) speakFrom(speechIndex + 1);
  });

  $("#audioPrev").addEventListener("click", () => {
    if (speechParagraphs.length) speakFrom(Math.max(0, speechIndex - 1));
  });

  $("#audioClose").addEventListener("click", () => document.body.classList.add("audio-hidden"));

  /* Read selected/highlighted text */
  document.addEventListener("mouseup", () => {
    const selection = window.getSelection()?.toString().trim();
    if (!selection || selection.length < 2) return;

    $("#audioStatus").textContent = "Selection ready";
    $("#audioDetail").textContent = `${selection.length} characters selected`;
    speechParagraphs = [selection];
    speechIndex = 0;
  });

  /* -------------------------------------------------------
     FLASHCARDS
  ------------------------------------------------------- */

  let flashIndex = 0;
  let flashRevealed = false;

  function renderFlashcard() {
    const card = DATA.flashcards[flashIndex];
    if (!card) return;

    $("#flashUnit").textContent = `UNIT ${card[0]}`;
    $("#flashCount").textContent = `${flashIndex + 1} / ${DATA.flashcards.length}`;
    $("#flashKicker").textContent = flashRevealed ? "ANSWER" : "QUESTION";
    $("#flashText").textContent = flashRevealed ? card[2] : card[1];
    $("#flashHint").textContent = flashRevealed ? "Tap to see the question again" : "Tap to reveal answer";
  }

  $("#flashcard").addEventListener("click", () => {
    flashRevealed = !flashRevealed;
    if (flashRevealed) {
      state.flashSeen++;
      addXP(2);
    }
    renderFlashcard();
  });

  $("#flashNext").addEventListener("click", () => {
    flashIndex = (flashIndex + 1) % DATA.flashcards.length;
    flashRevealed = false;
    renderFlashcard();
  });

  $("#flashPrev").addEventListener("click", () => {
    flashIndex = (flashIndex - 1 + DATA.flashcards.length) % DATA.flashcards.length;
    flashRevealed = false;
    renderFlashcard();
  });

  /* -------------------------------------------------------
     QUIZZES, BOSS BATTLE AND MOCK TEST
  ------------------------------------------------------- */

  let activeQuestions = [];
  let questionIndex = 0;
  let selectedAnswer = null;
  let quizScore = 0;
  let quizMode = "quiz";
  let answeredCurrent = false;

  function setupBossSelect() {
    $("#bossUnit").innerHTML = DATA.units.map(unit =>
      `<option value="${unit.id}">Unit ${unit.id} · ${escapeHTML(unit.title)}</option>`
    ).join("");
  }

  function startQuestionSet(questions, mode, label) {
    activeQuestions = questions;
    questionIndex = 0;
    selectedAnswer = null;
    quizScore = 0;
    quizMode = mode;
    answeredCurrent = false;

    $("#quizLabel").textContent = label;
    $("#quizPanel").classList.add("show");
    renderQuestion();
    $("#quizPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderQuestion() {
    if (questionIndex >= activeQuestions.length) {
      finishQuiz();
      return;
    }

    const question = activeQuestions[questionIndex];
    selectedAnswer = null;
    answeredCurrent = false;

    $("#quizProgress").textContent = `${questionIndex + 1} / ${activeQuestions.length}`;
    $("#quizBar").style.width = `${(questionIndex / activeQuestions.length) * 100}%`;
    $("#questionText").textContent = question[1];
    $("#quizFeedback").textContent = "";
    $("#nextQuestion").disabled = true;
    $("#nextQuestion").textContent = questionIndex === activeQuestions.length - 1 ? "Finish challenge" : "Next question →";

    $("#answerList").innerHTML = question[2].map((answer, index) => `
      <button class="answer-option" data-answer="${index}">
        <strong>${String.fromCharCode(65 + index)}.</strong> ${escapeHTML(answer)}
      </button>
    `).join("");

    $$("#answerList [data-answer]").forEach(button => {
      button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer)));
    });
  }

  function chooseAnswer(index) {
    if (answeredCurrent) return;
    answeredCurrent = true;
    selectedAnswer = index;

    const question = activeQuestions[questionIndex];
    const isCorrect = index === question[3];

    state.answered++;

    if (isCorrect) {
      quizScore++;
      state.correct++;
      $("#quizFeedback").textContent = `Correct. ${question[4]}`;
      addXP(10);
    } else {
      $("#quizFeedback").textContent = `Not quite. ${question[4]}`;
      const mistake = {
        unit: question[0],
        question: question[1],
        correctAnswer: question[2][question[3]],
        explanation: question[4],
        questionId: question[1]
      };

      if (!state.mistakes.some(item => item.questionId === mistake.questionId)) {
        state.mistakes.push(mistake);
      }
      saveState();
    }

    $$("#answerList [data-answer]").forEach(button => {
      const answer = Number(button.dataset.answer);
      button.disabled = true;
      if (answer === question[3]) button.classList.add("correct");
      if (answer === index && !isCorrect) button.classList.add("wrong");
    });

    $("#nextQuestion").disabled = false;
  }

  function finishQuiz() {
    $("#quizBar").style.width = "100%";
    $("#quizProgress").textContent = "Complete";
    $("#questionText").textContent = `Challenge complete — ${quizScore} out of ${activeQuestions.length}.`;
    $("#answerList").innerHTML = `<p class="muted">You earned ${quizScore * 10} XP from correct answers. Review your mistakes below.</p>`;
    $("#quizFeedback").textContent = "Keep practising. Your mistakes are a revision guide.";
    $("#nextQuestion").disabled = true;

    if (quizMode === "boss" && quizScore / activeQuestions.length >= 0.7) {
      addXP(30);
    }
    if (quizMode === "mock") addXP(20);

    saveState();
  }

  $("#nextQuestion").addEventListener("click", () => {
    if (!answeredCurrent) return;
    questionIndex++;
    renderQuestion();
  });

  $("#quitQuiz").addEventListener("click", () => {
    $("#quizPanel").classList.remove("show");
  });

  $("#startQuiz").addEventListener("click", () => {
    const unit = DATA.units[0];
    const questions = DATA.questions.filter(question => question[0] === unit.id);
    startQuestionSet(questions, "quiz", `UNIT ${unit.id} · QUICK QUIZ`);
  });

  $("#startBoss").addEventListener("click", () => {
    const id = Number($("#bossUnit").value);
    const questions = DATA.questions.filter(question => question[0] === id);
    startQuestionSet(questions, "boss", `UNIT ${id} · BOSS BATTLE`);
  });

  $("#startMock").addEventListener("click", () => {
    startQuestionSet(DATA.questions, "mock", "FINAL MOCK TEST");
  });

  /* -------------------------------------------------------
     WEAKNESS DETECTOR
  ------------------------------------------------------- */

  function renderMistakes() {
    const list = $("#mistakesList");
    if (!list) return;

    if (!state.mistakes.length) {
      list.innerHTML = `<p class="muted">No mistakes saved yet. Complete a quiz to build your personal revision list.</p>`;
      return;
    }

    list.innerHTML = state.mistakes.map((mistake, index) => `
      <div class="mistake-item">
        <strong>Unit ${mistake.unit} · ${escapeHTML(mistake.question)}</strong>
        <small>Answer: ${escapeHTML(mistake.correctAnswer)}</small>
        <small>${escapeHTML(mistake.explanation)}</small>
      </div>
    `).join("");
  }

  $("#retryMistakes").addEventListener("click", () => {
    if (!state.mistakes.length) {
      alert("Your mistake list is empty. Try a quiz first.");
      return;
    }

    const retryQuestions = state.mistakes.map(mistake => {
      const original = DATA.questions.find(question => question[1] === mistake.questionId);
      return original;
    }).filter(Boolean);

    if (!retryQuestions.length) {
      alert("No retry questions are available.");
      return;
    }

    state.retried++;
    saveState();
    startQuestionSet(retryQuestions, "retry", "YOUR PERSONAL RETRY");
  });

  /* -------------------------------------------------------
     MIND MAPS
  ------------------------------------------------------- */

  let activeMap = 0;

  function renderMindmaps() {
    $("#mindmapTabs").innerHTML = DATA.maps.map((map, index) => `
      <button class="mindmap-tab ${index === activeMap ? "active" : ""}" data-map="${index}">
        Unit ${map.unit}
      </button>
    `).join("");

    $$("#mindmapTabs [data-map]").forEach(button => {
      button.addEventListener("click", () => {
        activeMap = Number(button.dataset.map);
        renderMindmaps();
      });
    });

    const map = DATA.maps[activeMap];
    const nodes = map.nodes;
    $("#mindmapCanvas").innerHTML = `
      <div class="map-node main">${escapeHTML(map.title)}<small>Central idea</small></div>
      ${nodes.slice(1).map((node, index) => `
        <button class="map-node" data-node="${index}">${escapeHTML(node)}</button>
      `).join("")}
    `;

    $$("#mindmapCanvas [data-node]").forEach(button => {
      button.addEventListener("click", () => {
        button.classList.toggle("main");
        button.style.background = button.classList.contains("main") ? "#8b75bb" : "";
        button.style.color = button.classList.contains("main") ? "white" : "";
      });
    });
  }

  /* -------------------------------------------------------
     OFFLINE DOUBT SEARCH
  ------------------------------------------------------- */

  function searchLocal(query) {
    const terms = query.toLowerCase().split(/\s+/).filter(word => word.length > 2);
    const results = [];

    DATA.units.forEach(unit => {
      unit.sections.forEach(section => {
        const text = [
          section.heading,
          ...(section.paragraphs || []),
          ...(section.bullets || []),
          section.callout || "",
          ...(section.table || []).flat()
        ].join(" ");

        const lower = text.toLowerCase();
        const score = terms.reduce((total, term) => total + (lower.includes(term) ? 1 : 0), 0);

        if (score > 0) {
          results.push({ unit: unit.id, heading: section.heading, text, score });
        }
      });
    });

    return results.sort((a, b) => b.score - a.score).slice(0, 7);
  }

  function showDoubtResults(query) {
    const results = searchLocal(query);
    if (!results.length) {
      $("#doubtResults").innerHTML = `<p class="muted">No matching section found in the local notes. Try a shorter or more specific keyword.</p>`;
      return;
    }

    $("#doubtResults").innerHTML = results.map(result => `
      <div class="doubt-result">
        <strong>Unit ${result.unit} · ${escapeHTML(result.heading)}</strong>
        <p>${escapeHTML(result.text.slice(0, 500))}${result.text.length > 500 ? "…" : ""}</p>
        <button class="listen-button" data-open-unit="${result.unit}">Open unit notes →</button>
      </div>
    `).join("");

    $$("[data-open-unit]").forEach(button => {
      button.addEventListener("click", () => openUnit(Number(button.dataset.openUnit)));
    });
  }

  $("#searchDoubt").addEventListener("click", () => {
    const query = $("#doubtInput").value.trim();
    if (!query) return;
    showDoubtResults(query);
  });

  $("#doubtInput").addEventListener("keydown", event => {
    if (event.key === "Enter") $("#searchDoubt").click();
  });

  $("#askOnline").addEventListener("click", async () => {
    const question = $("#doubtInput").value.trim();
    if (!question) {
      alert("Type your doubt first.");
      return;
    }

    $("#doubtResults").innerHTML = `<p class="muted">Connecting to the online assistant…</p>`;

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question })
      });

      if (!response.ok) throw new Error("Online assistant unavailable.");

      const data = await response.json();
      $("#doubtResults").innerHTML = `
        <div class="doubt-result">
          <strong>Online explanation</strong>
          <p>${escapeHTML(data.answer || "No answer was returned.")}</p>
        </div>
      `;
    } catch (error) {
      $("#doubtResults").innerHTML = `
        <p class="muted">Online help is unavailable right now. Check your internet connection and API setup. You can still use the offline search above.</p>
      `;
    }
  });

  /* -------------------------------------------------------
     ACHIEVEMENTS
  ------------------------------------------------------- */

  function renderAchievements() {
    const earnedState = {
      visited: state.visited,
      flashSeen: state.flashSeen,
      answered: state.answered,
      correct: state.correct,
      retried: state.retried,
      focusSessions: state.focusSessions,
      xp: state.xp
    };

    $("#achievementGrid").innerHTML = DATA.achievements.map(item => {
      const earned = item[3](earnedState);
      return `
        <article class="badge-card ${earned ? "earned" : ""}">
          <div class="badge-symbol">${item[2]}</div>
          <strong>${escapeHTML(item[0])}</strong>
          <p>${escapeHTML(item[1])}</p>
          <small>${earned ? "Achievement unlocked" : "Not unlocked yet"}</small>
        </article>
      `;
    }).join("");
  }

  /* -------------------------------------------------------
     FOCUS TIMER
  ------------------------------------------------------- */

  let timerDuration = 25 * 60;
  let timerRemaining = timerDuration;
  let timerInterval = null;
  let timerRunning = false;
  let activeTimerMode = "Focus";

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function renderTimer() {
    $("#timerDisplay").textContent = formatTime(timerRemaining);
    $("#timerStatus").textContent = timerRunning ? "YOU'RE IN THE ZONE" : "READY WHEN YOU ARE";
    $("#timerStart").textContent = timerRunning ? "Pause" : timerRemaining === timerDuration ? "Start focus" : "Resume";
  }

  function setTimer(minutes, mode) {
    clearInterval(timerInterval);
    timerRunning = false;
    activeTimerMode = mode;
    timerDuration = minutes * 60;
    timerRemaining = timerDuration;

    $$(".timer-mode button").forEach(button => {
      button.classList.toggle("active", Number(button.dataset.minutes) === minutes);
    });

    renderTimer();
  }

  $$(".timer-mode button").forEach(button => {
    button.addEventListener("click", () => {
      const minutes = Number(button.dataset.minutes);
      const mode = minutes === 25 ? "Focus" : minutes === 5 ? "Short break" : "Long break";
      setTimer(minutes, mode);
    });
  });

  $("#timerStart").addEventListener("click", () => {
    if (timerRunning) {
      clearInterval(timerInterval);
      timerRunning = false;
      renderTimer();
      return;
    }

    timerRunning = true;
    renderTimer();

    timerInterval = setInterval(() => {
      timerRemaining--;
      renderTimer();

      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;

        if (activeTimerMode === "Focus") {
          state.focusMinutes += Math.round(timerDuration / 60);
          state.focusSessions++;
          addXP(20);
        }

        saveState();
        renderTimer();
        alert(`${activeTimerMode} session complete!`);
      }
    }, 1000);
  });

  $("#timerReset").addEventListener("click", () => {
    setTimer(timerDuration / 60, activeTimerMode);
  });

  /* -------------------------------------------------------
     PRINTING
  ------------------------------------------------------- */

  $("#printButton").addEventListener("click", () => {
    showView("chapters");

    const notes = $("#notesPanel");
    notes.innerHTML = DATA.units.map((unit, index) => `
      <div class="print-unit">
        <div class="eyebrow">UNIT ${unit.id}</div>
        <h2>${escapeHTML(unit.title)}</h2>
        <p>${escapeHTML(unit.subtitle)}</p>
        ${unit.sections.map(renderSection).join("")}
      </div>
    `).join("");

    collectSpeechParagraphs();
    attachParagraphListeners();

    setTimeout(() => {
      window.print();
      openUnit(activeUnit);
    }, 250);
  });

  /* -------------------------------------------------------
     INITIALISE
  ------------------------------------------------------- */

  function init() {
    renderChapterList();
    renderDashboardUnits();
    renderFlashcard();
    setupBossSelect();
    renderMistakes();
    renderMindmaps();
    renderAchievements();
    updateDashboard();
    openUnit(1);
    showView("dashboard");

    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch(error => {
        console.warn("Service worker registration failed:", error);
      });
    }
  }

  init();
})();
