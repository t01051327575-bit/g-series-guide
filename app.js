/* ==========================================================================
   분당 굿모닝펫동물병원 「G-시리즈 A~Z 그물망」 인터랙션 & A~Z 26종 + 특화 2종 데이터
   보호자 케어 13종 · 진료/검사 4종 · 원무/운영 9종 = A~Z 26종
   + 최근 핵심 특화 2종 (G-30-N 하루 투약·보조제 시간표 · G-SOS-N 아이가 안 좋을 때 바로 올리기)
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
    hot: true,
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
    desc: "아이 이름으로 열면 구매내역·검사결과 PDF·원장님 코멘트·혹 기록이 함께 열리는 내원 전 통합 건강관리표",
    hot: true,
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
  {
    letter: "30",
    en: "Daily",
    name: "하루 투약·보조제 시간표",
    cat: "care",
    slug: "g30n.html",
    desc: "아이가 먹는 약과 영양제를 오전·오후로 나눠 한눈에 보고, 먹일 때마다 누가 몇 시에 먹였는지 체크해 가족끼리 중복 급여를 막아줍니다.",
    track: "G30N",
    special: true,
    hot: true,
  },
  {
    letter: "SOS",
    en: "SOS",
    name: "아이가 안 좋을 때 바로 올리기",
    cat: "care",
    slug: "gsosn.html",
    desc: "상태 사진·영상과 4가지 문진(상태 사진·영상 / 먹는 것 / 약·최근 변화 / 배변·증상)을 보호자가 링크에서 바로 올리면 병원 드라이브·시트로 접수됩니다.",
    track: "GSOSN",
    special: true,
    hot: true,
  },
];

function renderAZGrid(filter = "all") {
  const grid = document.getElementById("azGrid");
  if (!grid) return;

  const filtered =
    filter === "all" ? AZ_ITEMS : AZ_ITEMS.filter((item) => item.cat === filter);

  grid.innerHTML = filtered
    .map((item) => {
      const track = item.track || item.letter;
      const wideClass = item.letter.length > 1 ? " is-wide" : "";
      const badgeHtml = item.special
        ? '<span class="az-hot-badge">🔥 특화 · 최근 핵심</span>'
        : item.hot
        ? '<span class="az-hot-badge">🔥 최근 핵심</span>'
        : "";
      const catBadgeHtml = item.special
        ? ""
        : `<span class="az-cat-badge">${CATEGORY_LABELS[item.cat]}</span>`;
      return `
      <article class="az-card${item.special ? " az-card-special" : ""}" data-cat="${item.cat}">
        <a
          class="az-card-link"
          href="${PORTAL_BASE}${item.slug}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="G-${item.letter}-N ${item.name} (${CATEGORY_LABELS[item.cat]}) 실제 도구 새 창에서 체험하기"
          data-track="az:live:${track}"
          data-track-label="A~Z · G-${item.letter}-N ${item.name} 실제 도구 열기"
        >
          <div class="az-card-top">
            <span class="az-code" aria-hidden="true">
              <span class="az-code-affix">G-</span><span class="az-code-letter${wideClass}">${item.letter}</span><span class="az-code-affix">-N</span>
            </span>
            <span class="az-badge-row">
              ${badgeHtml}
              ${catBadgeHtml}
            </span>
          </div>
          <div class="az-title-row">
            <h3 class="az-name">${item.name}</h3>
            <span class="az-en">${item.en}</span>
          </div>
          <p class="az-desc">${item.desc}</p>
          <span class="az-open-hint">실제 도구 체험하기 ↗</span>
        </a>
        <a
          class="az-guide-link"
          href="guides/g${item.letter.toLowerCase()}n.html"
          aria-label="G-${item.letter}-N ${item.name} 1장 안내문 보기"
          data-track="az:guide:${track}"
          data-track-label="A~Z · G-${item.letter}-N ${item.name} 1장 안내문 보기"
        >
          <span class="az-guide-hex" aria-hidden="true">G</span>
          1장 안내문 보기 <span class="az-guide-arrow" aria-hidden="true">→</span>
        </a>
      </article>
    `;
    })
    .join("");
}

function initFilterTabs() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.setAttribute("data-track", "az:filter:" + (tab.dataset.filter || "all"));
    tab.setAttribute("data-track-label", "A~Z 필터 · " + tab.textContent.replace(/\s+/g, " ").trim());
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
  initHeroHoneycomb2D();
  initHeroCardTilt();
  initDiagnosis();
});

/* ==========================================================================
   우리 병원 맞춤 G-시리즈 4단계 진단 (대화형 스텝퍼)
   - 상단 1→2→3→4 원형 스텝퍼 + 칩 선택 + 대화창(질문/내 선택 말풍선) + 결과 추천 카드
   ========================================================================== */
const DIAG_STEPS = [
  {
    key: "people",
    short: "인원",
    chipTitle: "Q1 · 병원 인원",
    question: "안녕하세요! 우리 병원에 딱 맞는 G-시리즈를 찾아 드릴게요. 먼저 병원 인원이 어떻게 되세요?",
    options: [
      { value: "solo", label: "1인 원장", reply: "1인 원장이에요" },
      { value: "small", label: "2~3인 소규모", reply: "2~3인 소규모 병원이에요" },
      { value: "open", label: "개원 준비", reply: "개원을 준비 중이에요" },
    ],
  },
  {
    key: "need",
    short: "덜고 싶은 일",
    chipTitle: "Q2 · 가장 먼저 덜고 싶은 일",
    question: "좋아요. 그럼 지금 가장 먼저 덜고 싶은 일은 무엇인가요?",
    options: [
      { value: "care", label: "보호자 안내·예약", reply: "보호자 안내·예약을 먼저 덜고 싶어요" },
      { value: "clinic", label: "진료·검사 해설", reply: "진료·검사 해설 부담을 먼저 덜고 싶어요" },
      { value: "ops", label: "원무·사입·정산", reply: "원무·사입·정산을 먼저 덜고 싶어요" },
      { value: "edu", label: "직원 교육·자동화", reply: "직원 교육·자동화를 먼저 덜고 싶어요" },
    ],
  },
  {
    key: "style",
    short: "진료 스타일",
    chipTitle: "Q3 · 진료 운영 스타일",
    question: "마지막 질문이에요! 진료는 어떤 스타일로 운영하고 계세요?",
    options: [
      { value: "focus", label: "주 2.5~3일 집중 진료", reply: "주 2.5~3일 집중 진료를 해요" },
      { value: "standard", label: "일반 주 5~6일", reply: "주 5~6일 일반 진료를 해요" },
      { value: "prevent", label: "예방검진 중심", reply: "예방검진 중심으로 운영해요" },
    ],
  },
];

const DIAG_STEPPER_LABELS = ["인원", "덜고 싶은 일", "진료 스타일", "맞춤 추천"];

const DIAG_NEED_REASON = {
  care: "보호자 안내·예약 응대를 줄이는 데 가장 먼저 쓸 도구",
  clinic: "진료·검사 설명과 기록 부담을 줄이는 데 가장 먼저 쓸 도구",
  ops: "원무·사입·정산 반복 업무를 줄이는 데 가장 먼저 쓸 도구",
  edu: "직원 교육과 반복 업무 자동화를 시작하는 데 가장 먼저 쓸 도구",
};

const DIAG_EXTRA_RULES = [
  { letter: "30", kw: ["투약", "약 시간", "약시간", "영양제", "보조제", "시간표", "복약 체크", "중복 급여", "중복급여", "먹였", "보호자 안내", "보호자안내"] },
  { letter: "SOS", kw: ["응급", "안 좋을", "안좋", "아플", "사진", "영상", "sos", "보호자 안내", "보호자안내"] },
  { letter: "H", kw: ["문진", "내원 전", "사전", "혹", "건강"] },
  { letter: "T", kw: ["카톡", "안내문", "400", "코멘트", "소견"] },
  { letter: "V", kw: ["예약", "접수", "신청"] },
  { letter: "C", kw: ["진료보드", "시술", "보드", "미용"] },
  { letter: "D", kw: ["검사", "수치", "혈액", "해설", "장비"] },
  { letter: "Z", kw: ["청소", "위생", "소독", "수술실"] },
  { letter: "A", kw: ["사입", "정산", "마진", "매입"] },
  { letter: "L", kw: ["라벨", "재고", "이름표", "발주"] },
  { letter: "P", kw: ["자리", "마감", "일보고", "포지션"] },
  { letter: "X", kw: ["미내원", "노쇼", "이탈", "안 온"] },
  { letter: "M", kw: ["신규", "온보딩", "교육", "매뉴얼"] },
  { letter: "Q", kw: ["퀴즈", "실수", "오답", "복습"] },
  { letter: "N", kw: ["자동화", "AI", "반복", "지시문", "ai"] },
  { letter: "R", kw: ["채용", "면접", "공고"] },
  { letter: "S", kw: ["재구매", "판매", "엑셀"] },
  { letter: "F", kw: ["사료", "칼로리", "급여량"] },
  { letter: "W", kw: ["체중", "몸무게", "다이어트"] },
  { letter: "Y", kw: ["백신", "접종", "심장사상충", "검진일"] },
  { letter: "U", kw: ["응급", "구토", "경련", "증상"] },
  { letter: "J", kw: ["생일", "엽서", "기념일"] },
  { letter: "K", kw: ["복약", "처방", "약"] },
  { letter: "G", kw: ["이용", "가이드", "오시는", "진료시간"] },
  { letter: "O", kw: ["개원", "스토리", "철학", "보도"] },
  { letter: "E", kw: ["참관", "투어", "강의"] },
];

function diagnosePicks(answers) {
  const BASE = {
    care: ["H", "T", "V", "S"],
    clinic: ["D", "C", "T", "Z"],
    ops: ["A", "L", "P", "X"],
    edu: ["M", "Q", "N", "R"],
  };
  const boostMap = {
    people: { solo: ["N"], small: ["P"], open: ["O"] },
    style: { focus: ["H", "C"], standard: ["T"], prevent: ["Y"] },
  };
  const base = BASE[answers.need] || BASE.care;
  const needBoost = answers.need === "care" ? ["30"] : [];
  const boosted = [].concat(
    boostMap.people[answers.people] || [],
    needBoost,
    boostMap.style[answers.style] || []
  );
  const picks = [];
  const add = (letter) => {
    if (letter && !picks.includes(letter) && picks.length < 4) picks.push(letter);
  };
  base.slice(0, 2).forEach(add);
  boosted.forEach(add);
  base.forEach(add);
  if (picks.length < 4) AZ_ITEMS.forEach((it) => add(it.letter));
  return picks.slice(0, 4).map((letter) => ({
    letter,
    boosted: boosted.indexOf(letter) !== -1 && base.slice(0, 2).indexOf(letter) === -1,
  }));
}

function initDiagnosis() {
  const panel = document.getElementById("diagPanel");
  const progress = document.getElementById("diagProgress");
  const stage = document.getElementById("diagStage");
  if (!panel || !progress || !stage) return;

  const CAT_TEXT = { care: "보호자 케어", clinic: "진료·검사실", ops: "원무·운영" };
  const itemByLetter = {};
  AZ_ITEMS.forEach((it) => {
    itemByLetter[it.letter] = it;
  });

  const state = {
    step: 0,
    answers: {},
    messages: [{ role: "bot", text: DIAG_STEPS[0].question }],
    extraDone: false,
  };

  function optLabel(key, value) {
    const stepDef = DIAG_STEPS.find((s) => s.key === key);
    const opt = stepDef && stepDef.options.find((o) => o.value === value);
    return opt ? opt.label : "";
  }

  function codeHtml(letter) {
    return (
      '<span class="g-code g-code-sm" aria-hidden="true"><span class="g-affix">G-</span>' +
      '<span class="g-mid">' + letter + '</span><span class="g-affix">-N</span></span>'
    );
  }

  function recCardHtml(pick) {
    const item = itemByLetter[pick.letter];
    if (!item) return "";
    const track = item.track || item.letter;
    const guideHref = "guides/g" + item.letter.toLowerCase() + "n.html";
    const liveHref = PORTAL_BASE + item.slug;
    return (
      '<article class="diag-rec-card" data-cat="' + item.cat + '">' +
      '<div class="diag-rec-head">' +
      codeHtml(item.letter) +
      '<span class="diag-rec-cat">' + CAT_TEXT[item.cat] + '</span>' +
      (pick.boosted ? '<span class="diag-rec-boost">조건 반영</span>' : '') +
      '</div>' +
      '<h4 class="diag-rec-name">' + item.name + ' <span>' + item.en + '</span></h4>' +
      '<p class="diag-rec-desc">' + item.desc + '</p>' +
      '<div class="diag-rec-actions">' +
      '<a class="diag-rec-btn diag-rec-guide" href="' + guideHref + '" data-track="diag:guide:' + track + '" data-track-label="진단 추천 · G-' + item.letter + '-N ' + item.name + ' 1장 안내문 보기">1장 안내문 보기 →</a>' +
      '<a class="diag-rec-btn diag-rec-live" href="' + liveHref + '" target="_blank" rel="noopener noreferrer" data-track="diag:live:' + track + '" data-track-label="진단 추천 · G-' + item.letter + '-N ' + item.name + ' 실제 도구 열기">실제 도구 열기 ↗</a>' +
      '</div>' +
      '</article>'
    );
  }

  function matchExtra(text) {
    const t = text.toLowerCase();
    const found = [];
    DIAG_EXTRA_RULES.forEach((rule) => {
      if (rule.kw.some((k) => t.indexOf(k.toLowerCase()) !== -1) && found.indexOf(rule.letter) === -1) {
        found.push(rule.letter);
      }
    });
    return found;
  }

  function renderStepper() {
    const current = Math.min(state.step, 3);
    let html = '<ol class="diag-stepper">';
    for (let i = 0; i < 4; i++) {
      const cls = i < current ? "is-done" : i === current ? "is-active" : "";
      html +=
        '<li class="diag-step ' + cls + '">' +
        '<span class="diag-step-num">' + (i < current ? "✓" : i + 1) + '</span>' +
        '<span class="diag-step-label">' + DIAG_STEPPER_LABELS[i] + '</span>' +
        '</li>';
    }
    html += '</ol>';
    progress.innerHTML = html;
  }

  function renderTopbar() {
    let bar = panel.querySelector(".diag-topbar-status");
    if (!bar) {
      bar = document.createElement("span");
      bar.className = "diag-topbar-status";
      panel.insertBefore(bar, panel.firstChild);
    }
    const current = Math.min(state.step, 3);
    const completed = state.step >= 3 ? 4 : state.step;
    bar.innerHTML =
      '<span class="diag-status-step">STEP ' + (current + 1) + ' · ' + DIAG_STEPPER_LABELS[current] + '</span>' +
      '<span class="diag-status-count">' + completed + ' / 4</span>';
  }

  function renderChips() {
    let chipsBar = panel.querySelector(".diag-chipbar");
    if (!chipsBar) {
      chipsBar = document.createElement("div");
      chipsBar.className = "diag-chipbar";
      stage.appendChild(chipsBar);
    }
    if (state.step < 3) {
      const stepDef = DIAG_STEPS[state.step];
      let btns = stepDef.options
        .map((o) => {
          const selected = state.answers[stepDef.key] === o.value;
          return (
            '<button type="button" class="diag-chip' + (selected ? " is-selected" : "") + '" ' +
            'data-diag-value="' + o.value + '" aria-pressed="' + (selected ? "true" : "false") + '" ' +
            'data-track="diag:step' + (state.step + 1) + ':' + o.value + '" ' +
            'data-track-label="진단 ' + (state.step + 1) + '단계 · ' + o.label + '">' + o.label + '</button>'
          );
        })
        .join("");
      chipsBar.innerHTML =
        '<span class="diag-chip-title">' + stepDef.chipTitle + '</span>' +
        '<div class="diag-chip-list">' + btns + '</div>';
      chipsBar.querySelectorAll(".diag-chip").forEach((btn) => {
        btn.addEventListener("click", () => selectOption(stepDef.key, btn.dataset.diagValue));
      });
    } else {
      chipsBar.innerHTML =
        '<span class="diag-chip-title diag-chip-title-done">✓ 진단 완료 · 아래 추천 카드를 확인하세요</span>' +
        '<div class="diag-chip-list">' +
        '<button type="button" class="diag-chip diag-chip-restart" data-diag-restart="1" data-track="diag:restart" data-track-label="진단 · 처음부터 다시">↺ 처음부터 다시 진단</button>' +
        '</div>';
      const rb = chipsBar.querySelector("[data-diag-restart]");
      if (rb) rb.addEventListener("click", restart);
    }
  }

  function renderChat() {
    let chat = panel.querySelector(".diag-chat");
    if (!chat) {
      chat = document.createElement("div");
      chat.className = "diag-chat";
      chat.setAttribute("role", "log");
      chat.setAttribute("aria-live", "polite");
      chat.setAttribute("aria-label", "G-시리즈 맞춤 진단 대화");
      const chipsBar = panel.querySelector(".diag-chipbar");
      chipsBar.insertAdjacentElement("afterend", chat);
      if (stage && chat.parentElement !== stage) stage.appendChild(chat);
    }
    let html = "";
    state.messages.forEach((m) => {
      if (m.role === "bot") {
        html +=
          '<div class="diag-msg diag-msg-bot">' +
          '<span class="diag-avatar" aria-hidden="true">G</span>' +
          '<div class="diag-bubble">' + m.text + '</div>' +
          '</div>';
      } else if (m.role === "user") {
        html +=
          '<div class="diag-msg diag-msg-user">' +
          '<div class="diag-bubble diag-bubble-user">' + m.text + '</div>' +
          '</div>';
      } else if (m.role === "result") {
        const summary =
          '<div class="diag-result-summary">' +
          '<span class="diag-summary-chip">' + optLabel("people", state.answers.people) + '</span>' +
          '<span class="diag-summary-chip">' + optLabel("need", state.answers.need) + '</span>' +
          '<span class="diag-summary-chip">' + optLabel("style", state.answers.style) + '</span>' +
          '</div>';
        html +=
          '<div class="diag-msg diag-msg-bot diag-msg-result">' +
          '<span class="diag-avatar" aria-hidden="true">G</span>' +
          '<div class="diag-bubble diag-bubble-result">' +
          '<p class="diag-result-lead">' + m.text + '</p>' +
          '<p class="diag-result-reason">' + m.reason + '</p>' +
          summary +
          '<div class="diag-result-grid">' + m.picks.map(recCardHtml).join("") + '</div>' +
          '</div>' +
          '</div>';
      } else if (m.role === "extra") {
        html +=
          '<div class="diag-msg diag-msg-bot diag-msg-result">' +
          '<span class="diag-avatar" aria-hidden="true">G</span>' +
          '<div class="diag-bubble diag-bubble-result diag-bubble-extra">' +
          '<div class="diag-result-grid">' + m.html + '</div>' +
          '</div>' +
          '</div>';
      }
    });
    chat.innerHTML = html;
    chat.scrollTop = chat.scrollHeight;
  }

  function renderExtraForm() {
    let form = panel.querySelector(".diag-extra-form");
    if (state.step < 3) {
      if (form) form.remove();
      return;
    }
    if (!form) {
      form = document.createElement("form");
      form.className = "diag-extra-form";
      const chat = panel.querySelector(".diag-chat");
      if (chat) chat.insertAdjacentElement("afterend", form);
      else stage.appendChild(form);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input");
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        submitExtra(text);
      });
    }
    if (!form.querySelector("input")) {
      form.innerHTML =
        '<label class="sr-only" for="diagExtraInput">더 덜고 싶은 일 직접 입력</label>' +
        '<input id="diagExtraInput" type="text" maxlength="80" autocomplete="off" ' +
        'placeholder="더 덜고 싶은 일을 한 줄로 적어 주세요 (예: 카톡 안내가 제일 힘들어요)" />' +
        '<button type="submit" class="btn btn-mint" data-track="diag:extra-submit" data-track-label="진단 · 고민 직접 입력 반영">고민 반영</button>';
    }
  }

  function render() {
    renderTopbar();
    renderStepper();
    renderChips();
    renderChat();
    renderExtraForm();
  }

  function selectOption(key, value) {
    if (state.step >= 3) return;
    const stepDef = DIAG_STEPS[state.step];
    if (!stepDef || stepDef.key !== key) return;
    const opt = stepDef.options.find((o) => o.value === value);
    if (!opt) return;
    state.answers[key] = value;
    state.messages.push({ role: "user", text: opt.reply });

    if (state.step < 2) {
      state.step += 1;
      const next = DIAG_STEPS[state.step];
      state.messages.push({ role: "bot", text: next.question });
    } else {
      // 3단계 선택 완료 → 결과
      state.step = 3;
      const picks = diagnosePicks(state.answers);
      const lead =
        "조건을 모두 확인했어요! " + optLabel("people", state.answers.people) + " · " +
        optLabel("need", state.answers.need) + " · " + optLabel("style", state.answers.style) +
        " 조건에 맞는 G-시리즈 핵심 " + picks.length + "종을 골랐습니다.";
      state.messages.push({
        role: "result",
        text: lead,
        reason: DIAG_NEED_REASON[state.answers.need] || "",
        picks,
      });
    }
    render();
  }

  function submitExtra(text) {
    const prevResult = state.messages.find((m) => m.role === "result");
    const already = prevResult ? prevResult.picks.map((p) => p.letter) : [];
    const matches = matchExtra(text).filter((l) => already.indexOf(l) === -1).slice(0, 2);
    state.messages.push({ role: "user", text: text });
    if (matches.length) {
      const names = matches.map((l) => itemByLetter[l].name).join(", ");
      state.messages.push({
        role: "bot",
        text:
          "적어 주신 고민에 맞는 도구도 함께 추천해 드려요: <strong>" + names + "</strong>. " +
          "아래 카드에서 1장 안내문이나 실제 도구를 바로 열어 보세요.",
      });
      const gridHtml = matches.map((l) => recCardHtml({ letter: l, boosted: true })).join("");
      state.messages.push({ role: "extra", html: gridHtml });
      // extra 메시지를 result 형태로 렌더링하기 위해 renderChat에서 처리
    } else {
      state.messages.push({
        role: "bot",
        text:
          '앗, 그 고민은 아직 자동 매칭이 어려워요. <a class="diag-inline-link" href="#az-directory">전체 28종 목록</a>에서 이름·설명으로 바로 찾아보실 수 있습니다.',
      });
    }
    render();
  }

  function restart() {
    state.step = 0;
    state.answers = {};
    state.messages = [{ role: "bot", text: DIAG_STEPS[0].question }];
    render();
  }

  render();
}

/* ==========================================================================
   히어로 3D 벌집 그물망
   - WebGL(Three.js + assets/honeycomb-net.glb)이 먼저 뜨고,
     실패하거나 미지원이면 2D Canvas 벌집(honeycomb.js)이 그대로 배경을 맡는다.
   ========================================================================== */
function initHeroHoneycomb2D() {
  const canvas = document.getElementById("hero-3d-net");
  const webglCanvas = document.getElementById("hero-3d-webgl");
  const hero = document.querySelector(".hero");
  if (!canvas || !hero || !window.HoneycombNet2D) return;

  const start2D = () => {
    if (canvas._honeycombCtrl) return;
    canvas.style.display = "";
    canvas._honeycombCtrl = window.HoneycombNet2D.create(canvas, {
      density: 3,
      interactionEl: hero,
    });
  };

  start2D();

  window.addEventListener("hero3d:ready", () => {
    // WebGL 3D가 준비되면 2D 폴백은 잠시 숨겨 자원을 아낀다
    if (canvas._honeycombCtrl) {
      canvas._honeycombCtrl.destroy();
      canvas._honeycombCtrl = null;
    }
    canvas.style.display = "none";
    if (webglCanvas) webglCanvas.hidden = false;
  });

  window.addEventListener("hero3d:failed", () => {
    if (webglCanvas) webglCanvas.hidden = true;
    start2D();
    if (canvas._honeycombCtrl) canvas._honeycombCtrl.redraw();
  });
}

function initHeroCardTilt() {
  const card = document.querySelector(".net-card");
  const wrap = document.querySelector(".hero-visual");
  if (!card || !wrap) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (window.matchMedia && window.matchMedia("(hover: none)").matches) return;

  wrap.addEventListener("pointermove", (e) => {
    const r = wrap.getBoundingClientRect();
    const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
    const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
    card.style.transform = `rotateY(${(px * 7).toFixed(2)}deg) rotateX(${(-py * 6).toFixed(2)}deg)`;
  });
  wrap.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}
