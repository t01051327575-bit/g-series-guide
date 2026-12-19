/* G-시리즈 1장 안내문 — 히어로 3D 벌집 그물망 배경 (2D Canvas) */
(function () {
  "use strict";
  var canvas = document.getElementById("guide-3d-net");
  var hero = document.querySelector(".g-hero");
  if (!canvas || !hero || !window.HoneycombNet2D) return;
  window.HoneycombNet2D.create(canvas, {
    density: 3,
    interactionEl: hero,
  });
})();
