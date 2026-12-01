(function () {
  "use strict";

  const DATA = window.APP_DATA;
  const STORAGE_KEY = "atmega128_cram_master_v1";
  const TOTAL_SECONDS = 4 * 3600; // 4시간 = 14,400초

  // =========================================================================
  // 상태 관리 (localStorage 영구 저장)
  // =========================================================================
  function loadState() {
    const fallback = {
      tasks: {},
      drillsPassed: {},
      quizAnswers: {},
      fcMastered: {},
      remainingSec: TOTAL_SECONDS,
      theme: "dark"
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      return Object.assign(fallback, JSON.parse(raw));
    } catch (_) {
      return fallback;
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // =========================================================================
  // 유틸리티: 토스트, 복사, C 구문 강조
  // =========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function copyCode(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast("코드를 클립보드에 복사했습니다!"),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("코드를 클립보드에 복사했습니다!");
    } catch (_) {
      showToast("복사에 실패했습니다. 직접 드래그해 복사해주세요.");
    }
    document.body.removeChild(ta);
  }

  function highlightC(code) {
    const esc = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const regex = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(#(?:define|include)\b)|(&lt;[a-zA-Z0-9_\/\.]+&gt;)|\b(volatile|unsigned|char|int|void|while|for|if|else|return)\b|\b(F_CPU|DDRA|DDRB|DDRC|DDRF|PORTA|PORTB|PORTC|PORTF|TCCR0|TCNT0|OCR0|TIMSK|TOIE0|OCIE0|CS02|CS01|CS00|TIMER0_OVF_vect|ADMUX|ADCSRA|ADCW|REFS0|REFS1|ADLAR|ADEN|ADIE|ADSC|ADFR|ADIF|ADPS2|ADPS1|ADPS0|ADC_vect|ASSR|TCCR1A|TCCR1B|TCCR1C|OCR1AL|OCR1BL|OCR1CL|OCR1A|OCR1B|OCR1C)\b|\b(main|_delay_ms|ISR|sei|Segment)\b|\b(0x[0-9A-Fa-f]+|0b[01]+|\d+UL|\d+)\b/g;
    return esc.replace(regex, (m, cmt, pre, hdr, kw, reg, fn, num) => {
      if (cmt) return `<span class="tok-comment">${cmt}</span>`;
      if (pre) return `<span class="tok-preproc">${pre}</span>`;
      if (hdr) return `<span class="tok-header">${hdr}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (reg) return `<span class="tok-reg">${reg}</span>`;
      if (fn) return `<span class="tok-fn">${fn}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return m;
    });
  }

  // =========================================================================
  // 테마 전환
  // =========================================================================
  const btnTheme = document.getElementById("btn-theme-toggle");
  function applyTheme() {
    document.body.classList.toggle("light", state.theme === "light");
    btnTheme.textContent = state.theme === "light" ? "🌙" : "☀️";
  }
  btnTheme.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    applyTheme();
    saveState();
  });
  applyTheme();

  // =========================================================================
  // 4시간 벼락치기 타이머
  // =========================================================================
  const timerDisplay = document.getElementById("timer-display");
  const timerPhase = document.getElementById("timer-phase");
  const btnTimerToggle = document.getElementById("btn-timer-toggle");
  const btnTimerReset = document.getElementById("btn-timer-reset");
  let timerInterval = null;

  function renderTimer() {
    const s = Math.max(0, state.remainingSec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    timerDisplay.textContent =
      String(h).padStart(2, "0") + ":" +
      String(m).padStart(2, "0") + ":" +
      String(sec).padStart(2, "0");

    const elapsed = TOTAL_SECONDS - s;
    if (elapsed < 3600) timerPhase.textContent = "1교시 · Timer0/FND";
    else if (elapsed < 7200) timerPhase.textContent = "2교시 · ADC/CdS";
    else if (elapsed < 10800) timerPhase.textContent = "3교시 · PWM/LED/Relay";
    else if (s > 0) timerPhase.textContent = "4교시 · 통합코드/퀴즈";
    else timerPhase.textContent = "4시간 완료! 🎉";
  }

  btnTimerToggle.addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btnTimerToggle.textContent = "재개";
    } else {
      if (state.remainingSec <= 0) state.remainingSec = TOTAL_SECONDS;
      timerInterval = setInterval(() => {
        if (state.remainingSec > 0) {
          state.remainingSec--;
          renderTimer();
          if (state.remainingSec % 5 === 0) saveState();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          btnTimerToggle.textContent = "시작";
          showToast("4시간 벼락치기 타이머가 종료되었습니다! 최종 모의고사로 마무리하세요!");
        }
      }, 1000);
      btnTimerToggle.textContent = "일시정지";
    }
  });

  btnTimerReset.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    state.remainingSec = TOTAL_SECONDS;
    btnTimerToggle.textContent = "시작";
    renderTimer();
    saveState();
    showToast("4시간 타이머를 초기화했습니다.");
  });
  renderTimer();

  // =========================================================================
  // 메인 탭 전환
  // =========================================================================
  const navTabs = document.querySelectorAll(".nav-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabName) {
    navTabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabName));
    tabPanels.forEach((panel) => panel.classList.toggle("active", panel.id === "tab-" + tabName));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // =========================================================================
  // 통계 & TAB 1: 4시간 로드맵 + 치트시트
  // =========================================================================
  function updateStats() {
    const totalTasks = DATA.hours.reduce((acc, h) => acc + h.tasks.length, 0);
    const doneTasks = Object.values(state.tasks).filter(Boolean).length;

    const totalDrills = DATA.drills.length;
    const passedDrills = Object.values(state.drillsPassed).filter(Boolean).length;

    const totalQuiz = DATA.quizzes.length;
    let correctQuiz = 0;
    let wrongQuiz = 0;
    DATA.quizzes.forEach((q) => {
      if (state.quizAnswers[q.id] !== undefined) {
        if (state.quizAnswers[q.id] === q.ans) correctQuiz++;
        else wrongQuiz++;
      }
    });

    const mastery = Math.round(
      ((doneTasks / totalTasks) * 0.4 +
        (passedDrills / totalDrills) * 0.3 +
        (correctQuiz / totalQuiz) * 0.3) * 100
    );

    document.getElementById("stat-mastery").textContent = mastery + "%";
    document.getElementById("stat-mastery-bar").style.width = mastery + "%";
    document.getElementById("stat-tasks").textContent = `${doneTasks} / ${totalTasks}`;
    document.getElementById("stat-drills").textContent = `${passedDrills} / ${totalDrills}`;
    document.getElementById("stat-quiz").textContent = `${correctQuiz} / ${totalQuiz}`;
    document.getElementById("stat-wrong-hint").textContent = `오답노트: ${wrongQuiz}문제`;

    const btnWrong = document.getElementById("btn-filter-wrong");
    if (btnWrong) btnWrong.textContent = `오답노트 (${wrongQuiz})`;
  }

  function renderRoadmap() {
    const grid = document.getElementById("hours-grid");
    grid.innerHTML = "";

    DATA.hours.forEach((h) => {
      const card = document.createElement("article");
      card.className = `hour-card c-${h.color}`;

      const doneCount = h.tasks.filter((t) => state.tasks[t.id]).length;
      const tasksHtml = h.tasks
        .map((t) => {
          const checked = !!state.tasks[t.id];
          return `
            <label class="task-item ${checked ? "done" : ""}">
              <input type="checkbox" data-task-id="${t.id}" ${checked ? "checked" : ""} />
              <span class="task-text">${t.text}</span>
              <span class="task-mins">${t.mins}분</span>
            </label>`;
        })
        .join("");

      card.innerHTML = `
        <div class="hour-top">
          <span class="badge badge-${h.color}">${h.hourNum}교시 · ${h.timeRange}</span>
          <span class="task-mins">${doneCount}/${h.tasks.length} 완료</span>
        </div>
        <h3 class="hour-title">${h.title}</h3>
        <p class="hour-goal">${h.goal}</p>
        <div class="task-list">${tasksHtml}</div>
        <div class="hour-actions">
          <button type="button" class="btn btn-primary btn-sm" data-jump-theory="${h.moduleId}">📘 이론/코드 보기</button>
          <button type="button" class="btn btn-ghost btn-sm" data-jump-tab="simulator">🎛️ 시뮬레이터</button>
          <button type="button" class="btn btn-ghost btn-sm" data-jump-tab="drill">⌨️ 빈칸 드릴</button>
        </div>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll("input[data-task-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        state.tasks[cb.dataset.taskId] = cb.checked;
        saveState();
        renderRoadmap();
        updateStats();
      });
    });

    grid.querySelectorAll("[data-jump-theory]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTheoryUnit = btn.dataset.jumpTheory;
        renderTheory();
        switchTab("theory");
      });
    });

    grid.querySelectorAll("[data-jump-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
    });
  }

  function renderCheatSheet() {
    const grid = document.getElementById("cheatsheet-grid");
    grid.innerHTML = DATA.cheatSheet
      .map(
        (c) => `
      <div class="cheat-card">
        <h3>${c.title}</h3>
        <ul>${c.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (!confirm("로드맵 체크, 드릴, 퀴즈 기록을 모두 초기화할까요?")) return;
    state.tasks = {};
    state.drillsPassed = {};
    state.quizAnswers = {};
    state.fcMastered = {};
    saveState();
    renderRoadmap();
    renderDrillTabs();
    renderQuizList();
    renderFlashcard();
    updateStats();
    showToast("모든 학습 기록을 초기화했습니다.");
  });

  // =========================================================================
  // TAB 2: 핵심 이론, 인터랙티브 레지스터 빌더 & 전체 소스코드
  // =========================================================================
  let currentTheoryUnit = "timer8";
  const regValues = {};
  Object.keys(DATA.registers).forEach((k) => {
    regValues[k] = DATA.registers[k].defaultVal;
  });

  function formatBitShiftExpr(regDef, val) {
    const parts = [];
    regDef.bits.forEach((b) => {
      if (((val >> b.bit) & 1) && b.name !== "-") {
        parts.push(`(1 << ${b.name})`);
      }
    });
    return parts.length ? parts.join(" | ") : "0x00";
  }

  function renderRegisterBuilderHtml(regKey) {
    const reg = DATA.registers[regKey];
    const val = regValues[regKey];
    const bin = "0b" + val.toString(2).padStart(8, "0");
    const hex = "0x" + val.toString(16).toUpperCase().padStart(2, "0");
    const shiftExpr = formatBitShiftExpr(reg, val);

    const cells = reg.bits
      .map((b) => {
        const isOn = (val >> b.bit) & 1;
        return `
          <div class="bit-cell ${isOn ? "on" : ""}" data-reg="${regKey}" data-bit="${b.bit}" title="${b.desc}">
            <span class="bit-num">Bit ${b.bit}</span>
            <span class="bit-name">${b.name}</span>
            <span class="bit-val">${isOn}</span>
          </div>`;
      })
      .join("");

    return `
      <div class="reg-builder" id="reg-box-${regKey}">
        <div class="reg-builder-head">
          <div>
            <div class="reg-builder-title">🔧 ${reg.name} 인터랙티브 레지스터 빌더</div>
            <div class="reg-builder-sub">${reg.subtitle} (비트를 클릭해 0/1 전환)</div>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-reg-reset="${regKey}">실습 기본값 복원</button>
        </div>
        <div class="reg-bits-grid">${cells}</div>
        <div class="reg-output-bar">
          <code>${reg.name} = ${hex};</code>
          <code>${bin}</code>
          <code>${shiftExpr}</code>
          <span class="reg-decode">${reg.decode(val)}</span>
        </div>
      </div>`;
  }

  function renderTheory() {
    document.querySelectorAll("#theory-unit-bar .pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.unit === currentTheoryUnit);
    });

    const mod = DATA.modules.find((m) => m.id === currentTheoryUnit) || DATA.modules[0];
    const container = document.getElementById("theory-content");

    const summaryHtml = mod.summaryCards
      .map(
        (c) => `
      <div class="summary-card">
        <span class="badge badge-${mod.color}">${c.tag}</span>
        <h4>${c.title}</h4>
        <p>${c.body}</p>
      </div>`
      )
      .join("");

    const trapsHtml = `
      <div class="trap-box">
        <h4>⚠️ 시험·실습 최빈출 함정 체크</h4>
        <ul>${mod.traps.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>`;

    const regsHtml = mod.registerKeys.map((rk) => renderRegisterBuilderHtml(rk)).join("");

    const codesHtml = mod.codeFiles
      .map(
        (cf, idx) => `
      <div class="code-card">
        <div class="code-header">
          <div class="code-meta">
            <span class="code-filename">${cf.filename} · <small style="color:#38bdf8">${cf.source}</small></span>
            <span class="code-desc">${cf.desc}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-copy-code="${idx}">코드 복사</button>
        </div>
        <pre class="code-pre"><code>${highlightC(cf.code)}</code></pre>
      </div>`
      )
      .join("");

    container.innerHTML = `
      <div class="section-header-row">
        <div>
          <span class="badge badge-${mod.color}">${mod.badge}</span>
          <h2 class="section-title" style="margin-top:6px;">${mod.title}</h2>
        </div>
      </div>
      <div class="summary-grid">${summaryHtml}</div>
      ${trapsHtml}
      ${regsHtml}
      <h3 class="section-title" style="margin: 22px 0 12px;">💻 제공 원본 C 실습 코드</h3>
      ${codesHtml}
    `;

    // 비트 클릭 이벤트
    container.querySelectorAll(".bit-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        const rk = cell.dataset.reg;
        const bit = Number(cell.dataset.bit);
        regValues[rk] ^= 1 << bit;
        renderTheory();
      });
    });

    container.querySelectorAll("[data-reg-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rk = btn.dataset.regReset;
        regValues[rk] = DATA.registers[rk].defaultVal;
        renderTheory();
      });
    });

    container.querySelectorAll("[data-copy-code]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cf = mod.codeFiles[Number(btn.dataset.copyCode)];
        copyCode(cf.code);
      });
    });
  }

  document.querySelectorAll("#theory-unit-bar .pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTheoryUnit = btn.dataset.unit;
      renderTheory();
    });
  });

  // =========================================================================
  // TAB 3: 가상 보드 시뮬레이터
  // =========================================================================
  // --- Lab 1: Timer0 & FND ---
  const F_CPU = 14745600;
  const selPrescaler = document.getElementById("sim-t0-prescaler");
  const sliderTcnt = document.getElementById("sim-t0-tcnt");
  const csCodeMap = {
    1: "001 (1분주)",
    8: "010 (8분주)",
    32: "011 (32분주)",
    64: "100 (64분주)",
    128: "101 (128분주)",
    256: "110 (256분주)",
    1024: "111 (1024분주)"
  };

  function updateTimer0Calc() {
    const pre = Number(selPrescaler.value);
    const tcnt = Number(sliderTcnt.value);
    const ticks = 256 - tcnt;
    const timerFreq = F_CPU / pre;
    const ovfMs = (ticks / timerFreq) * 1000;
    const perSec = Math.round(1000 / ovfMs);

    document.getElementById("sim-t0-cs-code").textContent = csCodeMap[pre];
    document.getElementById("sim-t0-tcnt-val").textContent = `${tcnt} (카운트: ${ticks}틱)`;
    document.getElementById("sim-t0-result").innerHTML = `
      • 타이머 클럭: <code>${timerFreq.toLocaleString(undefined, { maximumFractionDigits: 1 })} Hz</code> (1틱 = ${(1000000 / timerFreq).toFixed(2)} µs)<br>
      • 1회 오버플로우 주기: <strong>${ovfMs.toFixed(3)} ms</strong> (${tcnt} → 255 → 0, 총 ${ticks}틱)<br>
      • 1초를 만들기 위한 인터럽트 횟수: 약 <strong>${perSec.toLocaleString()}회</strong>
      ${pre === 1024 && tcnt === 242 ? '<br><span style="color:#34d399;font-weight:700;">✓ 실습 정답 세팅! (약 1ms × 1000회 = 1초)</span>' : ""}
    `;
  }
  selPrescaler.addEventListener("change", updateTimer0Calc);
  sliderTcnt.addEventListener("input", updateTimer0Calc);
  updateTimer0Calc();

  let fndVal = 0;
  let fndTimer = null;
  function renderFnd() {
    const s = String(fndVal % 10000).padStart(4, "0");
    document.getElementById("fnd-d3").textContent = s[0];
    document.getElementById("fnd-d2").textContent = s[1];
    document.getElementById("fnd-d1").textContent = s[2];
    document.getElementById("fnd-d0").textContent = s[3];
  }
  const btnFndRun = document.getElementById("btn-fnd-run");
  btnFndRun.addEventListener("click", () => {
    if (fndTimer) {
      clearInterval(fndTimer);
      fndTimer = null;
      btnFndRun.textContent = "▶ 1초 카운터 시작";
    } else {
      fndTimer = setInterval(() => {
        fndVal = (fndVal + 1) % 10000;
        renderFnd();
      }, 1000);
      btnFndRun.textContent = "⏸ 정지";
    }
  });
  document.getElementById("btn-fnd-reset").addEventListener("click", () => {
    fndVal = 0;
    renderFnd();
  });

  // --- Lab 2: Full Color LED ---
  let ledMode = "digital";
  const digitalPins = { b: 1, g: 1, r: 1 }; // Active-LOW: 1=OFF, 0=ON

  const DIGITAL_PRESETS = [
    { name: "검정(OFF)", b: 1, g: 1, r: 1, hex: "#1e293b" },
    { name: "파랑", b: 0, g: 1, r: 1, hex: "#3b82f6" },
    { name: "초록", b: 1, g: 0, r: 1, hex: "#22c55e" },
    { name: "빨강", b: 1, g: 1, r: 0, hex: "#ef4444" },
    { name: "청록", b: 0, g: 0, r: 1, hex: "#06b6d4" },
    { name: "자홍", b: 0, g: 1, r: 0, hex: "#d946ef" },
    { name: "노랑", b: 1, g: 0, r: 0, hex: "#eab308" },
    { name: "흰색", b: 0, g: 0, r: 0, hex: "#ffffff" }
  ];

  const PWM_PRESETS = [
    { name: "Green Yellow", r: 163, g: 191, b: 64 },
    { name: "Orange Red", r: 255, g: 69, b: 0 },
    { name: "Forest Green", r: 34, g: 139, b: 34 },
    { name: "Sky Blue", r: 135, g: 206, b: 235 },
    { name: "Purple", r: 128, g: 0, b: 128 }
  ];

  function updateLedSim() {
    const bulb = document.getElementById("sim-led-bulb");
    const nameEl = document.getElementById("sim-led-name");
    const codeEl = document.getElementById("sim-led-code");

    if (ledMode === "digital") {
      const rOn = digitalPins.r === 0;
      const gOn = digitalPins.g === 0;
      const bOn = digitalPins.b === 0;
      const r = rOn ? 255 : 0;
      const g = gOn ? 255 : 0;
      const b = bOn ? 255 : 0;

      const match = DIGITAL_PRESETS.find((p) => p.b === digitalPins.b && p.g === digitalPins.g && p.r === digitalPins.r);
      const binStr = `0b${digitalPins.b}${digitalPins.g}${digitalPins.r}00000`;
      nameEl.textContent = match ? match.name : "";
      codeEl.textContent = `PORTB = ${binStr};`;

      if (r === 0 && g === 0 && b === 0) {
        bulb.style.background = "#1e293b";
        bulb.style.boxShadow = "none";
      } else {
        bulb.style.background = `rgb(${r},${g},${b})`;
        bulb.style.boxShadow = `0 0 28px rgba(${r},${g},${b},0.85)`;
      }

      ["b", "g", "r"].forEach((k) => {
        const id = k === "b" ? "toggle-pb7" : k === "g" ? "toggle-pb6" : "toggle-pb5";
        const btn = document.getElementById(id);
        const isOn = digitalPins[k] === 0;
        btn.classList.toggle("on", isOn);
        btn.classList.toggle("off", !isOn);
        btn.querySelector(".pin-val").textContent = isOn ? "0 (ON)" : "1 (OFF)";
      });
    } else {
      const r = Number(document.getElementById("pwm-r").value);
      const g = Number(document.getElementById("pwm-g").value);
      const b = Number(document.getElementById("pwm-b").value);
      document.getElementById("pwm-r-val").textContent = r;
      document.getElementById("pwm-g-val").textContent = g;
      document.getElementById("pwm-b-val").textContent = b;

      const match = PWM_PRESETS.find((p) => p.r === r && p.g === g && p.b === b);
      nameEl.textContent = match ? `${match.name} (RGB ${r}, ${g}, ${b})` : `RGB (${r}, ${g}, ${b})`;
      codeEl.textContent = `OCR1AL=${r}; OCR1BL=${g}; OCR1CL=${b};`;

      if (r === 0 && g === 0 && b === 0) {
        bulb.style.background = "#1e293b";
        bulb.style.boxShadow = "none";
      } else {
        bulb.style.background = `rgb(${r},${g},${b})`;
        bulb.style.boxShadow = `0 0 28px rgba(${r},${g},${b},0.85)`;
      }
    }
  }

  document.querySelectorAll("[data-led-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ledMode = btn.dataset.ledMode;
      document.querySelectorAll("[data-led-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("led-digital-controls").style.display = ledMode === "digital" ? "block" : "none";
      document.getElementById("led-pwm-controls").style.display = ledMode === "pwm" ? "block" : "none";
      updateLedSim();
    });
  });

  document.querySelectorAll(".pin-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.pin;
      digitalPins[k] = digitalPins[k] === 1 ? 0 : 1;
      updateLedSim();
    });
  });

  const digPresetsEl = document.getElementById("digital-presets");
  DIGITAL_PRESETS.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "preset-btn";
    b.innerHTML = `<span class="swatch" style="background:${p.hex}"></span>${p.name}`;
    b.addEventListener("click", () => {
      digitalPins.b = p.b;
      digitalPins.g = p.g;
      digitalPins.r = p.r;
      updateLedSim();
    });
    digPresetsEl.appendChild(b);
  });

  const pwmPresetsEl = document.getElementById("pwm-presets");
  PWM_PRESETS.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "preset-btn";
    b.innerHTML = `<span class="swatch" style="background:rgb(${p.r},${p.g},${p.b})"></span>${p.name}`;
    b.addEventListener("click", () => {
      document.getElementById("pwm-r").value = p.r;
      document.getElementById("pwm-g").value = p.g;
      document.getElementById("pwm-b").value = p.b;
      updateLedSim();
    });
    pwmPresetsEl.appendChild(b);
  });

  ["pwm-r", "pwm-g", "pwm-b"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateLedSim);
  });
  updateLedSim();

  // --- Lab 3: Integrated CdS + LED + Mini Fan ---
  let intMode = "raw";
  const intSlider = document.getElementById("int-adc-slider");

  function updateIntegratedSim() {
    const adc = Number(intSlider.value);
    document.getElementById("int-adc-val").textContent = `${adc} / 1023`;

    let r, g, b, fanOn, condLabel, colorLabel;
    if (intMode === "raw") {
      if (adc >= 600) {
        r = 255; g = 0; b = 0; fanOn = false;
        condLabel = "adc_data >= 600 (어두움 → 빨간 LED + 팬 중지)";
        colorLabel = "빨간색 (255, 0, 0)";
      } else {
        r = 255; g = 255; b = 255; fanOn = true;
        condLabel = "adc_data < 600 (밝음 → 흰색 LED + 팬 작동)";
        colorLabel = "흰색 (255, 255, 255)";
      }
    } else {
      if (adc >= 500) {
        r = 255; g = 0; b = 0; fanOn = false;
        condLabel = "adc_data >= 500 (웹가이드 밝음 → Red ON + 팬 OFF)";
        colorLabel = "Red (255, 0, 0)";
      } else {
        r = 0; g = 255; b = 0; fanOn = true;
        condLabel = "adc_data < 500 (웹가이드 어두움 → Green ON + 팬 ON)";
        colorLabel = "Green (0, 255, 0)";
      }
    }

    const bulb = document.getElementById("int-led-bulb");
    bulb.style.background = `rgb(${r},${g},${b})`;
    bulb.style.boxShadow = `0 0 26px rgba(${r},${g},${b},0.85)`;
    document.getElementById("int-led-status").textContent = colorLabel;

    const relayBox = document.getElementById("int-relay-box");
    relayBox.classList.toggle("closed", fanOn);
    relayBox.querySelector(".relay-contact").textContent = fanOn ? "ON" : "OFF";
    document.getElementById("int-relay-status").textContent = fanOn ? "PORTB = 0x01 (접점 닫힘)" : "PORTB = 0x00 (접점 열림)";

    const blades = document.getElementById("int-fan-blades");
    blades.classList.toggle("spinning", fanOn);
    document.getElementById("int-fan-status").textContent = fanOn ? "회전 중 (ON)" : "정지 (OFF)";

    document.getElementById("int-live-regs").innerHTML = `
      • <strong>현재 분기:</strong> ${condLabel}<br>
      • <code>ADMUX = 0x43</code> (AVCC + PF3) · <code>ADCSRA = 0x8B</code> (ADEN+ADIE+8분주)<br>
      • <code>TCCR1A = 0xFD</code> (반전 PWM) · <code>TCCR1B = 0x02</code> (8분주)<br>
      • <code>OCR1AL=${r}; OCR1BL=${g}; OCR1CL=${b}; PORTB=${fanOn ? "0x01" : "0x00"};</code>
    `;
  }

  document.querySelectorAll("[data-int-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      intMode = btn.dataset.intMode;
      document.querySelectorAll("[data-int-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      updateIntegratedSim();
    });
  });
  intSlider.addEventListener("input", updateIntegratedSim);
  updateIntegratedSim();

  // =========================================================================
  // TAB 4: 코드 빈칸 채우기 드릴
  // =========================================================================
  let currentDrillId = DATA.drills[0].id;

  function normalizeAns(str) {
    return str.replace(/\s+/g, "").replace(/;+$/, "").toLowerCase();
  }

  function renderDrillTabs() {
    const tabsEl = document.getElementById("drill-tabs");
    tabsEl.innerHTML = DATA.drills
      .map((d, i) => {
        const passed = !!state.drillsPassed[d.id];
        return `<button type="button" class="drill-tab ${d.id === currentDrillId ? "active" : ""} ${passed ? "passed" : ""}" data-drill-id="${d.id}">
          ${passed ? "✅" : `${i + 1}.`} ${d.title}
        </button>`;
      })
      .join("");

    tabsEl.querySelectorAll(".drill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentDrillId = btn.dataset.drillId;
        renderDrillTabs();
        renderDrillStage();
      });
    });
  }

  function renderDrillStage() {
    const drill = DATA.drills.find((d) => d.id === currentDrillId) || DATA.drills[0];
    const stage = document.getElementById("drill-stage");

    const linesHtml = drill.lines
      .map((line) => {
        if (!line.blank) return `<div class="drill-line">${escapeHtml(line.text)}</div>`;
        const b = line.blank;
        return `<div class="drill-line">${escapeHtml(line.text)}<input type="text" class="blank-input" data-blank-id="${b.id}" placeholder="${b.placeholder}" autocomplete="off" spellcheck="false" />${escapeHtml(line.after || "")}</div>`;
      })
      .join("");

    stage.innerHTML = `
      <div class="card">
        <div class="card-head" style="margin-bottom:12px;">
          <span class="badge badge-cyan">${drill.unit}</span>
          <h3>${drill.title}</h3>
          <p class="section-desc">${drill.desc}</p>
        </div>
        <div class="drill-code-box">${linesHtml}</div>
        <div class="drill-footer">
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="btn-drill-check">채점하기</button>
            <button type="button" class="btn btn-ghost" id="btn-drill-hint">💡 힌트 보기</button>
            <button type="button" class="btn btn-ghost" id="btn-drill-reveal">정답 채우기</button>
            <button type="button" class="btn btn-ghost" id="btn-drill-clear">지우기</button>
          </div>
          <span id="drill-score-msg" style="font-weight:700; font-size:0.88rem;"></span>
        </div>
        <div class="hint-box" id="drill-hint-box" style="display:none;"></div>
      </div>
    `;

    const blanks = drill.lines.filter((l) => l.blank).map((l) => l.blank);

    function checkDrill() {
      let ok = 0;
      blanks.forEach((b) => {
        const input = stage.querySelector(`[data-blank-id="${b.id}"]`);
        const userVal = normalizeAns(input.value);
        const matched = b.answers.some((a) => normalizeAns(a) === userVal);
        input.classList.toggle("correct", matched);
        input.classList.toggle("wrong", !matched);
        if (matched) ok++;
      });

      const msgEl = document.getElementById("drill-score-msg");
      if (ok === blanks.length) {
        msgEl.textContent = `🎉 완벽합니다! (${ok}/${blanks.length} 통과)`;
        msgEl.style.color = "#34d399";
        state.drillsPassed[drill.id] = true;
        saveState();
        renderDrillTabs();
        updateStats();
        showToast(`'${drill.title}' 드릴 통과!`);
      } else {
        msgEl.textContent = `${ok} / ${blanks.length} 정답 — 빨간 칸을 다시 확인해보세요!`;
        msgEl.style.color = "#fbbf24";
      }
    }

    document.getElementById("btn-drill-check").addEventListener("click", checkDrill);
    stage.querySelectorAll(".blank-input").forEach((inp) => {
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkDrill();
      });
    });

    document.getElementById("btn-drill-hint").addEventListener("click", () => {
      const box = document.getElementById("drill-hint-box");
      if (box.style.display === "block") {
        box.style.display = "none";
      } else {
        box.innerHTML = blanks.map((b, i) => `<div><strong>빈칸 ${i + 1} (${b.placeholder}):</strong> ${escapeHtml(b.hint)}</div>`).join("");
        box.style.display = "block";
      }
    });

    document.getElementById("btn-drill-reveal").addEventListener("click", () => {
      blanks.forEach((b) => {
        const input = stage.querySelector(`[data-blank-id="${b.id}"]`);
        input.value = b.answers[0];
        input.classList.remove("wrong");
        input.classList.add("correct");
      });
      document.getElementById("drill-score-msg").textContent = "정답을 확인했습니다. 지우기 후 직접 다시 써보세요!";
    });

    document.getElementById("btn-drill-clear").addEventListener("click", () => {
      stage.querySelectorAll(".blank-input").forEach((inp) => {
        inp.value = "";
        inp.classList.remove("correct", "wrong");
      });
      document.getElementById("drill-score-msg").textContent = "";
    });
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // =========================================================================
  // TAB 5: 실전 모의고사 & 플래시카드
  // =========================================================================
  let quizOrder = DATA.quizzes.slice();
  let quizFilter = "all";

  const unitLabelMap = {
    timer8: { text: "1교시 Timer0", color: "blue" },
    cds: { text: "2교시 ADC/CdS", color: "emerald" },
    led16: { text: "3교시 PWM/LED", color: "purple" },
    relay: { text: "4교시 릴레이/통합", color: "amber" }
  };

  function renderQuizList() {
    const listEl = document.getElementById("quiz-list");
    const filtered = quizOrder.filter((q) => {
      if (quizFilter === "all") return true;
      if (quizFilter === "wrong") {
        return state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.ans;
      }
      return q.unit === quizFilter;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card" style="text-align:center; padding:32px; color:var(--text-muted);">
        ${quizFilter === "wrong" ? "🎉 현재 오답노트에 남은 문제가 없습니다!" : "표시할 문제가 없습니다."}
      </div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((q, idx) => {
        const picked = state.quizAnswers[q.id];
        const answered = picked !== undefined;
        const u = unitLabelMap[q.unit];
        const optsHtml = q.options
          .map((opt, oi) => {
            let cls = "";
            if (answered) {
              if (oi === q.ans) cls = "correct";
              else if (oi === picked) cls = "wrong";
            }
            return `<button type="button" class="quiz-opt ${cls}" data-qid="${q.id}" data-oi="${oi}">${oi + 1}) ${escapeHtml(opt)}</button>`;
          })
          .join("");

        return `
          <div class="quiz-card">
            <span class="badge badge-${u.color}">Q${idx + 1} · ${u.text}</span>
            <div class="quiz-q">${escapeHtml(q.q)}</div>
            <div class="quiz-options">${optsHtml}</div>
            ${answered ? `<div class="quiz-exp"><strong>${picked === q.ans ? "✅ 정답!" : "❌ 오답!"}</strong> ${escapeHtml(q.exp)}</div>` : ""}
          </div>`;
      })
      .join("");

    listEl.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizAnswers[btn.dataset.qid] = Number(btn.dataset.oi);
        saveState();
        renderQuizList();
        updateStats();
      });
    });
  }

  document.querySelectorAll("#quiz-filters .filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      quizFilter = btn.dataset.qfilter;
      document.querySelectorAll("#quiz-filters .filter-chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderQuizList();
    });
  });

  document.getElementById("btn-quiz-shuffle").addEventListener("click", () => {
    for (let i = quizOrder.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [quizOrder[i], quizOrder[j]] = [quizOrder[j], quizOrder[i]];
    }
    renderQuizList();
    showToast("문제 순서를 섞었습니다.");
  });

  document.getElementById("btn-quiz-reset").addEventListener("click", () => {
    state.quizAnswers = {};
    saveState();
    renderQuizList();
    updateStats();
    showToast("모의고사 풀이 기록을 초기화했습니다.");
  });

  // --- Submode switch (Exam / Flashcards) ---
  document.querySelectorAll("[data-qmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.qmode;
      document.querySelectorAll("[data-qmode]").forEach((b) => b.classList.toggle("active", b === btn));
      document.getElementById("quiz-exam-view").style.display = m === "exam" ? "block" : "none";
      document.getElementById("quiz-flashcard-view").style.display = m === "flashcards" ? "block" : "none";
    });
  });

  // --- Flashcards ---
  let fcFilter = "all";
  let fcIdx = 0;
  const flashcardEl = document.getElementById("flashcard");

  function getFilteredCards() {
    return DATA.flashcards
      .map((card, origIdx) => Object.assign({ origIdx }, card))
      .filter((c) => {
        if (fcFilter === "all") return true;
        if (fcFilter === "unmastered") return !state.fcMastered[c.origIdx];
        return c.unit === fcFilter;
      });
  }

  function renderFlashcard() {
    const cards = getFilteredCards();
    const counter = document.getElementById("fc-counter");
    const btnMaster = document.getElementById("btn-fc-master");
    flashcardEl.classList.remove("flipped");

    if (!cards.length) {
      counter.textContent = "0 / 0";
      document.getElementById("fc-tag").textContent = "완료!";
      document.getElementById("fc-q").textContent = "🎉 선택한 조건의 모든 플래시카드를 암기 완료했습니다!";
      document.getElementById("fc-a").textContent = "전체 필터로 돌아가 복습하거나 모의고사에 도전해보세요.";
      btnMaster.disabled = true;
      return;
    }

    btnMaster.disabled = false;
    if (fcIdx >= cards.length) fcIdx = 0;
    if (fcIdx < 0) fcIdx = cards.length - 1;

    const card = cards[fcIdx];
    const u = unitLabelMap[card.unit];
    const mastered = !!state.fcMastered[card.origIdx];

    counter.textContent = `${fcIdx + 1} / ${cards.length}`;
    document.getElementById("fc-tag").textContent = `${u.text} ${mastered ? "· ✅ 암기 완료" : ""}`;
    document.getElementById("fc-q").textContent = card.q;
    document.getElementById("fc-a").textContent = card.a;
    btnMaster.textContent = mastered ? "↺ 암기 완료 해제" : "✓ 암기 완료 표시";
    btnMaster.className = mastered ? "btn btn-success" : "btn btn-primary";
  }

  flashcardEl.addEventListener("click", () => flashcardEl.classList.toggle("flipped"));
  flashcardEl.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      flashcardEl.classList.toggle("flipped");
    }
  });

  document.getElementById("btn-fc-prev").addEventListener("click", () => {
    fcIdx--;
    renderFlashcard();
  });
  document.getElementById("btn-fc-next").addEventListener("click", () => {
    fcIdx++;
    renderFlashcard();
  });
  document.getElementById("btn-fc-master").addEventListener("click", () => {
    const cards = getFilteredCards();
    if (!cards.length) return;
    const card = cards[fcIdx];
    state.fcMastered[card.origIdx] = !state.fcMastered[card.origIdx];
    saveState();
    renderFlashcard();
  });

  document.querySelectorAll("#fc-filters .filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      fcFilter = btn.dataset.fcfilter;
      fcIdx = 0;
      document.querySelectorAll("#fc-filters .filter-chip").forEach((b) => b.classList.toggle("active", b === btn));
      renderFlashcard();
    });
  });

  // =========================================================================
  // 초기 렌더링 실행
  // =========================================================================
  renderRoadmap();
  renderCheatSheet();
  renderTheory();
  renderDrillTabs();
  renderDrillStage();
  renderQuizList();
  renderFlashcard();
  updateStats();
})();
