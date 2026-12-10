(() => {
  const STORAGE_KEY = "pdf_quiz_app_state_v3";
  const LETTERS = ["A", "B", "C", "D"];

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Xáo trộn đáp án: giữ nguyên vị trí cuối cho "Cả ba phương án..." / "Tất cả đều đúng..."
  function buildShuffledQuestion(raw) {
    const hasAnswer =
      raw.answer !== null &&
      raw.answer !== undefined &&
      raw.answer >= 0 &&
      raw.answer < raw.options.length;

    const tagged = raw.options.map((text, idx) => ({
      text,
      isCorrect: hasAnswer && idx === raw.answer
    }));

    const lastText = tagged[tagged.length - 1]?.text || "";
    const pinLast =
      tagged.length === 4 &&
      /(?:cả ba phương án|tất cả các phương án|tất cả đều đúng|all of the above)/i.test(lastText);

    let shuffledOptions;
    if (pinLast) {
      const firstThree = shuffleArray(tagged.slice(0, -1));
      shuffledOptions = [...firstThree, tagged[tagged.length - 1]];
    } else {
      shuffledOptions = shuffleArray(tagged);
    }

    const correctIndex = hasAnswer
      ? shuffledOptions.findIndex((opt) => opt.isCorrect)
      : null;

    return {
      id: raw.id,
      question: raw.question,
      options: shuffledOptions.map((opt) => opt.text),
      correctIndex,
      selectedIndex: null
    };
  }

  function sliceBankByRange(bank, fromNum, toNum) {
    const min = Math.max(1, Math.min(fromNum, toNum));
    const max = Math.min(bank.length, Math.max(fromNum, toNum));
    const byId = bank.filter((q) => q.id >= min && q.id <= max);
    if (byId.length > 0) return byId;
    return bank.slice(min - 1, max);
  }

  function createShuffledDeck(bank, fromNum, toNum) {
    const subset = sliceBankByRange(bank, fromNum, toNum);
    return shuffleArray(subset).map(buildShuffledQuestion);
  }

  // State
  let state = {
    sourceName: "",
    sourceBank: [],
    rangeFrom: 1,
    rangeTo: 100,
    deck: [],
    currentIndex: 0,
    viewMode: "single",
    filter: "all",
    isRetryMode: false,
    autoNext: true
  };

  let pendingImport = null;
  let autoNextTimer = null;

  // DOM Elements
  const elAppTitle = document.getElementById("app-title");
  const elSourceSubtitle = document.getElementById("source-subtitle");
  const elStatsBar = document.getElementById("stats-bar");
  const elQuizToolbar = document.getElementById("quiz-toolbar");
  const elEmptyState = document.getElementById("empty-state");
  const elQuizLayout = document.getElementById("quiz-layout");

  const elStatAnswered = document.getElementById("stat-answered");
  const elStatCorrect = document.getElementById("stat-correct");
  const elStatWrong = document.getElementById("stat-wrong");
  const elProgressFill = document.getElementById("progress-fill");
  const elAccuracyBadge = document.getElementById("accuracy-badge");
  const elWrongCountBtn = document.getElementById("wrong-count-btn");

  const btnHeroImport = document.getElementById("btn-hero-import");
  const btnOpenImport = document.getElementById("btn-open-import");
  const inputRangeFrom = document.getElementById("range-from");
  const inputRangeTo = document.getElementById("range-to");
  const btnApplyRange = document.getElementById("btn-apply-range");

  const btnReshuffle = document.getElementById("btn-reshuffle");
  const btnRetryWrong = document.getElementById("btn-retry-wrong");
  const btnAllQuestions = document.getElementById("btn-all-questions");
  const btnModeSingle = document.getElementById("mode-single");
  const btnModeList = document.getElementById("mode-list");
  const chkAutoNext = document.getElementById("chk-auto-next");
  const elAutoNextWrap = document.getElementById("auto-next-wrap");

  const elModeBanner = document.getElementById("mode-banner");
  const elRetryTotal = document.getElementById("retry-total");
  const elFinishBanner = document.getElementById("finish-banner");
  const elFinishTitle = document.getElementById("finish-title");
  const elFinishDetail = document.getElementById("finish-detail");
  const btnFinishRetryWrong = document.getElementById("btn-finish-retry-wrong");
  const elFinishWrongCount = document.getElementById("finish-wrong-count");
  const btnFinishReshuffle = document.getElementById("btn-finish-reshuffle");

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

  // Modal Elements
  const elPdfModal = document.getElementById("pdf-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const btnCancelModal = document.getElementById("btn-cancel-modal");
  const elDropzone = document.getElementById("pdf-dropzone");
  const inputPdfFile = document.getElementById("pdf-file-input");
  const elPdfStatus = document.getElementById("pdf-status");
  const elPdfConfig = document.getElementById("pdf-config");
  const elImportSummary = document.getElementById("import-summary");
  const inputModalFrom = document.getElementById("modal-range-from");
  const inputModalTo = document.getElementById("modal-range-to");
  const elModalRangeHint = document.getElementById("modal-range-hint");
  const inputModalAnswerKey = document.getElementById("modal-answer-key");
  const elKeyLiveStatus = document.getElementById("key-live-status");
  const btnStartImported = document.getElementById("btn-start-imported");

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore quota errors
    }
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return false;
      const parsed = JSON.parse(saved);
      if (
        !Array.isArray(parsed.sourceBank) ||
        parsed.sourceBank.length === 0 ||
        !Array.isArray(parsed.deck) ||
        parsed.deck.length === 0
      ) {
        return false;
      }
      state = { ...state, ...parsed };
      if (state.currentIndex >= state.deck.length) state.currentIndex = 0;
      return true;
    } catch (_) {
      return false;
    }
  }

  function hasQuizLoaded() {
    return Array.isArray(state.sourceBank) && state.sourceBank.length > 0 && state.deck.length > 0;
  }

  function syncAppVisibility() {
    const loaded = hasQuizLoaded();
    elEmptyState.classList.toggle("hidden", loaded);
    elQuizLayout.classList.toggle("hidden", !loaded);
    elQuizToolbar.classList.toggle("hidden", !loaded);
    elStatsBar.classList.toggle("hidden", !loaded);

    if (!loaded) {
      elAppTitle.textContent = "Ôn tập Trắc nghiệm PDF";
      elSourceSubtitle.textContent = "Import file PDF câu hỏi • Chọn phạm vi câu • Xáo trộn đề & đáp án";
    } else {
      syncToolbarInputs();
      updateStatsUI();
      applyViewMode();
    }
  }

  function getStats() {
    let answered = 0;
    let graded = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of state.deck) {
      if (q.selectedIndex !== null) {
        answered++;
        if (q.correctIndex !== null) {
          graded++;
          if (q.selectedIndex === q.correctIndex) correct++;
          else wrong++;
        }
      }
    }
    return { total: state.deck.length, answered, graded, correct, wrong };
  }

  function syncToolbarInputs() {
    const maxQ = state.sourceBank.length;
    inputRangeFrom.max = String(maxQ);
    inputRangeTo.max = String(maxQ);
    inputRangeFrom.value = String(state.rangeFrom);
    inputRangeTo.value = String(state.rangeTo);

    elAppTitle.textContent = state.sourceName.replace(/\.pdf$/i, "") || "Ôn tập Trắc nghiệm PDF";
    elSourceSubtitle.textContent = `${state.sourceName} (${maxQ} câu) • Đang làm câu ${state.rangeFrom}–${state.rangeTo} (đã xáo trộn)`;
  }

  function updateStatsUI() {
    const { total, answered, graded, correct, wrong } = getStats();
    elStatAnswered.textContent = `${answered}/${total}`;
    elStatCorrect.textContent = String(correct);
    elStatWrong.textContent = String(wrong);
    elWrongCountBtn.textContent = String(wrong);
    btnRetryWrong.disabled = wrong === 0;

    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    elProgressFill.style.width = `${pct}%`;

    const acc = graded > 0 ? Math.round((correct / graded) * 100) : 0;
    elAccuracyBadge.textContent = `${acc}% đúng`;

    if (state.isRetryMode) {
      elModeBanner.classList.remove("hidden");
      elRetryTotal.textContent = String(total);
      btnAllQuestions.classList.remove("hidden");
    } else {
      elModeBanner.classList.add("hidden");
      btnAllQuestions.classList.add("hidden");
    }

    // Hiện thẻ tổng kết khi đã làm xong tất cả các câu trong lượt
    if (total > 0 && answered === total) {
      elFinishBanner.classList.remove("hidden");
      if (wrong === 0) {
        elFinishTitle.textContent = "🎉 Xuất sắc! Bạn đã trả lời đúng tất cả!";
        elFinishDetail.textContent = `Đúng ${correct}/${graded} câu có đáp án (${acc}%).`;
        btnFinishRetryWrong.classList.add("hidden");
      } else {
        elFinishTitle.textContent = "🏁 Đã hoàn thành lượt ôn tập!";
        elFinishDetail.textContent = `Đúng ${correct} câu • Sai ${wrong} câu (${acc}%). Bấm bên cạnh để xáo trộn và làm lại riêng các câu sai.`;
        elFinishWrongCount.textContent = String(wrong);
        btnFinishRetryWrong.classList.remove("hidden");
      }
    } else {
      elFinishBanner.classList.add("hidden");
    }
  }

  function buildOptionButton(q, optIdx, onSelect) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    const answered = q.selectedIndex !== null;
    const isSelected = q.selectedIndex === optIdx;
    const hasKey = q.correctIndex !== null;
    const isCorrect = hasKey && q.correctIndex === optIdx;

    let iconHtml = "";
    if (answered) {
      btn.disabled = true;
      if (!hasKey) {
        if (isSelected) {
          btn.classList.add("is-neutral");
          iconHtml = `<span class="opt-icon">•</span>`;
        } else {
          btn.classList.add("is-dimmed");
        }
      } else if (isCorrect) {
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
    letterSpan.textContent = LETTERS[optIdx] || String(optIdx + 1);

    const textSpan = document.createElement("span");
    textSpan.className = "opt-text";
    textSpan.textContent = q.options[optIdx];

    btn.appendChild(letterSpan);
    btn.appendChild(textSpan);
    if (iconHtml) btn.insertAdjacentHTML("beforeend", iconHtml);

    if (!answered) {
      btn.addEventListener("click", () => onSelect(optIdx));
    }

    return btn;
  }

  function renderFeedback(elBox, q, qIndex) {
    if (q.selectedIndex === null) {
      elBox.className = "feedback-box hidden";
      elBox.innerHTML = "";
      return;
    }

    if (q.correctIndex === null) {
      elBox.className = "feedback-box neutral";
      elBox.innerHTML = `<span>Câu này chưa có đáp án sẵn trong PDF.</span>`;
      const markBtn = document.createElement("button");
      markBtn.type = "button";
      markBtn.className = "btn btn-secondary btn-sm";
      markBtn.textContent = `Đặt ${LETTERS[q.selectedIndex]} làm đáp án đúng`;
      markBtn.addEventListener("click", () => {
        q.correctIndex = q.selectedIndex;
        const chosenText = q.options[q.selectedIndex];
        const raw = state.sourceBank.find((item) => item.id === q.id);
        if (raw) {
          const origIdx = raw.options.indexOf(chosenText);
          if (origIdx !== -1) raw.answer = origIdx;
        }
        saveState();
        updateStatsUI();
        renderGrid();
        if (state.viewMode === "single") renderSingleQuestion();
        else updateListCard(qIndex);
      });
      elBox.appendChild(markBtn);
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
        q.correctIndex !== null &&
        optIdx === q.correctIndex &&
        qIndex < state.deck.length - 1
      ) {
        clearTimeout(autoNextTimer);
        autoNextTimer = setTimeout(() => {
          state.currentIndex = qIndex + 1;
          saveState();
          renderSingleQuestion();
          renderGrid();
        }, 450);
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

    renderFeedback(elFeedbackBox, q, state.currentIndex);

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
    renderFeedback(fb, q, idx);

    card.appendChild(header);
    card.appendChild(title);
    card.appendChild(opts);
    card.appendChild(fb);
    return card;
  }

  function updateListCard(idx) {
    const existing = document.getElementById(`list-q-${idx}`);
    if (!existing) return;
    existing.replaceWith(createListCard(state.deck[idx], idx));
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
      const isCorrect = isAnswered && q.correctIndex !== null && q.selectedIndex === q.correctIndex;
      const isWrong = isAnswered && q.correctIndex !== null && q.selectedIndex !== q.correctIndex;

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
          if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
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

  function startQuizWithRange(fromVal, toVal) {
    clearTimeout(autoNextTimer);
    const maxQ = state.sourceBank.length;
    if (!maxQ) return;
    let f = parseInt(fromVal, 10);
    let t = parseInt(toVal, 10);
    if (isNaN(f) || f < 1) f = 1;
    if (isNaN(t) || t > maxQ) t = maxQ;
    if (f > t) [f, t] = [t, f];
    if (f > maxQ) f = maxQ;

    state.rangeFrom = f;
    state.rangeTo = t;
    state.deck = createShuffledDeck(state.sourceBank, f, t);
    state.currentIndex = 0;
    state.isRetryMode = false;
    state.filter = "all";
    syncFilterTabs();
    saveState();
    syncAppVisibility();
  }

  function startRetryWrongQuiz() {
    clearTimeout(autoNextTimer);
    const wrongIds = new Set(
      state.deck
        .filter((q) => q.selectedIndex !== null && q.correctIndex !== null && q.selectedIndex !== q.correctIndex)
        .map((q) => q.id)
    );
    if (wrongIds.size === 0) return;

    const subset = state.sourceBank.filter((raw) => wrongIds.has(raw.id));
    state.deck = shuffleArray(subset).map(buildShuffledQuestion);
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

  // ===== PDF IMPORT MODAL =====
  function openModal() {
    pendingImport = null;
    inputPdfFile.value = "";
    elPdfStatus.className = "pdf-status hidden";
    elPdfStatus.textContent = "";
    elPdfConfig.classList.add("hidden");
    inputModalAnswerKey.value = "";
    elKeyLiveStatus.textContent = "";
    btnStartImported.disabled = true;
    elPdfModal.classList.remove("hidden");
  }

  function closeModal() {
    elPdfModal.classList.add("hidden");
  }

  function updateModalRangeHint() {
    if (!pendingImport) return;
    const maxQ = pendingImport.questions.length;
    let f = parseInt(inputModalFrom.value, 10) || 1;
    let t = parseInt(inputModalTo.value, 10) || maxQ;
    f = Math.max(1, Math.min(maxQ, f));
    t = Math.max(1, Math.min(maxQ, t));
    if (f > t) [f, t] = [t, f];
    const count = sliceBankByRange(pendingImport.questions, f, t).length;
    elModalRangeHint.textContent = `(${count} câu sẽ được xáo trộn)`;
  }

  function updateAnswerKeyPreview() {
    if (!pendingImport) return;
    const keyMap = window.PdfQuizParser.parseAnswerKeyText(
      inputModalAnswerKey.value,
      pendingImport.questions.length
    );
    const keyCount = Object.keys(keyMap).length;
    if (keyCount > 0) {
      elKeyLiveStatus.textContent = `✓ Đã nhận diện ${keyCount} đáp án từ bảng bạn dán.`;
    } else if (inputModalAnswerKey.value.trim()) {
      elKeyLiveStatus.textContent = "Chưa đúng định dạng (thử dạng: 1A 2B 3C hoặc ABCD...).";
    } else {
      elKeyLiveStatus.textContent = "";
    }
  }

  async function processSelectedPdf(file) {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      elPdfStatus.className = "pdf-status error";
      elPdfStatus.textContent = "Vui lòng chọn đúng file có đuôi .pdf";
      return;
    }

    elPdfConfig.classList.add("hidden");
    btnStartImported.disabled = true;
    elPdfStatus.className = "pdf-status";
    elPdfStatus.textContent = "Đang đọc file PDF...";

    try {
      const result = await window.PdfQuizParser.parsePdfFile(file, (curr, total) => {
        elPdfStatus.textContent = `Đang đọc trang ${curr} / ${total}...`;
      });

      if (!result.questions.length) {
        elPdfStatus.className = "pdf-status error";
        elPdfStatus.textContent =
          "Không tìm thấy câu hỏi dạng 'Câu 1. ... A. ... B. ...' trong PDF này (nếu PDF là ảnh scan thì cần OCR trước).";
        return;
      }

      pendingImport = result;
      elPdfStatus.classList.add("hidden");
      elPdfConfig.classList.remove("hidden");

      const totalQ = result.questions.length;
      const detected = result.detectedCount;
      const missing = totalQ - detected;

      let summaryHtml = `
        <div><strong>File:</strong> ${result.fileName} (${result.pageCount} trang)</div>
        <div><strong>Đã tách được:</strong> ${totalQ} câu hỏi • <strong>Tự nhận diện đáp án:</strong> ${detected}/${totalQ} câu</div>
      `;
      if (missing > 0) {
        summaryHtml += `
          <div class="warn-note">
            ⚠️ Có <strong>${missing} câu</strong> chưa được tô màu / đánh dấu đáp án trong PDF.
            Bạn có thể dán bảng đáp án vào ô bên dưới, hoặc vẫn làm bài bình thường rồi tự đánh dấu đáp án đúng khi ôn.
          </div>
        `;
      }
      elImportSummary.innerHTML = summaryHtml;

      inputModalFrom.min = "1";
      inputModalFrom.max = String(totalQ);
      inputModalTo.min = "1";
      inputModalTo.max = String(totalQ);
      inputModalFrom.value = "1";
      inputModalTo.value = String(totalQ);
      updateModalRangeHint();
      btnStartImported.disabled = false;
    } catch (err) {
      elPdfStatus.className = "pdf-status error";
      elPdfStatus.textContent = `Lỗi khi đọc PDF: ${err.message || err}`;
    }
  }

  // Event Listeners
  btnHeroImport.addEventListener("click", openModal);
  btnOpenImport.addEventListener("click", openModal);
  btnCloseModal.addEventListener("click", closeModal);
  btnCancelModal.addEventListener("click", closeModal);
  elPdfModal.addEventListener("click", (e) => {
    if (e.target === elPdfModal) closeModal();
  });

  inputPdfFile.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) processSelectedPdf(file);
  });

  elDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    elDropzone.classList.add("drag-over");
  });
  elDropzone.addEventListener("dragleave", () => {
    elDropzone.classList.remove("drag-over");
  });
  elDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    elDropzone.classList.remove("drag-over");
    const file = e.dataTransfer?.files?.[0];
    if (file) processSelectedPdf(file);
  });

  inputModalFrom.addEventListener("input", updateModalRangeHint);
  inputModalTo.addEventListener("input", updateModalRangeHint);
  inputModalAnswerKey.addEventListener("input", updateAnswerKeyPreview);

  btnStartImported.addEventListener("click", () => {
    if (!pendingImport) return;
    const keyMap = window.PdfQuizParser.parseAnswerKeyText(
      inputModalAnswerKey.value,
      pendingImport.questions.length
    );

    const merged = pendingImport.questions.map((q, idx) => {
      let ans = q.answer;
      if (q.id in keyMap) ans = keyMap[q.id];
      else if (idx + 1 in keyMap) ans = keyMap[idx + 1];
      return {
        id: q.id,
        question: q.question,
        options: q.options,
        answer: ans !== null && ans < q.options.length ? ans : null
      };
    });

    state.sourceName = pendingImport.fileName;
    state.sourceBank = merged;
    closeModal();
    startQuizWithRange(inputModalFrom.value, inputModalTo.value);
  });

  btnApplyRange.addEventListener("click", () => {
    const { answered } = getStats();
    if (answered > 0 && !confirm("Đổi phạm vi câu hỏi và xáo trộn lại đề mới?")) return;
    startQuizWithRange(inputRangeFrom.value, inputRangeTo.value);
  });

  btnReshuffle.addEventListener("click", () => {
    const { answered } = getStats();
    if (state.isRetryMode) {
      if (answered > 0 && !confirm("Xáo trộn lại các câu trong lượt ôn câu sai hiện tại?")) return;
      const currentIds = new Set(state.deck.map((q) => q.id));
      const subset = state.sourceBank.filter((raw) => currentIds.has(raw.id));
      state.deck = shuffleArray(subset).map(buildShuffledQuestion);
      state.currentIndex = 0;
      state.filter = "all";
      syncFilterTabs();
      saveState();
      updateStatsUI();
      applyViewMode();
      return;
    }
    if (answered > 0 && !confirm("Xáo trộn lại đề trong phạm vi hiện tại và xóa kết quả cũ?")) return;
    startQuizWithRange(state.rangeFrom, state.rangeTo);
  });

  btnRetryWrong.addEventListener("click", startRetryWrongQuiz);
  btnFinishRetryWrong.addEventListener("click", startRetryWrongQuiz);
  btnFinishReshuffle.addEventListener("click", () => startQuizWithRange(state.rangeFrom, state.rangeTo));
  btnAllQuestions.addEventListener("click", () => startQuizWithRange(state.rangeFrom, state.rangeTo));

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

  document.addEventListener("keydown", (e) => {
    if (!elPdfModal.classList.contains("hidden")) {
      if (e.key === "Escape") closeModal();
      return;
    }
    if (!hasQuizLoaded() || state.viewMode !== "single") return;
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
  loadState();
  chkAutoNext.checked = Boolean(state.autoNext);
  syncFilterTabs();
  syncAppVisibility();
})();
