/* ==========================================================================
   분당 굿모닝펫동물병원 「G-시리즈 A~Z 그물망」 인터랙션 & A~Z 26종 데이터
   보호자용 13종 · 진료/검사 4종 · 원무/운영 9종 = 총 26종
   ========================================================================== */

const PORTAL_BASE = "https://t01051327575-bit.github.io/petmate-guide/";

const CATEGORY_LABELS = {
  care: "보호자용",
  clinic: "진료/검사",
  ops: "원무/운영",
};

const AZ_ITEMS = [
  {
    letter: "A",
    en: "Accounting",
    name: "사입·정산",
    cat: "ops",
    slug: "gan.html",
    desc: "품목·수량·단가만 넣으면 사입액·판매액·마진이 바로 계산되는 사입·정산 계산기",
  },
  {
    letter: "B",
    en: "Beauty",
    name: "미용·피부",
    cat: "care",
    slug: "gbn.html",
    desc: "미용 전 12곳을 체크해 피부·귀·눈·치아 이상을 그 자리에서 진료로 연결하는 점검표",
  },
  {
    letter: "C",
    en: "Care",
    name: "진료보드",
    cat: "clinic",
    slug: "gcn.html",
    desc: "예약·내원·미내원·검사대기와 시술 +/- 진행 여부를 한 화면에 공유하는 진료보드",
  },
  {
    letter: "D",
    en: "Diagnostic",
    name: "검사해설",
    cat: "clinic",
    slug: "gdn.html",
    desc: "10개 주요 장비 참고치와 대조해 검사 수치를 보호자 언어로 풀어 주는 해설 도구",
  },
  {
    letter: "E",
    en: "Education",
    name: "참관·교육",
    cat: "care",
    slug: "gen.html",
    desc: "참관 신청부터 확정 안내·준비물까지 한 번에 정리하는 참관·교육 접수 도구",
  },
  {
    letter: "F",
    en: "Feed",
    name: "맞춤 사료",
    cat: "care",
    slug: "gfn.html",
    desc: "체중·중성화·활동량만 입력하면 하루 칼로리와 적정 급여량을 계산해 주는 도구",
  },
  {
    letter: "G",
    en: "Guide",
    name: "이용 가이드",
    cat: "care",
    slug: "welcome.html",
    desc: "진료 시간·오시는 길·준비사항·첫 방문 순서를 링크 하나에 담은 병원 이용 안내",
  },
  {
    letter: "H",
    en: "Health",
    name: "건강관리표",
    cat: "care",
    slug: "ghn.html",
    desc: "내원 전 8가지 상태(식욕·음수·배변 등)와 혹 위치를 미리 받는 사전 문진표",
  },
  {
    letter: "I",
    en: "Import",
    name: "질문수첩",
    cat: "clinic",
    slug: "gin.html",
    desc: "파일명 규칙과 질문→근거→답변 틀로 진료·임상 자료를 체계화하는 정리 도구",
  },
  {
    letter: "J",
    en: "Journey",
    name: "생일엽서",
    cat: "care",
    slug: "gjn.html",
    desc: "아이 이름과 한마디만 넣으면 엽서 카드와 400자 카톡 문구가 완성되는 기념일 도구",
  },
  {
    letter: "K",
    en: "Kit",
    name: "처방복약",
    cat: "care",
    slug: "gkn.html",
    desc: "약 이름·용량·횟수·일수만 입력하면 총 투약량과 보호자 복약 안내가 완성되는 도구",
  },
  {
    letter: "L",
    en: "Label",
    name: "라벨·재고",
    cat: "ops",
    slug: "gln.html",
    desc: "약봉투 라벨과 품목 이름표 6칸을 만들고 사입·판매 품목명을 통일하는 재고 첫 단계",
  },
  {
    letter: "M",
    en: "Manual",
    name: "온보딩",
    cat: "ops",
    slug: "gmn.html",
    desc: "신규 직원 첫 주 12단계 업무를 이름별로 체크하고 저장하는 병원 온보딩 체크표",
  },
  {
    letter: "N",
    en: "Neural",
    name: "AI자동화",
    cat: "ops",
    slug: "gnn.html",
    desc: "트리거·할 일·결과물만 고르면 반복 업무용 AI 지시문이 완성되는 자동화 설계 도구",
  },
  {
    letter: "O",
    en: "Origin",
    name: "개원스토리",
    cat: "ops",
    slug: "gon.html",
    desc: "병원 철학 한 줄부터 오픈 3·3·3, 투어·퀴즈, 보도자료까지 담는 개원 스토리 도구",
  },
  {
    letter: "P",
    en: "Position",
    name: "자리지도",
    cat: "ops",
    slug: "gpn.html",
    desc: "원무과·진료과·검사실 세 자리의 하루 순서(검사실 12단계 포함)와 일일 마감 보고",
  },
  {
    letter: "Q",
    en: "Quiz",
    name: "보고퀴즈",
    cat: "ops",
    slug: "gqn.html",
    desc: "문제·정답·오답·힌트를 넣으면 직원용 문제와 해설이 자동으로 나뉘는 교육 퀴즈",
  },
  {
    letter: "R",
    en: "Recruit",
    name: "채용면접",
    cat: "ops",
    slug: "grn.html",
    desc: "모집 조건만 입력하면 병원 채용 공고와 면접 체크표가 바로 완성되는 채용 도구",
  },
  {
    letter: "S",
    en: "Stock",
    name: "재구매",
    cat: "care",
    slug: "rebuy.html",
    desc: "판매 엑셀을 올리면 재구매 시기가 온 아이를 찾아 맞춤 주문 안내 문구까지 생성",
  },
  {
    letter: "T",
    en: "Talk",
    name: "카톡안내",
    cat: "care",
    slug: "gtn.html",
    desc: "원장님 코멘트 하나로 교과서·논문 근거 기반 400자 카톡 안내 3종과 권장안을 생성",
  },
  {
    letter: "U",
    en: "Urgent",
    name: "응급대처",
    cat: "care",
    slug: "gun.html",
    desc: "12가지 증상별로 즉시 내원·당일·관찰을 판단하고 오는 길 대처를 알려 주는 가이드",
  },
  {
    letter: "V",
    en: "Visit",
    name: "진료신청",
    cat: "care",
    slug: "gvn.html",
    desc: "진료 신청 링크와 예약 접수 확인 문구를 보호자에게 한 번에 보내는 접수 도구",
  },
  {
    letter: "W",
    en: "Weight",
    name: "체중관리",
    cat: "care",
    slug: "gwn.html",
    desc: "날짜별 체중을 기록해 변화 추이 그래프와 목표 체중까지 남은 양을 보여 주는 도구",
  },
  {
    letter: "X",
    en: "eXit",
    name: "미내원",
    cat: "ops",
    slug: "gxn.html",
    desc: "미내원 아이에게 1·2·3차 연락 차수별 안부 문구를 바로 보내는 이탈 방지 도구",
  },
  {
    letter: "Y",
    en: "Yearly",
    name: "백신검진",
    cat: "care",
    slug: "gyn.html",
    desc: "마지막 접종일만 넣으면 다음 예방접종·심장사상충·검진 일정을 D-day로 계산",
  },
  {
    letter: "Z",
    en: "Zero",
    name: "제로청소",
    cat: "clinic",
    slug: "gzn.html",
    desc: "수술실·장비 18항목을 날짜별로 점검하고 위생 마감 보고까지 남기는 제로청소 도구",
  },
];

function renderAZGrid(filter = "all") {
  const grid = document.getElementById("azGrid");
  if (!grid) return;

  const filtered =
    filter === "all" ? AZ_ITEMS : AZ_ITEMS.filter((item) => item.cat === filter);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <a
        class="az-card"
        data-cat="${item.cat}"
        href="${PORTAL_BASE}${item.slug}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="G-${item.letter}-N ${item.name} (${CATEGORY_LABELS[item.cat]}) 새 창에서 체험하기"
      >
        <div class="az-card-top">
          <span class="az-code" aria-hidden="true">
            <span class="az-code-affix">G-</span><span class="az-code-letter">${item.letter}</span><span class="az-code-affix">-N</span>
          </span>
          <span class="az-cat-badge">${CATEGORY_LABELS[item.cat]}</span>
        </div>
        <div class="az-title-row">
          <h3 class="az-name">${item.name}</h3>
          <span class="az-en">${item.en}</span>
        </div>
        <p class="az-desc">${item.desc}</p>
        <span class="az-open-hint">실제 도구 체험하기 ↗</span>
      </a>
    `
    )
    .join("");
}

function initFilterTabs() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderAZGrid(tab.dataset.filter || "all");
    });
  });
}

function initHospitalPreviewForm() {
  const form = document.getElementById("hospitalPreviewForm");
  const input = document.getElementById("hospitalNameInput");
  if (!form || !input) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = input.value.trim() || "굿모닝펫동물병원";
    const url = `${PORTAL_BASE}net.html?hospital=${encodeURIComponent(name)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function initMobileMenu() {
  const btn = document.getElementById("mobileMenuBtn");
  const nav = document.getElementById("mobileNav");
  if (!btn || !nav) return;

  const closeMenu = () => {
    nav.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", () => {
    const isOpen = !nav.hidden;
    nav.hidden = isOpen;
    btn.setAttribute("aria-expanded", String(!isOpen));
  });

  nav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", closeMenu);
  });
}

function initInquiryModal() {
  const modal = document.getElementById("inquiryModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const openers = document.querySelectorAll('[data-open-modal="inquiry"]');
  const form = document.getElementById("inquiryForm");
  const feedback = document.getElementById("copyFeedback");
  if (!modal) return;

  let lastTrigger = null;

  const openModal = (trigger) => {
    lastTrigger = trigger || null;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (feedback) feedback.textContent = "";
    const firstInput = modal.querySelector("#inqHospital");
    if (firstInput) firstInput.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  };

  openers.forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const hospital = document.getElementById("inqHospital").value.trim();
      const role = document.getElementById("inqRole").value;
      const type = document.getElementById("inqType").value;
      const memo = document.getElementById("inqMemo").value.trim();

      const message = [
        "[G-시리즈 A~Z 그물망 참관·도입 문의]",
        `• 병원명: ${hospital}`,
        `• 직책: ${role}`,
        `• 문의 유형: ${type}`,
        memo ? `• 문의 내용: ${memo}` : null,
        "분당 굿모닝펫동물병원 G-시리즈 가이드 페이지를 보고 문의드립니다. (카톡 ID: goodpet / 직통: 010-3993-2005)",
      ]
        .filter(Boolean)
        .join("\n");

      const copied = await copyToClipboard(message);
      if (feedback) {
        feedback.textContent = copied
          ? "문의 문구가 복사되었습니다! 카카오톡(ID: goodpet)이나 문자(010-3993-2005)로 바로 보내실 수 있습니다."
          : "문의 문구 복사에 실패했습니다. 직접 내용을 복사해 전달해 주세요.";
      }
    });
  }
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}

function initKakaoCopyButtons() {
  const buttons = document.querySelectorAll("[data-copy-kakao]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const kakaoId = btn.dataset.copyKakao || "goodpet";
      const ok = await copyToClipboard(kakaoId);
      const feedbackId = btn.dataset.feedbackTarget;
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      if (ok) {
        const originalText = btn.dataset.originalText || btn.textContent.trim();
        btn.dataset.originalText = originalText;
        btn.textContent = "복사 완료 ✓";
        btn.classList.add("is-copied");
        if (feedbackEl) {
          feedbackEl.textContent = `카카오톡 ID '${kakaoId}'가 복사되었습니다. 카카오톡에서 ID로 친구 추가해 문의해 주세요.`;
        }
        window.clearTimeout(btn._resetTimer);
        btn._resetTimer = window.setTimeout(() => {
          btn.textContent = originalText;
          btn.classList.remove("is-copied");
        }, 2200);
      } else if (feedbackEl) {
        feedbackEl.textContent = `카카오톡 ID: ${kakaoId} (직접 선택해 복사해 주세요)`;
      }
    });
  });
}

/* ==========================================================================
   Web Audio API 잔잔한 펠트 피아노 · 앰비언트 배경음악 엔진
   - 외부 음원 파일 없이 순수 Web Audio API로 따뜻한 F Major 8마디 순환 연주
   - 첫 화면 클릭(브라우저 정책 준수) 또는 플로팅 버튼 클릭 시 부드럽게 재생/정지
   ========================================================================== */

class WarmAmbientPiano {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicBus = null;
    this.delayNode = null;
    this.isPlaying = false;
    this.schedulerId = null;
    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.stepDuration = 0.48; // ~62.5 BPM (8th note feel, calm & warm)

    // 8-bar warm clinic lounge progression in F Major:
    // Fmaj7 -> Dm9 -> Bbmaj7 -> C6/9 -> Am7 -> Dm9 -> Gm9 -> C9sus4
    this.bars = [
      {
        pad: [174.61, 220.0, 261.63, 329.63], // F3 A3 C4 E4
        notes: [349.23, null, 440.0, 523.25, 659.25, null, 523.25, 440.0],
      },
      {
        pad: [146.83, 220.0, 261.63, 329.63], // D3 A3 C4 E4
        notes: [293.66, null, 440.0, 523.25, 587.33, null, 523.25, null],
      },
      {
        pad: [233.08, 293.66, 349.23, 440.0], // Bb3 D4 F4 A4
        notes: [466.16, null, 587.33, 659.25, 698.46, null, 587.33, 523.25],
      },
      {
        pad: [196.0, 261.63, 329.63, 392.0], // G3 C4 E4 G4 (C6/9)
        notes: [523.25, null, 440.0, 392.0, 587.33, null, 523.25, null],
      },
      {
        pad: [220.0, 261.63, 329.63, 392.0], // A3 C4 E4 G4
        notes: [523.25, null, 659.25, 587.33, 523.25, null, 440.0, 392.0],
      },
      {
        pad: [146.83, 220.0, 261.63, 349.23], // D3 A3 C4 F4
        notes: [349.23, null, 440.0, 587.33, 523.25, null, 440.0, null],
      },
      {
        pad: [196.0, 233.08, 293.66, 349.23], // G3 Bb3 D4 F4
        notes: [392.0, null, 466.16, 587.33, 523.25, null, 466.16, 440.0],
      },
      {
        pad: [196.0, 261.63, 293.66, 349.23], // C9sus4 resolving warmly to F
        notes: [392.0, null, 440.0, 523.25, 440.0, null, 392.0, null],
      },
    ];
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.setValueAtTime(0.9, this.ctx.currentTime);
    this.musicBus.connect(this.masterGain);

    // Gentle warm room delay (ambient tail)
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.setValueAtTime(0.36, this.ctx.currentTime);

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.setValueAtTime(1150, this.ctx.currentTime);

    const delayFeedback = this.ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.28, this.ctx.currentTime);

    const delayWet = this.ctx.createGain();
    delayWet.gain.setValueAtTime(0.32, this.ctx.currentTime);

    this.musicBus.connect(this.delayNode);
    this.delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(this.delayNode);
    delayFilter.connect(delayWet);
    delayWet.connect(this.masterGain);

    return true;
  }

  playFeltPianoNote(freq, time, velocity = 0.14) {
    const ctx = this.ctx;
    if (!ctx) return;

    const oscFundamental = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const noteGain = ctx.createGain();

    oscFundamental.type = "sine";
    oscFundamental.frequency.setValueAtTime(freq, time);

    oscHarmonic.type = "triangle";
    oscHarmonic.frequency.setValueAtTime(freq * 2, time);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1550, time);
    filter.frequency.exponentialRampToValueAtTime(520, time + 2.4);

    noteGain.gain.setValueAtTime(0.0001, time);
    noteGain.gain.linearRampToValueAtTime(velocity, time + 0.028);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.35, time + 0.75);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, time + 3.1);

    oscFundamental.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.musicBus);

    oscFundamental.start(time);
    oscHarmonic.start(time);
    oscFundamental.stop(time + 3.2);
    oscHarmonic.stop(time + 3.2);
  }

  playWarmPadChord(freqs, time, duration) {
    const ctx = this.ctx;
    if (!ctx) return;

    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = "lowpass";
    chordFilter.frequency.setValueAtTime(620, time);

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, time);
    chordGain.gain.linearRampToValueAtTime(0.042, time + 1.1);
    chordGain.gain.setValueAtTime(0.042, time + duration - 1.0);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, time + duration + 0.45);

    chordFilter.connect(chordGain);
    chordGain.connect(this.musicBus);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, time);
      // Subtle detune for lush warmth
      osc.detune.setValueAtTime((idx - 1.5) * 3.5, time);
      osc.connect(chordFilter);
      osc.start(time);
      osc.stop(time + duration + 0.55);
    });
  }

  scheduleSteps() {
    if (!this.isPlaying || !this.ctx) return;

    const lookAhead = 0.25;
    while (this.nextStepTime < this.ctx.currentTime + lookAhead) {
      const barIdx = Math.floor(this.stepIndex / 8) % this.bars.length;
      const stepInBar = this.stepIndex % 8;
      const bar = this.bars[barIdx];

      if (stepInBar === 0) {
        this.playWarmPadChord(
          bar.pad,
          this.nextStepTime,
          this.stepDuration * 8
        );
      }

      const noteFreq = bar.notes[stepInBar];
      if (noteFreq) {
        const vel = stepInBar === 0 ? 0.145 : stepInBar === 4 ? 0.125 : 0.105;
        this.playFeltPianoNote(noteFreq, this.nextStepTime, vel);
      }

      this.nextStepTime += this.stepDuration;
      this.stepIndex = (this.stepIndex + 1) % (this.bars.length * 8);
    }
  }

  async start() {
    if (!this.ensureContext()) return false;
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.linearRampToValueAtTime(0.45, now + 0.9);

    this.nextStepTime = now + 0.06;
    this.scheduleSteps();
    this.schedulerId = window.setInterval(() => this.scheduleSteps(), 100);
    return true;
  }

  pause() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    if (this.schedulerId) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

    window.setTimeout(() => {
      if (!this.isPlaying && this.ctx && this.ctx.state === "running") {
        this.ctx.suspend().catch(() => {});
      }
    }, 360);
  }
}

function initAmbientMusic() {
  const btn = document.getElementById("musicToggleBtn");
  const label = document.getElementById("musicLabel");
  if (!btn || !label) return;

  const player = new WarmAmbientPiano();
  let userPaused = false;
  let firstGestureHandled = false;

  const updateUI = (playing) => {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute(
      "aria-label",
      playing ? "배경음악 끄기" : "배경음악 켜기"
    );
    label.textContent = playing ? "음악 끄기" : "음악 켜기";
  };

  btn.addEventListener("click", async (e) => {
    e.stopPropagation();
    firstGestureHandled = true;
    if (player.isPlaying) {
      userPaused = true;
      player.pause();
      updateUI(false);
    } else {
      userPaused = false;
      const started = await player.start();
      updateUI(started);
    }
  });

  // 브라우저 오토플레이 정책 준수: 첫 화면 중립 영역 클릭 시 자연스럽게 배경음악 재생
  const handleFirstInteraction = async (e) => {
    if (firstGestureHandled || userPaused) return;
    if (btn.contains(e.target)) return;
    if (e.target.closest("a, button, input, select, textarea, label")) return;
    firstGestureHandled = true;
    document.removeEventListener("click", handleFirstInteraction, true);
    const started = await player.start();
    updateUI(started);
  };

  document.addEventListener("click", handleFirstInteraction, true);

  // 탭 전환 시 부드럽게 볼륨 보호
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && player.isPlaying) {
      player.pause();
      updateUI(false);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderAZGrid("all");
  initFilterTabs();
  initHospitalPreviewForm();
  initMobileMenu();
  initInquiryModal();
  initKakaoCopyButtons();
  initAmbientMusic();
});
