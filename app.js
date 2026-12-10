(() => {
  const STORAGE_KEY = "lsd_quiz_100_state_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // Fisher-Yates shuffle
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Xáo trộn đáp án: giữ nguyên vị trí D cho các câu có "Cả ba phương án..." để câu hỏi luôn hợp lý
  function buildShuffledQuestion(raw) {
    const tagged = raw.options.map((text, idx) => ({
      text,
      isCorrect: idx === raw.answer
    }));

    const lastText = tagged[tagged.length - 1].text;
    const pinLast = /cả ba phương án/i.test(lastText);

    let shuffledOptions;
    if (pinLast) {
      const firstThree = shuffleArray(tagged.slice(0, -1));
      shuffledOptions = [...firstThree, tagged[tagged.length - 1]];
    } else {
      shuffledOptions = shuffleArray(tagged);
    }

    const correctIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      id: raw.id,
      question: raw.question,
      options: shuffledOptions.map((opt) => opt.text),
      correctIndex,
      selectedIndex: null
    };
  }

  function createShuffledDeck(sourceList) {
    return shuffleArray(sourceList).map(buildShuffledQuestion);
  }

  // State
  let state = {
    deck: [],
    currentIndex: 0,
    viewMode: "single", // "single" | "list"
    filter: "all", // "all" | "unanswered" | "correct" | "wrong"
    isRetryMode: false,
    autoNext: false
  };

  let autoNextTimer = null;

  // DOM Elements
  const elStatAnswered = document.getElementById("stat-answered");
  const elStatCorrect = document.getElementById("stat-correct");
  const elStatWrong = document.getElementById("stat-wrong");
  const elProgressFill = document.getElementById("progress-fill");
  const elAccuracyBadge = document.getElementById("accuracy-badge");
  const elWrongCountBtn = document.getElementById("wrong-count-btn");

  const btnReshuffle = document.getElementById("btn-reshuffle");
  const btnRetryWrong = document.getElementById("btn-retry-wrong");
  const btnAllQuestions = document.getElementById("btn-all-questions");
  const btnModeSingle = document.getElementById("mode-single");
  const btnModeList = document.getElementById("mode-list");
  const chkAutoNext = document.getElementById("chk-auto-next");
  const elAutoNextWrap = document.getElementById("auto-next-wrap");

  const elModeBanner = document.getElementById("mode-banner");
  const elRetryTotal = document.getElementById("retry-total");

  const elSingleView = document.getElementById("single-view");
  const elListView = document.getElementById("list-view");

  const elQIndex = document.getElementById("q-index");
  const elQOrigin = document.getElementById("q-origin");
  const elQText = document.getElementById("q-text");
  const elOptionsList = document.getElementById("options-list");
  const elFeedbackBox = document.getElementById("feedback-box");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");

  const elQuestionGrid = document.getElementById("question-grid");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore storage quota errors
    }
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.deck) && parsed.deck.length > 0) {
          state = {
            ...state,
            ...parsed
          };
          if (state.currentIndex >= state.deck.length) {
            state.currentIndex = 0;
          }
          return true;
        }
      }
    } catch (_) {
      // ignore parse errors
    }
    return false;
  }

  function getStats() {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of state.deck) {
      if (q.selectedIndex !== null) {
        answered++;
        if (q.selectedIndex === q.correctIndex) correct++;
        else wrong++;
      }
    }
    return { total: state.deck.length, answered, correct, wrong };
  }

  function updateStatsUI() {
    const { total, answered, correct, wrong } = getStats();
    elStatAnswered.textContent = `${answered}/${total}`;
    elStatCorrect.textContent = String(correct);
    elStatWrong.textContent = String(wrong);
    elWrongCountBtn.textContent = String(wrong);
    btnRetryWrong.disabled = wrong === 0;

    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    elProgressFill.style.width = `${pct}%`;

    const acc = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    elAccuracyBadge.textContent = `${acc}% đúng`;

    if (state.isRetryMode) {
      elModeBanner.classList.remove("hidden");
      elRetryTotal.textContent = String(total);
      btnAllQuestions.classList.remove("hidden");
    } else {
      elModeBanner.classList.add("hidden");
      btnAllQuestions.classList.add("hidden");
    }
  }

  function buildOptionButton(q, optIdx, onSelect) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    const answered = q.selectedIndex !== null;
    const isSelected = q.selectedIndex === optIdx;
    const isCorrect = q.correctIndex === optIdx;

    let iconHtml = "";
    if (answered) {
      btn.disabled = true;
      if (isCorrect) {
        btn.classList.add("is-correct");
        iconHtml = `<span class="opt-icon">✓</span>`;
      } else if (isSelected && !isCorrect) {
        btn.classList.add("is-wrong");
        iconHtml = `<span class="opt-icon">✕</span>`;
      } else {
        btn.classList.add("is-dimmed");
      }
    }

    const letterSpan = document.createElement("span");
    letterSpan.className = "opt-letter";
    letterSpan.textContent = LETTERS[optIdx];

    const textSpan = document.createElement("span");
    textSpan.className = "opt-text";
    textSpan.textContent = q.options[optIdx];

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);

    if (iconHtml) {
      btn.insertAdjacentHTML("beforeend", iconHtml);
    }

    if (!answered) {
      btn.addEventListener("click", () => onSelect(optIdx));
    }

    return btn;
  }

  function renderFeedback(elBox, q) {
    if (q.selectedIndex === null) {
      elBox.className = "feedback-box hidden";
      elBox.innerHTML = "";
      return;
    }

    const isRight = q.selectedIndex === q.correctIndex;
    const correctLetter = LETTERS[q.correctIndex];
    const correctText = q.options[q.correctIndex];

    if (isRight) {
      elBox.className = "feedback-box correct";
      elBox.innerHTML = `<strong>Chính xác!</strong> Đáp án đúng là <strong>${correctLetter}</strong>.`;
    } else {
      elBox.className = "feedback-box wrong";
      elBox.innerHTML = `<strong>Sai rồi!</strong> Đáp án đúng là <strong>${correctLetter}.</strong> `;
      const span = document.createElement("span");
      span.textContent = correctText;
      elBox.appendChild(span);
    }
  }

  function handleAnswer(qIndex, optIdx) {
    const q = state.deck[qIndex];
    if (!q || q.selectedIndex !== null) return;

    q.selectedIndex = optIdx;
    saveState();
    updateStatsUI();
    renderGrid();

    if (state.viewMode === "single") {
      renderSingleQuestion();
      if (
        state.autoNext &&
        optIdx === q.correctIndex &&
        qIndex < state.deck.length - 1
      ) {
        clearTimeout(autoNextTimer);
        autoNextTimer = setTimeout(() => {
          state.currentIndex = qIndex + 1;
          saveState();
          renderSingleQuestion();
          renderGrid();
        }, 750);
      }
    } else {
      updateListCard(qIndex);
    }
  }

  function renderSingleQuestion() {
    const q = state.deck[state.currentIndex];
    if (!q) return;

    elQIndex.textContent = `Câu ${state.currentIndex + 1} / ${state.deck.length}`;
    elQOrigin.textContent = `Câu gốc #${q.id}`;
    elQText.textContent = q.question;

    elOptionsList.innerHTML = "";
    q.options.forEach((_, optIdx) => {
      const btn = buildOptionButton(q, optIdx, (chosen) =>
        handleAnswer(state.currentIndex, chosen)
      );
      elOptionsList.appendChild(btn);
    });

    renderFeedback(elFeedbackBox, q);

    btnPrev.disabled = state.currentIndex === 0;
    btnNext.disabled = state.currentIndex === state.deck.length - 1;
  }

  function createListCard(q, idx) {
    const card = document.createElement("article");
    card.className = "quiz-card";
    card.id = `list-q-${idx}`;

    const header = document.createElement("div");
    header.className = "card-header";
    header.innerHTML = `
      <span class="q-index">Câu ${idx + 1} / ${state.deck.length}</span>
      <span class="q-origin">Câu gốc #${q.id}</span>
    `;

    const title = document.createElement("h2");
    title.className = "q-text";
    title.textContent = q.question;

    const opts = document.createElement("div");
    opts.className = "options-list";
    q.options.forEach((_, optIdx) => {
      opts.appendChild(
        buildOptionButton(q, optIdx, (chosen) => handleAnswer(idx, chosen))
      );
    });

    const fb = document.createElement("div");
    renderFeedback(fb, q);

    card.appendChild(header);
    card.appendChild(title);
    card.appendChild(opts);
    card.appendChild(fb);
    return card;
  }

  function updateListCard(idx) {
    const existing = document.getElementById(`list-q-${idx}`);
    if (!existing) return;
    const replacement = createListCard(state.deck[idx], idx);
    existing.replaceWith(replacement);
  }

  function renderListView() {
    elListView.innerHTML = "";
    const frag = document.createDocumentFragment();
    state.deck.forEach((q, idx) => {
      frag.appendChild(createListCard(q, idx));
    });
    elListView.appendChild(frag);
  }

  function renderGrid() {
    elQuestionGrid.innerHTML = "";
    const frag = document.createDocumentFragment();

    state.deck.forEach((q, idx) => {
      const isAnswered = q.selectedIndex !== null;
      const isCorrect = isAnswered && q.selectedIndex === q.correctIndex;
      const isWrong = isAnswered && q.selectedIndex !== q.correctIndex;

      if (state.filter === "unanswered" && isAnswered) return;
      if (state.filter === "correct" && !isCorrect) return;
      if (state.filter === "wrong" && !isWrong) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-num";
      btn.textContent = String(idx + 1);
      btn.title = `Câu ${idx + 1} (Câu gốc #${q.id})`;

      if (isCorrect) btn.classList.add("is-correct");
      else if (isWrong) btn.classList.add("is-wrong");

      if (state.viewMode === "single" && idx === state.currentIndex) {
        btn.classList.add("is-current");
      }

      btn.addEventListener("click", () => {
        clearTimeout(autoNextTimer);
        state.currentIndex = idx;
        saveState();
        if (state.viewMode === "single") {
          renderSingleQuestion();
          renderGrid();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const target = document.getElementById(`list-q-${idx}`);
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      });

      frag.appendChild(btn);
    });

    if (!frag.childNodes.length) {
      const empty = document.createElement("div");
      empty.style.gridColumn = "1 / -1";
      empty.style.textAlign = "center";
      empty.style.fontSize = "13px";
      empty.style.color = "#64748b";
      empty.style.padding = "16px 0";
      empty.textContent = "Không có câu hỏi nào trong mục này.";
      frag.appendChild(empty);
    }

    elQuestionGrid.appendChild(frag);
  }

  function applyViewMode() {
    if (state.viewMode === "single") {
      btnModeSingle.classList.add("active");
      btnModeList.classList.remove("active");
      elSingleView.classList.remove("hidden");
      elListView.classList.add("hidden");
      elAutoNextWrap.classList.remove("hidden");
      renderSingleQuestion();
    } else {
      btnModeList.classList.add("active");
      btnModeSingle.classList.remove("active");
      elSingleView.classList.add("hidden");
      elListView.classList.remove("hidden");
      elAutoNextWrap.classList.add("hidden");
      renderListView();
    }
    renderGrid();
  }

  function startFullQuiz() {
    clearTimeout(autoNextTimer);
    state.deck = createShuffledDeck(QUESTIONS_DATA);
    state.currentIndex = 0;
    state.isRetryMode = false;
    state.filter = "all";
    syncFilterTabs();
    saveState();
    updateStatsUI();
    applyViewMode();
  }

  function startRetryWrongQuiz() {
    clearTimeout(autoNextTimer);
    const wrongIds = new Set(
      state.deck
        .filter((q) => q.selectedIndex !== null && q.selectedIndex !== q.correctIndex)
        .map((q) => q.id)
    );
    if (wrongIds.size === 0) return;

    const subset = QUESTIONS_DATA.filter((raw) => wrongIds.has(raw.id));
    state.deck = createShuffledDeck(subset);
    state.currentIndex = 0;
    state.isRetryMode = true;
    state.filter = "all";
    syncFilterTabs();
    saveState();
    updateStatsUI();
    applyViewMode();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncFilterTabs() {
    filterTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.filter === state.filter);
    });
  }

  // Event Listeners
  btnReshuffle.addEventListener("click", () => {
    const { answered } = getStats();
    if (answered > 0 && !confirm("Xáo trộn lại toàn bộ 100 câu và xóa kết quả hiện tại?")) {
      return;
    }
    startFullQuiz();
  });

  btnRetryWrong.addEventListener("click", startRetryWrongQuiz);
  btnAllQuestions.addEventListener("click", startFullQuiz);

  btnModeSingle.addEventListener("click", () => {
    state.viewMode = "single";
    saveState();
    applyViewMode();
  });

  btnModeList.addEventListener("click", () => {
    state.viewMode = "list";
    saveState();
    applyViewMode();
  });

  chkAutoNext.addEventListener("change", () => {
    state.autoNext = chkAutoNext.checked;
    saveState();
  });

  btnPrev.addEventListener("click", () => {
    clearTimeout(autoNextTimer);
    if (state.currentIndex > 0) {
      state.currentIndex--;
      saveState();
      renderSingleQuestion();
      renderGrid();
    }
  });

  btnNext.addEventListener("click", () => {
    clearTimeout(autoNextTimer);
    if (state.currentIndex < state.deck.length - 1) {
      state.currentIndex++;
      saveState();
      renderSingleQuestion();
      renderGrid();
    }
  });

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.filter = tab.dataset.filter;
      syncFilterTabs();
      saveState();
      renderGrid();
    });
  });

  // Keyboard shortcuts (chế độ từng câu)
  document.addEventListener("keydown", (e) => {
    if (state.viewMode !== "single") return;
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    const key = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (key in map) {
      handleAnswer(state.currentIndex, map[key]);
    } else if (e.key === "ArrowRight" || e.key === "Enter") {
      if (state.currentIndex < state.deck.length - 1) {
        clearTimeout(autoNextTimer);
        state.currentIndex++;
        saveState();
        renderSingleQuestion();
        renderGrid();
      }
    } else if (e.key === "ArrowLeft") {
      if (state.currentIndex > 0) {
        clearTimeout(autoNextTimer);
        state.currentIndex--;
        saveState();
        renderSingleQuestion();
        renderGrid();
      }
    }
  });

  // Init
  if (!loadState()) {
    state.deck = createShuffledDeck(QUESTIONS_DATA);
    saveState();
  }
  chkAutoNext.checked = Boolean(state.autoNext);
  syncFilterTabs();
  updateStatsUI();
  applyViewMode();
})();
