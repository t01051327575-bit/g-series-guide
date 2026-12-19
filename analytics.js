/* ==========================================================================
   G-시리즈 A~Z 그물망 — 추가 비용 0원 클릭 추적(analytics.js)
   - [data-track] 요소 클릭을 자동으로 기록(localStorage 누적 + 선택적 GA4/시트 웹훅)
   - URL 끝에 ?stats=1 을 붙이면(또는 푸터의 '통계' 링크) 관리자 통계 패널 표시
   - 일반 방문자에게는 통계 패널이 보이지 않는다.
   ========================================================================== */
(function (global) {
  "use strict";

  var STORAGE_KEY = "gseries_click_stats_v1";
  var SESSION_KEY = "gseries_click_session_v1";
  var VISITOR_KEY = "gseries_click_visitor_v1";
  var MAX_TIMELINE = 50;

  /* ---------- 설정 슬롯 ----------
     ga4Id: Google Analytics 4 측정 ID (예: "G-ABC123XYZ") — 비워 두면 GA4 전송 안 함
     sheetWebhookUrl: Google Apps Script 웹 앱 URL (시트에 행 단위 기록) — 비워 두면 시트 전송 안 함
     예시 Apps Script:
       function doPost(e) {
         var d = JSON.parse(e.postData.contents);
         SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.page, d.key, d.label, d.visitor, d.session, d.href]);
         return ContentService.createTextOutput("ok");
       }
  ---------------------------------- */
  var ANALYTICS_CONFIG = {
    ga4Id: "",
    sheetWebhookUrl: "",
    statsQueryParam: "stats",
    storageKey: STORAGE_KEY,
    maxTimeline: MAX_TIMELINE,
  };
  global.ANALYTICS_CONFIG = ANALYTICS_CONFIG;

  function safeGet(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { global.localStorage.setItem(key, value); return true; } catch (e) { return false; }
  }
  function uid() {
    return "x" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }
  function nowIso() {
    return new Date().toISOString();
  }
  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  var visitorId = safeGet(VISITOR_KEY);
  if (!visitorId) { visitorId = uid(); safeSet(VISITOR_KEY, visitorId); }
  var sessionId = null;
  try { sessionId = global.sessionStorage.getItem(SESSION_KEY); } catch (e) {}
  if (!sessionId) {
    sessionId = uid();
    try { global.sessionStorage.setItem(SESSION_KEY, sessionId); } catch (e) {}
  }

  function loadStats() {
    var raw = safeGet(STORAGE_KEY);
    if (raw) {
      try {
        var d = JSON.parse(raw);
        if (d && typeof d === "object") {
          d.total = d.total || 0;
          d.items = d.items || {};
          d.timeline = Array.isArray(d.timeline) ? d.timeline : [];
          d.daily = d.daily || {};
          d.sessions = d.sessions || {};
          return d;
        }
      } catch (e) {}
    }
    return { version: 1, total: 0, items: {}, timeline: [], daily: {}, sessions: {} };
  }

  var stats = loadStats();

  function saveStats() {
    safeSet(STORAGE_KEY, JSON.stringify(stats));
  }

  function sendToGa(key, label, page) {
    if (!ANALYTICS_CONFIG.ga4Id) return;
    if (typeof global.gtag !== "function") return;
    global.gtag("event", "g_series_click", {
      event_category: page,
      event_label: key + " | " + label,
      value: 1,
    });
  }

  function sendToSheet(payload) {
    if (!ANALYTICS_CONFIG.sheetWebhookUrl) return;
    try {
      fetch(ANALYTICS_CONFIG.sheetWebhookUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- 클릭 기록 ---------- */
  function record(key, label, extra) {
    if (!key) return;
    var page = (location.pathname.split("/").pop() || "index.html") + location.search;
    var entry = {
      t: nowIso(),
      key: key,
      label: label || key,
      page: location.pathname.split("/").pop() || "index.html",
      href: (extra && extra.href) || "",
    };
    stats.total += 1;
    var item = stats.items[key] || { label: entry.label, count: 0, last: "" };
    item.label = entry.label;
    item.count += 1;
    item.last = entry.t;
    stats.items[key] = item;
    stats.timeline.unshift(entry);
    if (stats.timeline.length > ANALYTICS_CONFIG.maxTimeline) {
      stats.timeline.length = ANALYTICS_CONFIG.maxTimeline;
    }
    var day = todayStr();
    stats.daily[day] = (stats.daily[day] || 0) + 1;
    stats.sessions[sessionId] = (stats.sessions[sessionId] || 0) + 1;
    saveStats();

    sendToGa(key, entry.label, page);
    sendToSheet({
      time: entry.t,
      page: entry.page,
      key: key,
      label: entry.label,
      href: entry.href,
      visitor: visitorId,
      session: sessionId,
    });
  }

  function labelFor(el) {
    var explicit = el.getAttribute("data-track-label");
    if (explicit) return explicit.trim();
    var text = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!text) text = el.getAttribute("aria-label") || el.getAttribute("title") || "";
    return text.slice(0, 48);
  }

  /* 모든 [data-track] 요소 클릭을 문서 캡처 단계에서 자동 기록 */
  document.addEventListener(
    "click",
    function (e) {
      var el = e.target && e.target.closest ? e.target.closest("[data-track]") : null;
      if (!el) return;
      var key = el.getAttribute("data-track");
      record(key, labelFor(el), { href: el.getAttribute("href") || "" });
      if (el.hasAttribute("data-track-close-panel")) hidePanel();
    },
    true
  );

  /* ---------- GA4 로더 (ga4Id 설정 시에만) ---------- */
  function loadGa() {
    if (!ANALYTICS_CONFIG.ga4Id || !/^G-[A-Z0-9]+$/i.test(ANALYTICS_CONFIG.ga4Id)) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ANALYTICS_CONFIG.ga4Id);
    document.head.appendChild(s);
    global.dataLayer = global.dataLayer || [];
    global.gtag = function () { global.dataLayer.push(arguments); };
    global.gtag("js", new Date());
    global.gtag("config", ANALYTICS_CONFIG.ga4Id);
  }

  /* ---------- 관리자 통계 패널 (?stats=1) ---------- */
  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function injectStyle() {
    if (document.getElementById("gs-analytics-style")) return;
    var st = document.createElement("style");
    st.id = "gs-analytics-style";
    st.textContent = [
      ".gs-stats-backdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,30,51,.66);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;font-family:'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif;color:#1a2b42;word-break:keep-all;}",
      ".gs-stats-panel{width:100%;max-width:820px;max-height:92vh;overflow-y:auto;background:#fff;border-radius:22px;padding:22px 22px 24px;box-shadow:0 24px 60px rgba(15,30,51,.35);border:1px solid #e5ddd0;}",
      ".gs-stats-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;}",
      ".gs-stats-kicker{font-family:'Plus Jakarta Sans',sans-serif;font-size:.72rem;font-weight:800;letter-spacing:.1em;color:#2b7e71;}",
      ".gs-stats-title{margin:4px 0 0;font-size:1.35rem;font-weight:800;color:#162a45;}",
      ".gs-stats-x{appearance:none;border:1.5px solid #e5ddd0;background:#faf7f2;border-radius:10px;width:38px;height:38px;font-size:1.05rem;font-weight:800;cursor:pointer;color:#162a45;flex-shrink:0;}",
      ".gs-stats-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:16px;}",
      ".gs-stats-card{padding:13px 14px;border-radius:14px;background:#f2faf8;border:1px solid #c3e5de;}",
      ".gs-stats-card b{display:block;font-size:1.5rem;font-weight:800;color:#162a45;line-height:1.2;}",
      ".gs-stats-card span{font-size:.8rem;font-weight:700;color:#58697c;}",
      ".gs-stats-tools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;}",
      ".gs-stats-btn{appearance:none;border:1.5px solid #d5cbb9;background:#fff;border-radius:10px;padding:9px 13px;font-size:.85rem;font-weight:800;color:#162a45;cursor:pointer;}",
      ".gs-stats-btn:hover{border-color:#3d9a8b;color:#21685d;background:#f2faf8;}",
      ".gs-stats-btn.danger{color:#9b3a2a;border-color:#e5c3bb;}",
      ".gs-stats-btn.danger:hover{background:#fdf1ee;border-color:#c96b56;}",
      ".gs-stats-sub{display:flex;align-items:center;gap:8px;margin:16px 0 8px;font-size:1rem;font-weight:800;color:#162a45;}",
      ".gs-stats-sub::before{content:'';width:11px;height:12px;background:linear-gradient(145deg,#3d9a8b,#21685d);clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);}",
      ".gs-stats-table{width:100%;border-collapse:collapse;font-size:.88rem;}",
      ".gs-stats-table th{text-align:left;font-size:.76rem;font-weight:800;color:#58697c;padding:7px 8px;border-bottom:1.5px solid #e5ddd0;}",
      ".gs-stats-table td{padding:9px 8px;border-bottom:1px solid #efe9df;vertical-align:top;}",
      ".gs-stats-table td.num{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;color:#162a45;white-space:nowrap;}",
      ".gs-stats-key{font-family:'Plus Jakarta Sans',sans-serif;font-size:.78rem;font-weight:700;color:#2b7e71;white-space:nowrap;}",
      ".gs-stats-empty{padding:18px 4px;color:#58697c;font-size:.9rem;}",
      ".gs-stats-tl{list-style:none;margin:0;padding:0;max-height:260px;overflow-y:auto;border:1px solid #e5ddd0;border-radius:12px;}",
      ".gs-stats-tl li{display:flex;gap:10px;align-items:baseline;padding:9px 12px;border-bottom:1px solid #f2ece1;font-size:.85rem;}",
      ".gs-stats-tl li:last-child{border-bottom:0;}",
      ".gs-stats-tl .t{font-family:'Plus Jakarta Sans',sans-serif;font-size:.74rem;font-weight:700;color:#58697c;white-space:nowrap;}",
      ".gs-stats-tl .k{font-family:'Plus Jakarta Sans',sans-serif;font-size:.74rem;font-weight:800;color:#2b7e71;white-space:nowrap;}",
      ".gs-stats-tl .l{color:#1a2b42;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;}",
      ".gs-stats-tl .p{font-size:.72rem;color:#8a99aa;white-space:nowrap;}",
      ".gs-stats-note{margin:14px 0 0;font-size:.78rem;color:#58697c;line-height:1.55;}",
      ".gs-stats-note code{background:#f2ece1;border-radius:5px;padding:1px 5px;font-size:.76rem;}",
      "@media(max-width:640px){.gs-stats-panel{padding:16px 14px 18px;border-radius:18px;}.gs-stats-cards{grid-template-columns:1fr 1fr;}.gs-stats-table th:nth-child(1),.gs-stats-table td:nth-child(1){display:none;}.gs-stats-tl .p{display:none;}}",
    ].join("");
    document.head.appendChild(st);
  }

  function fmtKst(iso) {
    try {
      var d = new Date(iso);
      var parts = d.toLocaleString("ko-KR", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
      return parts.replace(/\./g, ".").trim();
    } catch (e) {
      return iso;
    }
  }

  var panelEl = null;

  function renderPanel() {
    stats = loadStats();
    var items = Object.keys(stats.items).map(function (k) {
      var it = stats.items[k];
      return { key: k, label: it.label, count: it.count, last: it.last };
    });
    items.sort(function (a, b) { return b.count - a.count; });
    var today = stats.daily[todayStr()] || 0;
    var sessionCount = stats.sessions[sessionId] || 0;

    var rows = items.length
      ? items.map(function (it, idx) {
          return (
            "<tr>" +
            '<td class="num">' + (idx + 1) + "</td>" +
            '<td><span class="gs-stats-key">' + escHtml(it.key) + "</span></td>" +
            "<td>" + escHtml(it.label) + "</td>" +
            '<td class="num">' + it.count + "</td>" +
            "<td>" + escHtml(fmtKst(it.last)) + "</td>" +
            "</tr>"
          );
        }).join("")
      : '<tr><td colspan="5" class="gs-stats-empty">아직 기록된 클릭이 없습니다.</td></tr>';

    var timeline = stats.timeline.length
      ? stats.timeline.map(function (t) {
          return (
            "<li>" +
            '<span class="t">' + escHtml(fmtKst(t.t)) + "</span>" +
            '<span class="k">' + escHtml(t.key) + "</span>" +
            '<span class="l">' + escHtml(t.label) + "</span>" +
            '<span class="p">' + escHtml(t.page) + "</span>" +
            "</li>"
          );
        }).join("")
      : '<li class="gs-stats-empty">아직 클릭 기록이 없습니다.</li>';

    panelEl.innerHTML =
      '<div class="gs-stats-panel" role="dialog" aria-modal="true" aria-labelledby="gsStatsTitle">' +
      '<div class="gs-stats-head"><div><span class="gs-stats-kicker">G-SERIES CLICK STATS</span>' +
      '<h2 class="gs-stats-title" id="gsStatsTitle">클릭 통계 (관리자 전용)</h2></div>' +
      '<button type="button" class="gs-stats-x" aria-label="통계 창 닫기" data-gs-close="1">✕</button></div>' +
      '<div class="gs-stats-cards">' +
      '<div class="gs-stats-card"><b>' + stats.total + "</b><span>전체 누적 클릭</span></div>" +
      '<div class="gs-stats-card"><b>' + today + "</b><span>오늘 클릭</span></div>" +
      '<div class="gs-stats-card"><b>' + sessionCount + "</b><span>이번 세션 클릭</span></div>" +
      "</div>" +
      '<div class="gs-stats-tools">' +
      '<button type="button" class="gs-stats-btn" data-gs-copy="1">요약 복사</button>' +
      '<button type="button" class="gs-stats-btn" data-gs-csv="1">CSV 다운로드</button>' +
      '<button type="button" class="gs-stats-btn danger" data-gs-reset="1">기록 초기화</button>' +
      "</div>" +
      '<div class="gs-stats-sub">항목별 클릭 순위</div>' +
      '<table class="gs-stats-table"><thead><tr><th>#</th><th>data-track</th><th>항목</th><th>클릭수</th><th>마지막 클릭</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<div class="gs-stats-sub">최근 클릭 50건</div>' +
      '<ul class="gs-stats-tl">' + timeline + "</ul>" +
      '<p class="gs-stats-note">저장 위치: 이 브라우저의 <code>localStorage</code>(' + STORAGE_KEY + "). GA4·Google 시트 전송은 <code>analytics.js</code>의 <code>ANALYTICS_CONFIG.ga4Id</code> / <code>sheetWebhookUrl</code>에 값을 넣으면 켜집니다.</p>" +
      "</div>";

    panelEl.querySelector("[data-gs-close]").addEventListener("click", hidePanel);
    panelEl.querySelector("[data-gs-reset]").addEventListener("click", function () {
      if (!global.confirm("저장된 클릭 통계를 모두 초기화할까요?")) return;
      stats = { version: 1, total: 0, items: {}, timeline: [], daily: {}, sessions: {} };
      saveStats();
      renderPanel();
    });
    panelEl.querySelector("[data-gs-copy]").addEventListener("click", function () {
      var lines = ["[G-시리즈 클릭 통계]", "전체 누적: " + stats.total + " / 오늘: " + today + " / 이번 세션: " + sessionCount, ""];
      items.forEach(function (it, i) { lines.push((i + 1) + ". " + it.key + " (" + it.label + ") — " + it.count + "회"); });
      var text = lines.join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function () {});
      else {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
    panelEl.querySelector("[data-gs-csv]").addEventListener("click", function () {
      var rowsCsv = [["rank", "key", "label", "count", "last"]];
      items.forEach(function (it, i) { rowsCsv.push([i + 1, it.key, '"' + String(it.label).replace(/"/g, '""') + '"', it.count, it.last]); });
      var csv = "\ufeff" + rowsCsv.map(function (r) { return r.join(","); }).join("\n");
      var blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "g-series-click-stats-" + todayStr() + ".csv";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  }

  function showPanel() {
    injectStyle();
    if (!panelEl) {
      panelEl = document.createElement("div");
      panelEl.className = "gs-stats-backdrop";
      panelEl.addEventListener("click", function (e) { if (e.target === panelEl) hidePanel(); });
      document.body.appendChild(panelEl);
    }
    panelEl.style.display = "flex";
    renderPanel();
    document.body.style.overflow = "hidden";
  }

  function hidePanel() {
    if (panelEl) panelEl.style.display = "none";
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panelEl && panelEl.style.display !== "none") hidePanel();
  });

  function maybeOpenPanel() {
    try {
      var params = new URLSearchParams(location.search);
      if (params.get(ANALYTICS_CONFIG.statsQueryParam) === "1") {
        showPanel();
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { loadGa(); maybeOpenPanel(); });
  } else {
    loadGa();
    maybeOpenPanel();
  }

  global.GSeriesAnalytics = {
    track: record,
    getStats: function () { return JSON.parse(JSON.stringify(loadStats())); },
    reset: function () { stats = { version: 1, total: 0, items: {}, timeline: [], daily: {}, sessions: {} }; saveStats(); },
    showPanel: showPanel,
    hidePanel: hidePanel,
    config: ANALYTICS_CONFIG,
    visitorId: visitorId,
    sessionId: sessionId,
  };
})(window);
