/* ==========================================================================
   G-시리즈 A~Z 그물망 — 2D Canvas 폴백 3D 육각형 벌집(허니컴) 회전 그물망
   - 정이십면체를 3등분해 만든 측지 구면의 쌍대(dual) = 골드버그 다면체
     (오각형 12개 + 육각형 80개, 총 92개 벌집 셀)을 순수 Canvas 2D로 원근 투영.
   - WebGL을 쓸 수 없거나 Three.js(GLB) 로딩이 실패했을 때 자동으로 동작한다.
   - 외부 라이브러리 없이 60fps로 가볍게 동작.
   ========================================================================== */
(function (global) {
  "use strict";

  var CAT_COLORS = {
    care: { rgb: "43,126,113", hex: "#2B7E71" },
    clinic: { rgb: "31,58,95", hex: "#1F3A5F" },
    ops: { rgb: "166,106,46", hex: "#A66A2E" },
  };

  // A~Z 26종 카테고리 (app.js의 AZ_ITEMS와 동일 순서)
  var LETTER_CATS = [
    "ops", "care", "clinic", "clinic", "care", "care", "care", "care",
    "clinic", "care", "care", "ops", "ops", "ops", "ops", "ops",
    "ops", "ops", "care", "care", "care", "care", "care", "ops",
    "care", "clinic",
  ];

  function norm(v) {
    var l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }
  function cross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }

  /* ---------- 측지 구면(정이십면체 세분) ---------- */
  function buildGeodesic(freq) {
    var t = (1 + Math.sqrt(5)) / 2;
    var base = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(function (p) { return norm(p); });
    var baseFaces = [
      [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
      [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
      [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
      [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];

    var verts = [];
    var vertMap = {};
    function vid(p) {
      var q = norm(p);
      var key = q.map(function (n) { return Math.round(n * 1e5); }).join(",");
      if (vertMap[key] !== undefined) return vertMap[key];
      var id = verts.length;
      verts.push(q);
      vertMap[key] = id;
      return id;
    }

    var tris = [];
    baseFaces.forEach(function (f) {
      var A = base[f[0]], B = base[f[1]], C = base[f[2]];
      var grid = {};
      function pt(i, j) {
        var k = freq - i - j;
        var key = i + "_" + j;
        if (!grid[key]) {
          grid[key] = vid([
            (A[0] * i + B[0] * j + C[0] * k) / freq,
            (A[1] * i + B[1] * j + C[1] * k) / freq,
            (A[2] * i + B[2] * j + C[2] * k) / freq,
          ]);
        }
        return grid[key];
      }
      for (var i = 0; i <= freq - 1; i++) {
        for (var j = 0; j <= freq - 1 - i; j++) {
          tris.push([pt(i, j), pt(i + 1, j), pt(i, j + 1)]);
          if (i + j <= freq - 2) {
            tris.push([pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]);
          }
        }
      }
    });

    return { verts: verts, tris: tris };
  }

  /* ---------- 쌍대 다면체(허니컴 셀) ---------- */
  function buildDual(geo) {
    var triCenters = geo.tris.map(function (tr) {
      var a = geo.verts[tr[0]], b = geo.verts[tr[1]], c = geo.verts[tr[2]];
      return norm([a[0] + b[0] + c[0], a[1] + b[1] + c[1], a[2] + b[2] + c[2]]);
    });

    // 꼭짓점 → 인접 삼각형
    var adj = geo.verts.map(function () { return []; });
    geo.tris.forEach(function (tr, ti) {
      tr.forEach(function (v) { adj[v].push(ti); });
    });

    // 허니컴 셀(쌍대 면): 꼭짓점 주변 삼각형을 접평면 각도 순으로 정렬
    var cells = geo.verts.map(function (v, vi) {
      var list = adj[vi];
      var ref = Math.abs(v[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      var u = norm(cross(v, ref));
      var w = cross(v, u);
      return list.slice().sort(function (a, b) {
        var ca = triCenters[a], cb = triCenters[b];
        var aa = Math.atan2(dot(ca, w), dot(ca, u));
        var ab = Math.atan2(dot(cb, w), dot(cb, u));
        return aa - ab;
      });
    });

    // 쌍대 간선: 원본 삼각형과 삼각형 사이의 변
    var edgeMap = {};
    var edges = [];
    geo.tris.forEach(function (tr, ti) {
      for (var k = 0; k < 3; k++) {
        var a = tr[k], b = tr[(k + 1) % 3];
        var key = a < b ? a + "-" + b : b + "-" + a;
        if (edgeMap[key] === undefined) edgeMap[key] = ti;
        else edges.push([edgeMap[key], ti]);
      }
    });

    return { centers: triCenters, cells: cells, edges: edges };
  }

  /* ---------- 주요 노드 26개(A~Z) 위치 선택 ---------- */
  function pickMainNodes(verts) {
    var n = 26;
    var phi = Math.PI * (3 - Math.sqrt(5));
    var used = {};
    var nodes = [];
    for (var i = 0; i < n; i++) {
      var y = 1 - (2 * (i + 0.5)) / n;
      var r = Math.sqrt(Math.max(0, 1 - y * y));
      var th = phi * i;
      var d = [Math.cos(th) * r, y, Math.sin(th) * r];
      var best = 0, bestDot = -2;
      for (var vi = 0; vi < verts.length; vi++) {
        if (used[vi]) continue;
        var dd = dot(d, verts[vi]);
        if (dd > bestDot) { bestDot = dd; best = vi; }
      }
      used[best] = true;
      nodes.push({
        vi: best,
        letter: String.fromCharCode(65 + i),
        cat: LETTER_CATS[i],
      });
    }
    return nodes;
  }

  function create(canvas, options) {
    if (!canvas || !canvas.getContext) return null;
    var opts = options || {};
    var reducedQuery = global.matchMedia ? global.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var prefersReduced = !!(reducedQuery && reducedQuery.matches);

    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var geo = buildGeodesic(opts.density || 3);
    var dual = buildDual(geo);
    var mainNodes = pickMainNodes(geo.verts);
    var cellByVertex = {};
    mainNodes.forEach(function (nd) { cellByVertex[nd.vi] = nd; });

    var W = 1, H = 1, DPR = 1, cx = 0, cy = 0, R = 100;
    var running = false, rafId = 0, destroyed = false, visible = true;
    var time = 0, lastTs = 0;

    // 회전 상태
    var yaw = opts.startYaw || 0.6;
    var pitch = -0.16;
    var yawVel = prefersReduced ? 0 : 0.11;
    var targetTiltX = 0, targetTiltY = 0;
    var tiltX = 0, tiltY = 0;
    var dragging = false, lastPX = 0, lastPY = 0, dragVX = 0;

    // 빛줄기(펄스)
    var pulses = [];
    function spawnPulse(initial) {
      var e = dual.edges[(Math.random() * dual.edges.length) | 0];
      if (!e) return;
      pulses.push({
        e: e,
        t: initial ? Math.random() : 0,
        speed: 0.28 + Math.random() * 0.42,
        hue: Math.random() < 0.35 ? "gold" : "mint",
        size: 1.5 + Math.random() * 1.3,
      });
    }
    for (var pi = 0; pi < 9; pi++) spawnPulse(true);

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      DPR = Math.min(global.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      layout();
    }

    function layout() {
      var narrow = W < 900 || W / H < 1.05;
      if (narrow) {
        cx = W * 0.5;
        cy = H * 0.52;
        R = Math.min(W * 0.42, H * 0.44);
      } else {
        cx = W * 0.5;
        cy = H * 0.44;
        R = Math.min(H * 0.44, W * 0.30);
      }
      R = Math.max(70, R);
    }

    function project(p) {
      // p: 단위 구면 좌표(회전 후). 카메라 z=+3.4 에서 원근 투영
      var dist = 3.35;
      var persp = dist / (dist - p[2]);
      return {
        x: cx + p[0] * R * persp,
        y: cy - p[1] * R * persp,
        z: p[2],
        s: persp,
      };
    }

    function rotatePoint(p) {
      // yaw (Y축) → pitch (X축)
      var cyw = Math.cos(yaw), syw = Math.sin(yaw);
      var x1 = p[0] * cyw + p[2] * syw;
      var z1 = -p[0] * syw + p[2] * cyw;
      var y1 = p[1];
      var pt = pitch + tiltX;
      var cp = Math.cos(pt), sp = Math.sin(pt);
      var y2 = y1 * cp - z1 * sp;
      var z2 = y1 * sp + z1 * cp;
      var x2 = x1;
      // 마우스 좌우 기울기(parallax)
      var ct = Math.cos(tiltY), st = Math.sin(tiltY);
      return [x2 * ct + z2 * st, y2, -x2 * st + z2 * ct];
    }

    var projCenters = new Array(dual.centers.length);
    var rotVerts = new Array(geo.verts.length);

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // 회전 반영
      for (var i = 0; i < dual.centers.length; i++) {
        projCenters[i] = project(rotatePoint(dual.centers[i]));
      }
      for (var v = 0; v < geo.verts.length; v++) {
        rotVerts[v] = project(rotatePoint(geo.verts[v]));
      }

      // 1) 허니컴 셀 내부 은은한 채움(앞면만)
      for (var c = 0; c < dual.cells.length; c++) {
        var cell = dual.cells[c];
        var rv = rotVerts[c];
        if (rv.z < 0.12) continue;
        var nodesCell = cell;
        ctx.beginPath();
        for (var k = 0; k < nodesCell.length; k++) {
          var pc = projCenters[nodesCell[k]];
          if (k === 0) ctx.moveTo(pc.x, pc.y);
          else ctx.lineTo(pc.x, pc.y);
        }
        ctx.closePath();
        var front = (rv.z - 0.12) / 0.88;
        if (cellByVertex[c]) {
          var catRgb = CAT_COLORS[cellByVertex[c].cat].rgb;
          ctx.fillStyle = "rgba(" + catRgb + "," + (0.035 + front * 0.075).toFixed(3) + ")";
        } else {
          ctx.fillStyle = "rgba(61,154,139," + (0.018 + front * 0.04).toFixed(3) + ")";
        }
        ctx.fill();
      }

      // 2) 벌집 간선(쌍대 변)
      for (var e = 0; e < dual.edges.length; e++) {
        var ed = dual.edges[e];
        var pa = projCenters[ed[0]], pb = projCenters[ed[1]];
        var depth = (pa.z + pb.z) * 0.5;
        var da = Math.max(0, (depth + 1) / 2); // 0..1
        var alpha = 0.05 + Math.pow(da, 1.5) * 0.42;
        var width = 0.55 + da * 1.05;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (e % 5 === 2) {
          ctx.strokeStyle = "rgba(61,154,139," + (alpha * 0.95).toFixed(3) + ")";
        } else if (e % 11 === 4) {
          ctx.strokeStyle = "rgba(166,106,46," + (alpha * 0.8).toFixed(3) + ")";
        } else {
          ctx.strokeStyle = "rgba(22,42,69," + (alpha * 0.85).toFixed(3) + ")";
        }
        ctx.lineWidth = width;
        ctx.stroke();
      }

      // 3) 허니컴 셀 꼭짓점(작은 점)
      for (var n = 0; n < projCenters.length; n++) {
        var pn = projCenters[n];
        if (pn.z < -0.15) continue;
        var a2 = 0.06 + Math.pow((pn.z + 1) / 2, 2) * 0.3;
        ctx.beginPath();
        ctx.arc(pn.x, pn.y, 0.7 + pn.s * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(22,42,69," + a2.toFixed(3) + ")";
        ctx.fill();
      }

      // 4) 빛줄기(펄스) — 간선 위를 흐르는 은은한 빛
      for (var q = 0; q < pulses.length; q++) {
        var pl = pulses[q];
        var ca = dual.centers[pl.e[0]], cb = dual.centers[pl.e[1]];
        var t2 = pl.t;
        var mix = norm([
          ca[0] + (cb[0] - ca[0]) * t2,
          ca[1] + (cb[1] - ca[1]) * t2,
          ca[2] + (cb[2] - ca[2]) * t2,
        ]);
        var pp = project(rotatePoint(mix));
        if (pp.z > -0.25 && isFinite(pp.x) && isFinite(pp.y) && isFinite(pp.s)) {
          var fade = Math.sin(Math.min(1, t2) * Math.PI);
          var pa2 = fade * (0.35 + Math.max(0, pp.z) * 0.55);
          var col = pl.hue === "gold" ? "216,168,74" : "61,190,166";
          var grad = ctx.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, 9 * pp.s * pl.size);
          grad.addColorStop(0, "rgba(" + col + "," + (pa2 * 0.95).toFixed(3) + ")");
          grad.addColorStop(0.4, "rgba(" + col + "," + (pa2 * 0.35).toFixed(3) + ")");
          grad.addColorStop(1, "rgba(" + col + ",0)");
          ctx.beginPath();
          ctx.arc(pp.x, pp.y, 9 * pp.s * pl.size, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(pp.x, pp.y, 1.5 * pp.s, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(" + col + "," + Math.min(1, pa2 * 1.6).toFixed(3) + ")";
          ctx.fill();
        }
      }

      // 5) A~Z 26개 주요 노드 + 알파벳
      var pulsePhase = time * 0.0013;
      for (var m = 0; m < mainNodes.length; m++) {
        var mn = mainNodes[m];
        var pv = rotVerts[mn.vi];
        if (pv.z < -0.45) continue;
        var dd = (pv.z + 1) / 2;
        var cat = CAT_COLORS[mn.cat];
        var pulse = 0.82 + 0.18 * Math.sin(pulsePhase * 1.9 + m * 1.37);
        var rad = (1.7 + dd * 1.9) * pv.s * pulse;

        // 글로우
        var glowR = rad * 4.2;
        if (!isFinite(pv.x) || !isFinite(pv.y) || !isFinite(glowR)) continue;
        var g2 = ctx.createRadialGradient(pv.x, pv.y, 0, pv.x, pv.y, glowR);
        g2.addColorStop(0, "rgba(" + cat.rgb + "," + (0.34 * dd * pulse).toFixed(3) + ")");
        g2.addColorStop(0.5, "rgba(" + cat.rgb + "," + (0.14 * dd).toFixed(3) + ")");
        g2.addColorStop(1, "rgba(" + cat.rgb + ",0)");
        ctx.beginPath();
        ctx.arc(pv.x, pv.y, glowR, 0, Math.PI * 2);
        ctx.fillStyle = g2;
        ctx.fill();

        // 코어 점
        ctx.beginPath();
        ctx.arc(pv.x, pv.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + cat.rgb + "," + (0.35 + dd * 0.6).toFixed(3) + ")";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pv.x, pv.y, rad * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255," + (0.55 * dd).toFixed(3) + ")";
        ctx.fill();

        // 알파벳(앞쪽 노드만)
        if (pv.z > 0.08) {
          var fs = Math.max(9, 10.5 * pv.s);
          ctx.font = "800 " + fs.toFixed(1) + 'px "Plus Jakarta Sans", Pretendard, sans-serif';
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "rgba(" + cat.rgb + "," + (0.2 + dd * 0.62).toFixed(3) + ")";
          ctx.fillText(mn.letter, pv.x, pv.y - rad * 2.6 - fs * 0.6);
        }
      }
    }

    function step(ts) {
      if (!running || destroyed) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      time = ts;

      // 자동 회전 + 드래그 관성
      if (!prefersReduced) {
        yaw += yawVel * dt + dragVX * dt;
        dragVX *= 0.94;
        // 마우스 기울기 완만 추종
        tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 4);
        tiltY += (targetTiltY - tiltY) * Math.min(1, dt * 4);
        pitch += (-0.16 + Math.sin(ts * 0.00018) * 0.07 - tiltY - pitch) * Math.min(1, dt * 0.8);

        // 펄스 이동
        for (var i = pulses.length - 1; i >= 0; i--) {
          pulses[i].t += pulses[i].speed * dt;
          if (pulses[i].t >= 1) {
            pulses.splice(i, 1);
            spawnPulse(false);
          }
        }
      }

      draw();
      rafId = global.requestAnimationFrame(step);
    }

    function start() {
      if (running || destroyed) return;
      running = true;
      lastTs = 0;
      rafId = global.requestAnimationFrame(step);
    }
    function stop() {
      running = false;
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = 0;
    }

    /* ---------- 인터랙션 ---------- */
    var heroEl = opts.interactionEl || canvas.parentElement;
    function onPointerMove(e) {
      if (prefersReduced || !heroEl) return;
      var r = heroEl.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      var ny = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
      targetTiltY = Math.max(-1, Math.min(1, nx)) * 0.16;
      targetTiltX = Math.max(-1, Math.min(1, ny)) * 0.10;
    }
    function onPointerDown(e) {
      if (prefersReduced) return;
      if (e.target && e.target.closest && e.target.closest("a, button, input, select, textarea, label")) return;
      dragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      dragVX = 0;
    }
    function onPointerMoveDrag(e) {
      if (!dragging || prefersReduced) return;
      var dx = e.clientX - lastPX;
      var dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      yaw += dx * 0.006;
      dragVX = dx * 0.18;
      targetTiltX = Math.max(-0.35, Math.min(0.35, targetTiltX + dy * 0.002));
    }
    function onPointerUp() {
      dragging = false;
    }

    if (heroEl && !prefersReduced) {
      heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
      heroEl.addEventListener("pointerdown", onPointerDown, { passive: true });
      global.addEventListener("pointermove", onPointerMoveDrag, { passive: true });
      global.addEventListener("pointerup", onPointerUp, { passive: true });
      global.addEventListener("pointercancel", onPointerUp, { passive: true });
    }

    var ro = null;
    if (global.ResizeObserver) {
      ro = new ResizeObserver(function () { resize(); if (prefersReduced) draw(); });
      ro.observe(canvas);
    }
    global.addEventListener("resize", onWinResize);
    function onWinResize() { resize(); if (prefersReduced) draw(); }

    var io = null;
    if (global.IntersectionObserver) {
      io = new IntersectionObserver(function (entries) {
        visible = entries[0] ? entries[0].isIntersecting : true;
        if (prefersReduced) return;
        if (visible && !document.hidden) start(); else stop();
      }, { threshold: 0.01 });
      io.observe(canvas);
    }
    function onVisibility() {
      if (prefersReduced) return;
      if (document.hidden) stop(); else if (visible) start();
    }
    document.addEventListener("visibilitychange", onVisibility);

    function onReducedChange() {
      prefersReduced = !!(reducedQuery && reducedQuery.matches);
      if (prefersReduced) { stop(); draw(); }
      else { start(); }
    }
    if (reducedQuery) {
      if (reducedQuery.addEventListener) reducedQuery.addEventListener("change", onReducedChange);
      else if (reducedQuery.addListener) reducedQuery.addListener(onReducedChange);
    }

    resize();
    if (prefersReduced) {
      draw();
    } else {
      start();
    }

    return {
      destroy: function () {
        destroyed = true;
        stop();
        if (ro) ro.disconnect();
        if (io) io.disconnect();
        global.removeEventListener("resize", onWinResize);
        document.removeEventListener("visibilitychange", onVisibility);
        if (heroEl) {
          heroEl.removeEventListener("pointermove", onPointerMove);
          heroEl.removeEventListener("pointerdown", onPointerDown);
          global.removeEventListener("pointermove", onPointerMoveDrag);
          global.removeEventListener("pointerup", onPointerUp);
          global.removeEventListener("pointercancel", onPointerUp);
        }
      },
      redraw: draw,
    };
  }

  global.HoneycombNet2D = { create: create };
})(window);
